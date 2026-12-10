import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { resolve, extname, sep, join } from 'node:path';
import { tmpdir } from 'node:os';
import { createElement as h } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { chromium, expect } from '@playwright/test';
import { LanguageSwitcher } from '../dist/components/language-switcher.js';

// Run after building the package and Storybook. No external services required.
const directory = resolve('storybook-static');
const css = await readFile('dist/theme.css', 'utf8');
const options = [{value:'en',label:'English',lang:'en'}, {value:'hi',label:'हिन्दी',lang:'hi'}];
const native = '<!doctype html><html lang="en"><title>Language test</title><style>' + css + '</style><body class="a360-root">' +
  renderToStaticMarkup(h('form', {action:'/preferences', method:'get'},
    h('input', {type:'hidden',name:'return_to',value:'/signup'}),
    h(LanguageSwitcher, {label:'Language',value:'en',options,name:'locale',fallbackLabel:'Change language'}))) + '</body></html>';
let submitted;
const server = createServer(async (request, response) => {
  const url = new URL(request.url, 'http://localhost');
  if (url.pathname === '/native') {
    response.setHeader('Content-Type', 'text/html; charset=utf-8');
    response.end(native);
    return;
  }
  if (url.pathname === '/preferences') {
    submitted = url.searchParams;
    response.end('Preference received');
    return;
  }
  const file = resolve(directory, '.' + decodeURIComponent(url.pathname === '/' ? '/index.html' : url.pathname));
  if (!file.startsWith(directory + sep)) { response.writeHead(403).end(); return; }
  try {
    const content = await readFile(file);
    const mime = {'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.svg':'image/svg+xml'}[extname(file)];
    if (mime) response.setHeader('Content-Type', mime);
    response.end(content);
  } catch { response.writeHead(404).end(); }
});
await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
const base = `http://127.0.0.1:${server.address().port}`;
let browser;
try {
  browser = await chromium.launch({headless:true});
  const page = await browser.newPage({viewport:{width:320,height:700}});
  await page.goto(base + '/iframe.html?id=accord360-languageswitcher--default&viewMode=story');
  const select = page.getByRole('combobox', {name:'Language',exact:true});
  await expect(select).toHaveValue('en');
  await select.selectOption('hi');
  await expect(select).toHaveValue('hi');
  await select.focus();
  await expect(select).toBeFocused();
  await page.keyboard.press('e');
  await expect(select).toHaveValue('en');
  await expect(select).toBeFocused();
  await expect(page.locator('[data-slot="native-select-icon"]')).toHaveCount(1);
  await expect(page.locator('[data-slot="language-switcher-icon"]')).toHaveCount(1);
  assert.deepEqual(await select.evaluate(element => {
    const style = getComputedStyle(element);
    return [style.appearance, style.backgroundImage];
  }), ['none','none']);
  const chevronBounds = await page.locator('[data-slot="native-select-icon"]').boundingBox();
  const selectBounds = await select.boundingBox();
  assert.equal(selectBounds.height, 36);
  assert.ok(Math.abs(selectBounds.x + selectBounds.width - chevronBounds.x - chevronBounds.width - 12) < 1);
  assert.equal(await select.evaluate(element => getComputedStyle(element).paddingRight), '36px');
  await select.blur();
  await page.screenshot({path:join(tmpdir(), 'accord360-language-switcher.png')});
  await expect(page.getByRole('button', {name:'Change language'})).toHaveCount(0);
  await page.goto(base + '/iframe.html?id=accord360-languageswitcher--narrow-and-localized&viewMode=story');
  const narrow = page.getByRole('combobox', {name:'भाषा चुनें'});
  await expect(narrow).toBeVisible();
  const bounds = await narrow.boundingBox();
  assert.ok(bounds.width <= 140 && bounds.x + bounds.width <= 320);
  await page.goto(base + '/iframe.html?id=accord360-languageswitcher--right-to-left&viewMode=story');
  await expect(page.getByRole('combobox', {name:'اللغة'})).toHaveValue('ar');
  const rtlBounds = await page.locator('[data-slot="native-select-icon"]').boundingBox();
  const rtlSelect = await page.getByRole('combobox').boundingBox();
  assert.ok(Math.abs(rtlBounds.x - rtlSelect.x - 12) < 1);
  await page.goto(base + '/iframe.html?id=accord360-languageswitcher--hosted-form&viewMode=story');
  await expect(page.getByRole('combobox')).toBeVisible();
  await expect(page.getByRole('button', {name:'Change language'})).toHaveCount(0);
  const noJS = await browser.newContext({javaScriptEnabled:false,viewport:{width:320,height:700}});
  const fallback = await noJS.newPage();
  await fallback.goto(base + '/native');
  await expect(fallback.getByRole('button', {name:'Change language'})).toBeVisible();
  await fallback.getByRole('combobox').selectOption('hi');
  await fallback.getByRole('button', {name:'Change language'}).click();
  await fallback.waitForURL('**/preferences?**');
  assert.equal(submitted.get('locale'), 'hi');
  assert.equal(submitted.get('return_to'), '/signup');
  await page.goto(base + '/iframe.html?id=accord360-languageswitcher--dark-hindi&viewMode=story');
  await expect(page.getByRole('combobox', {name:'भाषा',exact:true})).toHaveValue('hi');
  await page.screenshot({path:join(tmpdir(), 'accord360-language-switcher-dark.png')});
  if (process.env.REFERENCE_URL) {
    const reference = await browser.newPage({viewport:{width:1280,height:800}});
    await reference.context().addCookies([
      {name:'auth360_locale',value:'hi',url:process.env.REFERENCE_URL},
      {name:'auth360_appearance',value:'dark.emerald',url:process.env.REFERENCE_URL},
    ]);
    await reference.goto(process.env.REFERENCE_URL);
    await reference.screenshot({path:join(tmpdir(), 'accord360-language-reference.png')});
  }
  console.log('Language selector browser checks passed: keyboard, controlled updates, one chevron, mobile bounds and no-JavaScript form submission.');
} finally {
  await browser?.close();
  await new Promise(resolve => server.close(resolve));
}
