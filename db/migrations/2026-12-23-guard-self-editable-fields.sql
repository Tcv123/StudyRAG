-- ═══════════════════════════════════════════════════════════════════════
-- Guard the fields users could still edit on their own rows — 2026-12-23
--
-- Run by hand in the Supabase SQL editor (Dashboard -> SQL Editor -> New
-- query -> paste -> Run). Safe to re-run: every function is CREATE OR
-- REPLACE and every trigger is dropped and re-created.
--
-- Found in the 2026-12-21 break-test, signed in as a test student, using the
-- browser's own Supabase client (the "own profile" / "teacher owns class"
-- policies allow these writes, and no trigger checked them):
--
--   profiles.streak_count         set to 500        -> fake streak + medals
--   profiles.perfect_diagnostics  set to 999        -> fake medals
--   profiles.created_at           set to 2020       -> fake account age
--   profiles.notif_marketing_at   set to any date   -> forged consent record
--   classes.plan                  set to 'school'
--   classes.max_students          raised 60 -> 500  -> class-size cap bypass
--
-- What the app itself writes, and so what stays allowed:
--   - streak_count: study-tracker.js sets it to 1 or old + 1; settings.html
--     resets it to 0.
--   - perfect_diagnostics: medals-engine.js adds 1.
--   - notif_marketing_at: only ever stamped by stamp_marketing_consent()
--     when notif_marketing changes.
--   - created_at, classes.plan, classes.max_students: never.
--
-- Anything else is put back to the old value, silently (no error, so a
-- tampered request just has no effect). Service role and the SQL editor
-- (auth.uid() is null) are exempt, as in the other guards.
-- ═══════════════════════════════════════════════════════════════════════


-- ── 1. profiles: counters and created_at ──────────────────────────────
create or replace function public.guard_profile_counters()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if auth.uid() is null then
    return new;
  end if;

  if tg_op = 'INSERT' then
    new.created_at          := now();
    new.streak_count        := 0;
    new.perfect_diagnostics := 0;
    return new;
  end if;

  new.created_at := old.created_at;

  if new.streak_count is distinct from old.streak_count
     and new.streak_count is distinct from 0
     and new.streak_count is distinct from 1
     and new.streak_count is distinct from coalesce(old.streak_count, 0) + 1 then
    new.streak_count := old.streak_count;
  end if;

  if new.perfect_diagnostics is distinct from old.perfect_diagnostics
     and new.perfect_diagnostics is distinct from coalesce(old.perfect_diagnostics, 0) + 1 then
    new.perfect_diagnostics := old.perfect_diagnostics;
  end if;

  return new;
end;
$$;

drop trigger if exists trg_guard_profile_counters on public.profiles;
create trigger trg_guard_profile_counters
  before insert or update on public.profiles
  for each row
  execute function public.guard_profile_counters();


-- ── 2. profiles: marketing consent timestamp ──────────────────────────
-- Same as 2026-10-10-marketing-opt-in.sql, except the trigger now fires on
-- every update (it fired only on UPDATE OF notif_marketing, so writing
-- notif_marketing_at on its own skipped it) and any other change to the
-- timestamp is put back.
create or replace function public.stamp_marketing_consent()
returns trigger
language plpgsql
set search_path = public
as $fn$
begin
  if tg_op = 'INSERT' then
    new.notif_marketing_at := case when new.notif_marketing then now() else null end;
  elsif new.notif_marketing is distinct from old.notif_marketing then
    new.notif_marketing_at := now();
  elsif auth.uid() is not null then
    new.notif_marketing_at := old.notif_marketing_at;
  end if;
  return new;
end;
$fn$;

drop trigger if exists trg_stamp_marketing_consent on public.profiles;
create trigger trg_stamp_marketing_consent
  before insert or update on public.profiles
  for each row
  execute function public.stamp_marketing_consent();


-- ── 3. classes: plan and size cap ─────────────────────────────────────
-- create_class() inserts with the column defaults ('free', 60), so forcing
-- them on insert changes nothing it does. To give a school a bigger class,
-- set these from the SQL editor, which this trigger lets through.
create or replace function public.guard_class_plan()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if auth.uid() is null then
    return new;
  end if;
  if tg_op = 'INSERT' then
    new.plan         := 'free';
    new.max_students := 60;
  else
    new.plan         := old.plan;
    new.max_students := old.max_students;
  end if;
  return new;
end;
$$;

drop trigger if exists trg_guard_class_plan on public.classes;
create trigger trg_guard_class_plan
  before insert or update on public.classes
  for each row
  execute function public.guard_class_plan();

-- Trigger functions are never called directly, but keep them off the API.
revoke all on function public.guard_profile_counters() from public, anon, authenticated;
revoke all on function public.guard_class_plan()       from public, anon, authenticated;


-- ── Check (read-only) ─────────────────────────────────────────────────
-- Expect three rows: trg_guard_profile_counters, trg_stamp_marketing_consent
-- on profiles, trg_guard_class_plan on classes.
-- select tgname, tgrelid::regclass from pg_trigger
--  where tgname in ('trg_guard_profile_counters','trg_stamp_marketing_consent','trg_guard_class_plan');
