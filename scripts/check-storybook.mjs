import assert from 'node:assert/strict';
import { tmpdir } from 'node:os';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { formatInstant } from '../dist/lib/date-format.js';
import { chromium, expect } from '@playwright/test';
const require = createRequire(import.meta.url);
const axePath = require.resolve('axe-core/axe.min.js', {paths:[dirname(require.resolve('@storybook/addon-a11y/package.json'))]});
const base = process.env.STORYBOOK_URL ?? 'http://127.0.0.1:6006';
const browser = await chromium.launch({headless:true});
const context = await browser.newContext({viewport:{width:1280,height:1000},permissions:['clipboard-read','clipboard-write']});
const page = await context.newPage();
let pageErrors = [];
page.on('pageerror',error=>pageErrors.push(error.message));
async function story(id, globals='') {
  pageErrors=[];
  await page.goto(`${base}/iframe.html?id=${id}&viewMode=story${globals ? '&globals='+globals : ''}`);
  await page.waitForFunction(()=>document.querySelector('#storybook-root')?.children.length || document.querySelector('.sb-errordisplay')?.textContent.includes('Error'));
  await page.locator('#storybook-root').waitFor({state:'visible'});
  assert.equal(await page.locator('#storybook-root').innerText().then(t=>t.includes('No Preview')),false,id);
  assert.deepEqual(pageErrors,[],id);
}
async function accessible(label) {
  await page.addScriptTag({path:axePath});
  const result = await page.evaluate(async()=>{
    const deadline=Date.now()+30000;
    // The Storybook addon may be auditing the same document after a render.
    while(window.axe._running) {
      if(Date.now()>deadline) throw new Error('Storybook accessibility audit did not finish');
      await new Promise(resolve=>setTimeout(resolve,25));
    }
    return window.axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa']}});
  });
  assert.deepEqual(result.violations.map(v=>({id:v.id,targets:v.nodes.map(n=>n.target)})),[],label);
}
try {
 const index=await fetch(`${base}/index.json`).then(response=>response.json());
 const entries=Object.values(index.entries).filter(entry=>entry.type==='story');
 for(const entry of entries) await story(entry.id);
 console.log(`${entries.length} Storybook stories rendered without page errors`);
 await story('review-shared-components--overview');
 await accessible('review controls');
 await page.getByRole('combobox',{name:'Role',exact:true}).focus();
 await page.keyboard.press('ArrowDown');await page.keyboard.press('End');await page.keyboard.press('Enter');
 await page.getByRole('checkbox',{name:'Enable notifications'}).check();
 assert.equal(await page.getByRole('checkbox',{name:'Enable notifications'}).getAttribute('aria-checked'),'true');
 const secret=page.frameLocator('iframe[title="Native password field"]');
 await secret.getByRole('textbox',{name:'Password'}).fill('browser-example');
 await secret.getByRole('button',{name:'Show password'}).click();
 assert.equal(await secret.getByRole('textbox',{name:'Password'}).inputValue(),'browser-example');
 assert.equal(await secret.getByRole('textbox',{name:'Password'}).getAttribute('type'),'text');
 await page.getByRole('button',{name:'Copy Client ID'}).click();
 assert.equal(await page.evaluate(()=>navigator.clipboard.readText()),'client_example_01');
 await page.getByRole('combobox',{name:'Member role'}).focus();await page.keyboard.press('ArrowDown');await page.keyboard.press('Home');await page.keyboard.press('Enter');
 await page.getByRole('button',{name:'Save role'}).click();
 await expect(page.getByRole('button',{name:'Saving…'})).toBeDisabled();
 await expect(page.getByRole('combobox',{name:'Member role'})).toBeDisabled();
 await page.getByRole('status').filter({hasText:'Saved.'}).waitFor();
 await page.screenshot({path:join(tmpdir(),'accord360-review-desktop.png'),fullPage:true});
 await page.getByRole('tab',{name:'Feedback & actions'}).click();await accessible('review feedback');
 await page.getByRole('button',{name:'Edit workspace'}).click();
 const dialog=page.getByRole('dialog',{name:'Edit workspace'});await dialog.waitFor();await accessible('action dialog');
 assert.equal(await dialog.evaluate(el=>el.contains(document.activeElement)),true);
 await page.keyboard.press('Shift+Tab');assert.equal(await dialog.evaluate(el=>el.contains(document.activeElement)),true);
 await page.keyboard.press('Escape');await dialog.waitFor({state:'hidden'});
 await expect(page.getByRole('button',{name:'Edit workspace'})).toBeFocused();
 await page.getByRole('button',{name:'Reload Current Values'}).click();await page.getByRole('alertdialog').waitFor();
 await page.getByRole('button',{name:'Keep Editing'}).click();
 await page.getByRole('button',{name:'Options',exact:true}).click();await page.getByRole('menu').waitFor();await page.keyboard.press('Escape');
 await page.getByRole('button',{name:'Open panel'}).click();await page.getByRole('dialog',{name:'Workspace activity'}).waitFor();await page.keyboard.press('Escape');
 for(const mode of ['light','dark']) for(const palette of ['emerald','indigo','amber','slate']) {
  await story('review-shared-components--overview',`theme:${mode};palette:${palette}`);
  assert.equal(await page.locator('#storybook-root>.a360-root').getAttribute('data-accord-theme'),mode);
  await page.getByRole('tab',{name:'Feedback & actions'}).click();await page.getByRole('button',{name:'Edit workspace'}).click();
  const themed=page.getByRole('dialog',{name:'Edit workspace'});
  assert.equal(await themed.getAttribute('data-accord-theme'),mode);assert.equal(await themed.getAttribute('data-accord-palette'),palette);
  await accessible(`${mode} ${palette} dialog`);await page.keyboard.press('Escape');
 }
 await story('review-shared-components--dark-indigo');
 await page.screenshot({path:join(tmpdir(),'accord360-review-dark.png'),fullPage:true});
 await page.setViewportSize({width:390,height:844});await page.emulateMedia({reducedMotion:'reduce'});
 await story('review-shared-components--overview');await accessible('mobile controls');
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true,'mobile page must not overflow');
 await page.screenshot({path:join(tmpdir(),'accord360-review-mobile.png'),fullPage:true});
 await story('accord360-sidebar--default','theme:dark;palette:indigo');
 await page.getByRole('button',{name:'Toggle Sidebar'}).click();
 const mobile=page.getByRole('dialog',{name:'Navigation'});await mobile.waitFor();
 assert.equal(await mobile.getAttribute('data-accord-theme'),'dark');await accessible('mobile sidebar');
 await page.keyboard.press('Escape');await mobile.waitFor({state:'hidden'});

 await page.setViewportSize({width:1100,height:1000});
 await story('review-internationalization--pseudolocalized-rtl');
 const localized=page.locator('#storybook-root .a360-root[lang="de-DE"]');
 assert.equal(await localized.getAttribute('dir'),'rtl');
 assert.equal(await page.getByTestId('localized-number').innerText(),'1.234.567,89');
 const appearance=page.getByRole('button',{name:'[!! Appëáráncë !!]'});
 await appearance.click();
 const picker=page.getByRole('dialog',{name:'[!! Appëáráncë !!]'});
 await expect(picker).toHaveAttribute('dir','rtl');
 const toggle=picker.getByRole('switch',{name:'[!! Dárk mødë !!]'});
 await toggle.click();
 await expect(toggle).toBeChecked();
 await picker.getByRole('combobox',{name:'[!! Accënt !!]'}).selectOption('indigo');
 await expect(picker).toHaveAttribute('data-accord-palette','indigo');
 await expect(picker).toHaveAttribute('data-accord-theme','dark');
 await page.keyboard.press('Escape');
 await expect(picker).toBeHidden();
 await expect(appearance).toBeFocused();
 await accessible('pseudolocalized RTL');
 await page.screenshot({path:join(tmpdir(),'accord360-review-rtl.png'),fullPage:true});
 const failures=[];
 for(const timeZone of ['America/Los_Angeles','Asia/Kolkata','Europe/Berlin']) {
   const zoned=await browser.newContext({timezoneId:timeZone});const view=await zoned.newPage();
   view.on('pageerror',error=>failures.push(error.message));
   await view.goto(`${base}/iframe.html?id=accord360-datetime--browser-time-zone&viewMode=story`);
   const time=view.locator('time[datetime="2026-12-09T23:30:00.000Z"]');
   await expect(time).toHaveText(formatInstant('2026-12-09T23:30:00Z',{timeZone}));
   await expect(view.locator('time[datetime="2026-12-09"]')).toHaveText('Dec 9, 2026');
   if(timeZone==='America/Los_Angeles') {
     await view.goto(`${base}/iframe.html?id=accord360-datetime--daylight-saving&viewMode=story`);
     for(const instant of ['2026-03-08T09:59:00Z','2026-03-08T10:01:00Z','2026-11-01T08:30:00Z','2026-11-01T09:30:00Z'])
       await expect(view.locator(`time[datetime="${new Date(instant).toISOString()}"]`)).toHaveText(formatInstant(instant,{timeZone}));
   }
   await zoned.close();
 }
 const unknown=await browser.newContext();
 await unknown.addInitScript(()=>{const original=Intl.DateTimeFormat.prototype.resolvedOptions;Intl.DateTimeFormat.prototype.resolvedOptions=function(){return {...original.call(this),timeZone:undefined};};});
 const unknownPage=await unknown.newPage();await unknownPage.goto(`${base}/iframe.html?id=accord360-datetime--browser-time-zone&viewMode=story`);
 await expect(unknownPage.getByLabel('Local time unavailable')).toHaveText('—');await unknown.close();
 assert.deepEqual(failures,[]);
 console.log('Pseudolocalized RTL labels, locale formatting, three browser IANA zones, date rollover, DST and unavailable-zone fallback passed');
 console.log('Keyboard, focus return, clipboard, native password, async save, 8 appearance combinations, mobile, reduced motion and WCAG A/AA checks passed');
} finally { await browser.close(); }
