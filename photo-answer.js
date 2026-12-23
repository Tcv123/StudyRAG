/* "Upload a photo" for handwritten answers.
 *
 * PhotoAnswer.attach(button, { subject, onText, onBusy }) turns a button into
 * a photo picker. The photos are shrunk in the browser, read by
 * /api/read-handwriting, and onText gets the text. They are never stored. */
(function () {
  const MAX_PHOTOS = 3;
  const MAX_SIDE = 2000;

  const MESSAGES = {
    no_handwriting: "We couldn't find any handwriting in that photo. Check it shows your answer and try again.",
    photo_unclear: "That photo is too hard to read. Take it again in good light, straight above the page, with the writing filling the frame.",
    answer_too_long: 'That is too much writing for one go. Upload fewer pages at a time.',
    too_many_photos: `You can upload up to ${MAX_PHOTOS} photos at a time.`,
    pro_required: 'Uploading a photo of your answer is a Pro feature.',
    rate_limited: 'Lots of answers are being read right now. Wait a minute and try again.',
    invalid_token: 'Your session has expired. Sign in again and retry.',
    no_token: 'Your session has expired. Sign in again and retry.',
  };

  const loadPhoto = (src) => new Promise((ok, fail) => {
    const img = new Image();
    img.onload = () => ok(img);
    img.onerror = fail;
    img.src = src;
  });

  async function turnPhoto(photo, degrees) {
    const img = await loadPhoto(photo);
    const canvas = document.createElement('canvas');
    const sideways = degrees % 180 !== 0;
    canvas.width = sideways ? img.height : img.width;
    canvas.height = sideways ? img.width : img.height;
    const ctx = canvas.getContext('2d');
    ctx.translate(canvas.width / 2, canvas.height / 2);
    ctx.rotate(degrees * Math.PI / 180);
    ctx.drawImage(img, -img.width / 2, -img.height / 2);
    return canvas.toDataURL('image/jpeg', 0.9);
  }

  async function shrink(file) {
    let bitmap;
    try {
      bitmap = await createImageBitmap(file, { imageOrientation: 'from-image' });
    } catch (_) {
      throw new Error("We couldn't open that file. Use a JPG or PNG photo.");
    }
    const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#fff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    bitmap.close();
    // Redrawing also drops the location and other details a phone saves in a photo.
    return canvas.toDataURL('image/jpeg', 0.85);
  }

  async function readPhoto(photo, subject, turned) {
    const { data: { session } } = await supabaseClient.auth.getSession();
    if (!session?.access_token) throw new Error(MESSAGES.no_token);
    const resp = await fetch('/api/read-handwriting', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${session.access_token}` },
      body: JSON.stringify({ photo, subject }),
    });
    const data = await resp.json().catch(() => ({}));
    if (resp.ok && data.turn) {
      if (turned) throw new Error(MESSAGES.photo_unclear);
      return readPhoto(await turnPhoto(photo, data.turn), subject, true);
    }
    if (resp.ok && data.text) return data;
    if (data.error === 'daily_limit_reached') throw new Error(data.message);
    throw new Error(MESSAGES[data.error] || "We couldn't read that photo right now. Try again in a minute, or type your answer.");
  }

  // One request per page: the model reads a single page more reliably.
  async function read(files, subject) {
    if (files.length > MAX_PHOTOS) throw new Error(MESSAGES.too_many_photos);
    const pages = [];
    for (const f of files) pages.push(await readPhoto(await shrink(f), subject, false));
    return { text: pages.map(p => p.text).join('\n'), unread: pages.reduce((n, p) => n + p.unread, 0) };
  }

  function attach(button, { subject, onText }) {
    const label = button.textContent;
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/jpeg,image/png'; // iPhones convert HEIC photos to JPG for this
    input.multiple = true;
    input.hidden = true;
    const note = document.createElement('div');
    note.setAttribute('role', 'status');
    note.style.cssText = 'flex-basis:100%;font-size:13px;line-height:1.5;color:var(--muted);';
    note.hidden = true;
    button.after(input);
    button.parentElement.append(note);
    const say = (msg, bad) => {
      note.hidden = !msg;
      note.textContent = msg || '';
      note.style.color = bad ? 'var(--red, #DC2626)' : 'var(--muted)';
    };

    button.addEventListener('click', () => input.click());
    input.addEventListener('change', async () => {
      const files = [...input.files];
      input.value = '';
      if (!files.length) return;
      button.disabled = true;
      button.textContent = '📷 Reading your writing…';
      say('');
      try {
        const { text, unread } = await read(files, subject());
        say(unread ? `Your writing is in the box above. ${unread === 1 ? 'One word' : `${unread} words`} couldn't be read and won't count against you.` : 'Your writing is in the box above.');
        onText(text);
      } catch (err) {
        say(err.message, true);
      } finally {
        button.disabled = false;
        button.textContent = label;
      }
    });
  }

  window.PhotoAnswer = { attach };
})();
