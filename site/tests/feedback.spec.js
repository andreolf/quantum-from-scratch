import { test, expect } from '@playwright/test';

// A browser that has passed (or not passed) the phase 0 test.
async function seed(page, { passed }) {
  const n = (await (await page.request.get('phase-tests/phase-00.json')).json()).questions.length;
  await page.addInitScript(({ n, passed }) => {
    window.__hireMinFillMs = 0;
    localStorage.setItem('quantum-from-scratch', JSON.stringify({
      hasSeenOnboarding: true,
      phaseTests: { 'phase-test-0': { answers: Array(n).fill(0), score: passed ? n : 0, submitted: true, passed } },
    }));
  }, { n, passed });
}

test('a passed phase test shows the feedback box, and a note is sent with no email', async ({ page }) => {
  await seed(page, { passed: true });
  let sent = null;
  await page.route('https://api.web3forms.com/**', async (route) => {
    sent = route.request().postDataJSON();
    await route.fulfill({ contentType: 'application/json', body: JSON.stringify({ success: true }) });
  });
  await page.goto('?analytics=off#/test/p00');
  const box = page.getByTestId('feedback-box');
  await expect(box).toBeVisible();
  await expect(box.locator('.feedback-title')).toHaveText('How was phase 0?');

  await box.locator('textarea').click();
  await box.locator('textarea').pressSequentially('Loved the coin lesson.');
  await page.getByTestId('feedback-send').click();
  await expect(box.locator('.feedback-ok')).toBeVisible();
  await expect(box.locator('textarea')).toBeHidden();

  expect(sent.message).toBe('Loved the coin lesson.');
  expect(sent.where).toBe('phase 0 test');
  expect(sent.subject).toContain('Feedback after phase 0 test');
  expect(sent.replyto).toBeUndefined();
  const events = await page.evaluate(() => window.__qfsEvents.filter((e) => e[0] === 'Feedback sent').map((e) => e[1]));
  expect(events).toEqual([{ where: 'phase 0 test' }]);
});

test('an email, when given, becomes the reply address; a bad one is refused', async ({ page }) => {
  await seed(page, { passed: true });
  let sent = null;
  await page.route('https://api.web3forms.com/**', async (route) => {
    sent = route.request().postDataJSON();
    await route.fulfill({ contentType: 'application/json', body: JSON.stringify({ success: true }) });
  });
  await page.goto('?analytics=off#/test/p00');
  const box = page.getByTestId('feedback-box');
  await box.locator('textarea').pressSequentially('More exercises please.');
  await box.locator('input[type="email"]').fill('not-an-address');
  await page.getByTestId('feedback-send').click();
  await expect(box.locator('.feedback-err')).toContainText('does not look right');
  expect(sent).toBeNull();
  await box.locator('input[type="email"]').fill('learner@example.com');
  await page.getByTestId('feedback-send').click();
  await expect(box.locator('.feedback-ok')).toBeVisible();
  expect(sent.replyto).toBe('learner@example.com');
});

test('an empty note is not sent, and a failed send keeps the text', async ({ page }) => {
  await seed(page, { passed: true });
  let calls = 0;
  await page.route('https://api.web3forms.com/**', async (route) => { calls += 1; await route.fulfill({ status: 500, contentType: 'application/json', body: '{"success":false}' }); });
  await page.goto('?analytics=off#/test/p00');
  const box = page.getByTestId('feedback-box');
  await box.locator('textarea').click();
  await page.getByTestId('feedback-send').click();
  await expect(box.locator('.feedback-err')).toHaveText('Write a line first.');
  expect(calls).toBe(0);
  await box.locator('textarea').pressSequentially('Phase 0 was clear.');
  await page.getByTestId('feedback-send').click();
  await expect(box.locator('.feedback-err')).toContainText('did not go through');
  await expect(box.locator('textarea')).toHaveValue('Phase 0 was clear.');
  expect(calls).toBe(1);
});

test('no feedback box before a pass', async ({ page }) => {
  await seed(page, { passed: false });
  await page.goto('?analytics=off#/test/p00');
  await expect(page.locator('.test-result')).toBeVisible();
  await expect(page.getByTestId('feedback-box')).toHaveCount(0);
});
