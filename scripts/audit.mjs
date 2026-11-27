import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { mkdir, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { chromium } from 'playwright-core';
import { credentials, identity, projects } from '../src/content.mjs';

const require = createRequire(import.meta.url);
const origin = process.env.AUDIT_URL || 'http://127.0.0.1:4173';
const chrome = process.env.CHROME_PATH || ['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser'].find(existsSync);
const browser = await chromium.launch({ executablePath: chrome, headless: true,
  args: ['--enable-unsafe-swiftshader', '--disable-background-networking'] });
const results = { views: [], journeys: [], accessibility: [], errors: [], externalMessages: [] };
const output = 'audit-results';
await mkdir(output, { recursive: true });

async function open(options = {}, setup) {
  const context = await browser.newContext(options);
  if (setup) await context.addInitScript(setup);
  const page = await context.newPage();
  page.on('pageerror', error => {
    const target = page.url().startsWith(origin) ? results.errors : results.externalMessages;
    target.push({ page:page.url(), message:error.message });
  });
  page.on('console', message => {
    if (message.type() !== 'error') return;
    const target = page.url().startsWith(origin) ? results.errors : results.externalMessages;
    target.push({ page:page.url(), resource:message.location().url, message:message.text() });
  });
  page.on('response', response => {
    if (response.url().startsWith(origin) && response.status() >= 400) results.errors.push(response.url());
  });
  await page.goto(origin, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  return page;
}

async function auditAccess(page, label) {
  await page.addScriptTag({ path: require.resolve('axe-core/axe.min.js') });
  const issues = await page.evaluate(async () => {
    const result = await window.axe.run({ runOnly: { type: 'tag', values: ['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa'] } });
    return result.violations.map(issue => ({ id: issue.id, impact: issue.impact,
      nodes: issue.nodes.map(node => ({ target: node.target, description: node.failureSummary })) }));
  });
  results.accessibility.push({ label, issues });
}

try {
  for (const [name, width, height] of [['desktop',1440,960],['tablet',768,1024],['phone',390,844],['small-phone',320,740]]) {
    const page = await open({ viewport: { width,height } });
    const layout = await page.evaluate(() => ({
      overflow: document.documentElement.scrollWidth > innerWidth,
      overlaps: [...document.querySelectorAll('.project-copy,.role-body,.education-card,.credential-group')].some(el => el.scrollWidth > el.clientWidth + 1)
    }));
    assert.deepEqual(layout, { overflow:false, overlaps:false }, name + ' overflow');
    await page.screenshot({ path: output + '/' + name + '.png', animations:'disabled' });
    await page.locator('#projects').scrollIntoViewIfNeeded();
    await page.locator('#tripmate').screenshot({ path: output + '/tripmate-' + name + '.png' });
    // Scroll lazy media into view and confirm every real preview decodes.
    for (const img of await page.locator('main img[src]').all()) {
      await img.scrollIntoViewIfNeeded();
      await img.evaluate(image => image.decode());
    }
    if (name === 'phone') {
      await page.evaluate(() => window.scrollTo({ top:0, behavior:'instant' }));
      await page.getByRole('button', { name:'Open navigation' }).click();
      await auditAccess(page, 'Mobile menu');
      await page.locator('#site-nav a[href="#experience"]').click();
      await page.waitForTimeout(750);
      assert.equal(new URL(page.url()).hash, '#experience');
      assert.equal(await page.locator('.menu-toggle').getAttribute('aria-expanded'), 'false');
      assert.equal(await page.locator('#experience').evaluate(el => document.activeElement === el), true);
      const clearance = await page.locator('#experience h2').evaluate(el => el.getBoundingClientRect().top - document.querySelector('.masthead').getBoundingClientRect().bottom);
      assert(clearance >= -1, 'Sticky header overlaps anchor');
      await page.locator('.menu-toggle').click();
      await page.keyboard.press('Escape');
      assert.equal(await page.locator('.menu-toggle').evaluate(el => el === document.activeElement), true);
    }
    if (name === 'desktop') {
      await auditAccess(page, 'Desktop page');
      await page.evaluate(() => window.scrollTo({ top:0, behavior:'instant' }));
      await page.locator('.route-rotate').scrollIntoViewIfNeeded();
      await page.waitForFunction(() => document.querySelector('.route-rotate').getBoundingClientRect().top < innerHeight);
      await page.locator('.route-rotate').focus();
      await page.keyboard.press('Enter');
      await page.waitForSelector('.route-active');
      await page.locator('#about').scrollIntoViewIfNeeded();
      await page.waitForFunction(() => !document.querySelector('.route-active'));
      await page.locator('#portrait-trigger').focus();
      await page.keyboard.press('Enter');
      assert(await page.locator('dialog').isVisible());
      await auditAccess(page, 'Portrait dialog');
      await page.keyboard.press('Tab');
      assert(await page.locator('dialog').evaluate(el => el.contains(document.activeElement)));
      await page.keyboard.press('Escape');
      assert.equal(await page.locator('#portrait-trigger').evaluate(el => el === document.activeElement), true);
      await page.locator('.hero-actions a[href="#projects"]').click();
      const repository = page.locator('#tripmate .repo-link');
      assert.equal(await repository.getAttribute('href'), projects[0].repo);
      if (process.env.CHECK_EXTERNAL === '1') {
        const next = page.waitForURL(projects[0].repo);
        await repository.click(); await next;
        assert.match(await page.title(), /AITravelMate/i);
        await page.goBack();
      }
      results.journeys.push('View my work → TripMate repository');
      await page.locator('.metric[href="#vasave"]').click();
      assert.match(await page.locator('#vasave').innerText(), /15% accuracy improvement/);
      await page.locator('#vasave summary').press('Enter');
      assert.match(await page.locator('#vasave details').innerText(), /10,000\+/);
      results.journeys.push('15% figure → Vasave internship and technical details');
      const cv = page.locator('.hero-actions a[href$=".pdf"]');
      const file = await page.request.get(await cv.getAttribute('href').then(value => new URL(value, origin).href));
      assert.equal(file.status(), 200); assert.match(file.headers()['content-type'], /pdf/);
      assert.equal((await file.body()).subarray(0,5).toString(), '%PDF-');
      await cv.click();
      assert.equal(new URL(page.url()).pathname, identity.cv);
      await page.goBack();
      results.journeys.push('View CV → supplied PDF');
      const actual = await page.locator('.credential-list a').evaluateAll(links => links.map(a => a.href));
      assert.deepEqual(actual, credentials.flatMap(group => group.entries.map(entry => entry.url).filter(Boolean)));
      await page.emulateMedia({ media:'print' });
      await page.pdf({path:output + '/portfolio-print.pdf',format:'A4',printBackground:false});
    }
    results.views.push({ name,width,height,...layout });
    await page.context().close();
  }
  const reduced = await open({ reducedMotion:'reduce' });
  await reduced.keyboard.press('Tab');
  assert.equal(await reduced.locator(':focus').textContent(),'Skip to content');
  await reduced.keyboard.press('Enter');
  assert.equal(await reduced.locator(':focus').getAttribute('id'),'main');
  assert(await reduced.locator('.route-static').isVisible());
  assert.equal(await reduced.locator('.route-rotate').isVisible(), false);
  assert.equal(await reduced.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior), 'auto');
  for (const id of ['projects','about','experience','education','certificates','skills','contact']) {
    await reduced.locator('.site-footer a[href="/#' + id + '"]').click();
    assert.equal(new URL(reduced.url()).hash, '#' + id);
    const heading = await reduced.locator('#' + id + ' h2').boundingBox();
    const header = await reduced.locator('.masthead').boundingBox();
    assert(heading.y >= header.height - 1 && heading.y < 720, 'Covered or offscreen heading: ' + id);
  }
  await reduced.context().close();
  const fallback = await open({}, () => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function(type, ...args) {
      return type.startsWith('webgl') ? null : original.call(this,type,...args);
    };
  });
  if (await fallback.locator('.route-rotate').isVisible()) {
    await fallback.locator('.route-rotate').focus();
    await fallback.keyboard.press('Enter');
  }
  assert(await fallback.locator('.route-static').isVisible());
  assert.equal(await fallback.locator('.route-rotate').isVisible(), false);
  await fallback.context().close();
  const noJS = await open({ javaScriptEnabled:false, viewport:{ width:390,height:844 } });
  assert(await noJS.locator('#site-nav a[href="#projects"]').isVisible());
  assert(await noJS.locator('a[href^="mailto:"]').isVisible());
  await noJS.context().close();
  const touch = await open({ viewport:{width:390,height:844}, isMobile:true, hasTouch:true, deviceScaleFactor:2 });
  await touch.locator('#portrait-trigger').tap();
  assert(await touch.locator('#portrait-dialog').isVisible());
  await touch.locator('.dialog-close').tap();
  await touch.locator('.route-rotate').tap();
  await touch.waitForSelector('.route-active');
  await touch.locator('.menu-toggle').tap();
  await touch.locator('#site-nav a[href="#education"]').tap();
  const modules = touch.locator('.module-details').first();
  await modules.locator('summary').tap();
  assert.equal(await modules.evaluate(el => el.open),true);
  await touch.context().close();
  const contact = await open();
  let sends = 0;
  await contact.route('https://api.emailjs.com/**', async route => {
    sends++;
    await route.fulfill({status:200, body:'OK', headers:{'access-control-allow-origin':'*'}});
  });
  await contact.getByLabel('Name', {exact:true}).fill('Portfolio test');
  await contact.getByLabel('Email address').fill('qa@example.org');
  await contact.getByLabel('Subject').fill('Production build test');
  await contact.getByLabel('Message', {exact:true}).fill('This request is intercepted by the browser audit.');
  await contact.getByRole('button',{name:'Send message'}).click();
  await contact.waitForURL('**/thank-you.html');
  await contact.getByRole('heading',{name:'Thank you!',exact:true}).waitFor();
  assert.equal(sends,2);
  await auditAccess(contact,'Thank-you page');
  await contact.getByRole('link',{name:'Return to home'}).click();
  assert.equal(new URL(contact.url()).pathname,'/');
  await contact.context().close();
  console.log(JSON.stringify(results,null,2));
  assert.equal(results.errors.length, 0, 'Browser errors');
  assert.equal(results.accessibility.flatMap(group => group.issues).length,0,'Accessibility violations');
} finally {
  await writeFile(output + '/browser.json',JSON.stringify(results,null,2));
  await browser.close();
}
