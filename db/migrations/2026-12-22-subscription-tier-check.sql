-- ═══════════════════════════════════════════════════════════════════════
-- profiles.subscription_tier: allow the six-month and exam plans — 2026-12-22
--
-- Paste into the Supabase SQL editor. Idempotent — safe to re-run.
-- Run this BEFORE the 3-month exam plan goes live.
--
-- The CHECK from supabase-flashcards-migration.sql only allows 'free',
-- 'pro_monthly' and 'pro_annual' (confirmed on the live database today).
-- api/stripe-webhook.js writes 'pro_biannual' for the six-month plan, so that
-- write is refused: the customer is charged and never gets Pro. The exam plan
-- ('pro_exam') would fail the same way.
--
-- Only widens the list. No rows are read or changed.
-- ═══════════════════════════════════════════════════════════════════════

begin;
alter table public.profiles drop constraint if exists profiles_subscription_tier_check;
alter table public.profiles add constraint profiles_subscription_tier_check
  check (subscription_tier in ('free', 'pro_monthly', 'pro_exam', 'pro_biannual', 'pro_annual'));
commit;

-- Check: should list all five values.
select pg_get_constraintdef(oid) from pg_constraint
 where conrelid = 'public.profiles'::regclass and conname = 'profiles_subscription_tier_check';
