import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { chromium } from 'playwright-core';
import { contactConfig, renderContact, renderThanks } from '../src/contact.mjs';

const origin = 'https://portfolio.test';
const contactScript = readFileSync(new URL('../public/contact.js', import.meta.url), 'utf8');
const thanksScript = readFileSync(new URL('../public/thank-you.js', import.meta.url), 'utf8');
const systemChrome = [
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser'
].find(path => existsSync(path));

test('EmailJS contact flow in Chromium with simulated responses', async t => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROME_PATH || systemChrome,
    headless: true
  });
  t.after(() => browser.close());

  async function open(t, { config = contactConfig({}), respond = () => 200 } = {}) {
    const context = await browser.newContext();
    t.after(() => context.close());
    const page = await context.newPage();
    const calls = [];
    await page.route('**/*', async route => {
      const request = route.request();
      const url = new URL(request.url());
      if (url.href === 'https://api.emailjs.com/api/v1.0/email/send') {
        calls.push(request.postDataJSON());
        const status = await respond(calls.at(-1), calls.length);
        return route.fulfill({
          status,
          headers: { 'access-control-allow-origin': '*' },
          body: status === 200 ? 'OK' : 'Service unavailable'
        });
      }
      if (url.origin !== origin) return route.abort();
      const scripts = { '/contact.js': contactScript, '/thank-you.js': thanksScript };
      if (scripts[url.pathname]) {
        return route.fulfill({ contentType: 'text/javascript', body: scripts[url.pathname] });
      }
      const thanks = url.pathname === '/thank-you.html';
      return route.fulfill({
        contentType: 'text/html',
        body: `<!doctype html><html lang="en"><main>${thanks ? renderThanks() : renderContact(config)}</main><script type="module" src="/${thanks ? 'thank-you' : 'contact'}.js"></script></html>`
      });
    });
    await page.goto(origin);
    return { page, calls };
  }

  async function fill(page) {
    await page.getByLabel('Name', { exact: true }).fill('  Test Recruiter  ');
    await page.getByLabel('Email address').fill('recruiter@example.com');
    await page.getByLabel('Subject').fill('  Engineering role  ');
    await page.getByLabel('Message', { exact: true }).fill('  A question about your work.  ');
  }

  await t.test('missing settings leave a working direct email link', async t => {
    const config = contactConfig({ EMAILJS_PUBLIC_KEY: '' });
    const { page } = await open(t, { config });
    assert.equal(await page.locator('form').count(), 0);
    assert.equal(await page.locator('a[href^="mailto:"]').getAttribute('href'), 'mailto:dhyan3004@outlook.com');
  });

  await t.test('validation blocks empty, invalid, and whitespace-only values', async t => {
    const { page, calls } = await open(t);
    const submit = page.getByRole('button', { name: 'Send message' });
    await submit.click();
    assert.equal(await page.locator(':focus').getAttribute('name'), 'name');
    await fill(page);
    await page.getByLabel('Email address').fill('invalid');
    await submit.click();
    assert.equal(await page.locator(':focus').getAttribute('name'), 'email');
    await page.getByLabel('Email address').fill('test@example.com');
    await page.getByLabel('Subject').fill('    ');
    await submit.click();
    assert.equal(await page.locator(':focus').getAttribute('name'), 'subject');
    assert.equal(calls.length, 0);
  });

  await t.test('a rejected notification preserves the editable draft', async t => {
    const { page, calls } = await open(t, { respond: () => 503 });
    await fill(page);
    await page.getByRole('button', { name: 'Send message' }).click();
    await page.getByText(/hasn’t confirmed your message/).waitFor();
    assert.equal(calls.length, 1);
    assert.equal(await page.getByLabel('Subject').inputValue(), 'Engineering role');
    assert.equal(await page.getByLabel('Subject').isEditable(), true);
  });

  await t.test('the reply alone can be retried after reloading', async t => {
    const { page, calls } = await open(t, { respond: (_payload, count) => count === 2 ? 503 : 200 });
    await fill(page);
    await page.getByRole('button', { name: 'Send message' }).click();
    await page.getByRole('button', { name: 'Retry automatic reply' }).waitFor();
    assert.match(await page.getByRole('status').textContent(), /message to Dhyan was sent/);
    await page.reload();
    await page.getByRole('button', { name: 'Retry automatic reply' }).click();
    await page.waitForURL(`${origin}/thank-you.html`);
    await page.getByRole('heading', { name: 'Thank you!', exact: true }).waitFor();
    assert.deepEqual(calls.map(call => call.template_id), [
      'template_rxgvojb', 'template_fqjuzlr', 'template_fqjuzlr'
    ]);
    assert.deepEqual(calls[0].template_params, {
      from_name: 'Test Recruiter', reply_to: 'recruiter@example.com', subject: 'Engineering role',
      message: 'A question about your work.', user_email: 'recruiter@example.com', user_name: 'Test Recruiter'
    });
    assert.deepEqual(calls[2].template_params, { to_email: 'recruiter@example.com', to_name: 'Test Recruiter' });
    await page.reload();
    await page.getByRole('heading', { name: 'Thank you!', exact: true }).waitFor();
    await page.getByRole('link', { name: 'Return to home' }).click();
    await page.waitForURL(`${origin}/`);
  });

  await t.test('pending requests prevent duplicate submission', async t => {
    let release;
    const hold = new Promise(resolve => { release = resolve; });
    const { page, calls } = await open(t, { respond: async () => { await hold; return 200; } });
    await fill(page);
    await page.getByRole('button', { name: 'Send message' }).click();
    const pending = page.getByRole('button', { name: 'Sending…' });
    assert.equal(await pending.isDisabled(), true);
    await page.locator('form').evaluate(form => form.requestSubmit());
    release();
    await page.waitForURL(`${origin}/thank-you.html`);
    assert.equal(calls.length, 2);
  });

  await t.test('a direct visit to the thank-you page makes no delivery claim', async t => {
    const { page } = await open(t);
    await page.goto(`${origin}/thank-you.html`);
    await page.getByRole('heading', { name: 'Thank you for visiting.' }).waitFor();
    assert.doesNotMatch(await page.locator('main').innerText(), /message has been sent/);
  });
});
