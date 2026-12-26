// A short, optional "what did you think?" box, shown after a passed phase test
// and under the certificate. It is forwarded by email through the same
// form-to-email service as the jobs form (see data/hire.js). Nothing is stored
// on this site, and the email field can be left empty.
import { logEvent } from './events.js';
import { store } from './store.js';
import { HIRE_ENDPOINT, HIRE_KEY } from './data/hire.js';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const win = typeof window !== 'undefined' ? window : {};
// Tests shorten these with window.__hireTimeoutMs and window.__hireMinFillMs.
const sendTimeout = () => win.__hireTimeoutMs || 8000;
const minFill = () => (win.__hireMinFillMs !== undefined ? win.__hireMinFillMs : 3000);

// feedbackHtml({ title }) -> the box. Wire it with wireFeedback once it is on the page.
export function feedbackHtml({ title = 'How is the course going?' } = {}) {
  return `<form class="feedback-box" data-testid="feedback-box" novalidate onsubmit="return false">
<h2 class="feedback-title">${title}</h2>
<p class="feedback-lede">One line is enough: what worked, what lost you, what is missing. It goes straight to the author.</p>
<label class="jobs-field"><span>Your thoughts</span><textarea name="message" rows="3" maxlength="4000" placeholder="The part I liked most, or where I got stuck…"></textarea></label>
<label class="jobs-field"><span>Email <em>(optional, only if you want a reply)</em></span><input type="email" name="email" placeholder="you@example.com" autocomplete="email"></label>
<label class="hire-trap" aria-hidden="true">Leave this empty <input type="text" name="_honey" tabindex="-1" autocomplete="off"></label>
<button type="submit" class="btn btn-small feedback-send" data-testid="feedback-send">Send feedback</button>
<p class="hire-note">Sent privately by email through Web3Forms, a form-to-email service. Nothing is stored on this site.</p>
<p class="hire-ok feedback-ok" role="status" hidden>Thank you. Your note is on its way.</p>
<p class="hire-err feedback-err" role="alert" hidden></p>
</form>`;
}

// wireFeedback(root, { where }) -> makes the box inside `root` send. `where` says
// which page it was on, such as "phase 3 test" or "certificate".
export function wireFeedback(root, { where }) {
  const form = root.querySelector('.feedback-box');
  if (!form) return;
  const $ = (sel) => form.querySelector(sel);
  const ok = $('.feedback-ok'); const err = $('.feedback-err'); const send = $('.feedback-send');
  const fail = (text) => { err.textContent = text; err.hidden = false; };
  const drawnAt = Date.now();
  let touched = false;
  for (const ev of ['keydown', 'pointerdown', 'pointermove', 'touchstart']) form.addEventListener(ev, (e) => { if (e.isTrusted) touched = true; }, { passive: true });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    ok.hidden = true; err.hidden = true;
    const message = $('[name="message"]').value.trim();
    const email = $('[name="email"]').value.trim();
    if (message.length < 3) { fail('Write a line first.'); $('[name="message"]').focus(); return; }
    if (email && !EMAIL_RE.test(email)) { fail('That email address does not look right. Fix it or leave it empty.'); $('[name="email"]').focus(); return; }
    if (!touched || Date.now() - drawnAt < minFill()) { fail('That was quick. Wait a few seconds and press send again.'); return; }
    const done = () => { form.classList.add('feedback-done'); ok.hidden = false; };
    if ($('[name="_honey"]').value) { done(); return; }   // a bot filled the hidden box: pretend, send nothing

    send.disabled = true; send.textContent = 'Sending…';
    const stop = new AbortController();
    const timer = setTimeout(() => stop.abort(), sendTimeout());
    try {
      const progress = store.getProgress();
      const r = await fetch(HIRE_ENDPOINT, {
        method: 'POST',
        signal: stop.signal,
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: HIRE_KEY,
          subject: `[Quantum course] Feedback after ${where}`,
          from_name: 'Quantum course feedback',
          where,
          message,
          email: email || '(not given)',
          lessons_done: String(progress.completed),
          mode: store.getMode ? String(store.getMode()) : '',
          ...(email ? { replyto: email } : {}),
        }),
      });
      const j = await r.json();
      if (!r.ok || !(j.success === true || j.success === 'true')) throw new Error('not sent');
      done();
      // Where it was sent from, never who sent it or what it said.
      logEvent('Feedback sent', { where });
    } catch {
      fail('That did not go through. Your text is still here, so try again in a minute.');
      logEvent('Feedback failed', { where });
    } finally {
      clearTimeout(timer);
      send.disabled = false; send.textContent = 'Send feedback';
    }
  });
}
