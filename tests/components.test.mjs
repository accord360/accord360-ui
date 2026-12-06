// @vitest-environment node
import {test} from 'vitest';
import assert from 'node:assert/strict';
import { createElement as h, act, createRef, useState } from 'react';
import { renderToString } from 'react-dom/server';
import { createRoot } from 'react-dom/client';
import { JSDOM } from 'jsdom';


const dom = new JSDOM('<!doctype html><div id="root"></div>', { url: 'http://localhost', pretendToBeVisual: true });
globalThis.window = dom.window;
globalThis.document = dom.window.document;
globalThis.HTMLElement = dom.window.HTMLElement;
globalThis.getComputedStyle = dom.window.getComputedStyle.bind(dom.window);
globalThis.requestAnimationFrame = dom.window.requestAnimationFrame.bind(dom.window);
globalThis.cancelAnimationFrame = dom.window.cancelAnimationFrame.bind(dom.window);
globalThis.CustomEvent = dom.window.CustomEvent;
globalThis.IS_REACT_ACT_ENVIRONMENT = true;
const { Button, ConsoleShell, FormField, NavItem, Select, TextField, ThemeRoot, ModeSwitcher, ThemeControl, Tabs, TabsList, TabsTrigger, TabsContent } = await import('../dist/index.js');

async function mount(element, check) {
  const root = createRoot(document.getElementById('root'));
  await act(async () => root.render(element));
  try { await check(document.getElementById('root')); }
  finally { await act(async () => root.unmount()); }
}

test('fields connect labels, descriptions and errors with stable unique ids', async () => {
  await mount(h('div', null,
    h(FormField, { label: 'Name', hint: 'Visible to your team', error: 'Required' }, h(TextField, { 'aria-describedby': 'external' })),
    h(FormField, { label: 'Region', id: 'region' }, h(Select, null, h('option', { value: 'eu' }, 'Europe')))), (container) => {
    const input = container.querySelector('input');
    assert.equal(container.querySelector('label').htmlFor, input.id);
    assert.equal(input.getAttribute('aria-invalid'), 'true');
    assert.deepEqual(input.getAttribute('aria-describedby').split(' '), [`${input.id}-hint`, `${input.id}-error`, 'external']);
    assert.equal(container.querySelector('[role="alert"]').textContent, 'Required');
    assert.equal(container.querySelector('select').id, 'region');
    assert.notEqual(input.id, 'region');
  });
});
test('button defaults safely inside forms, forwards refs, and blocks loading clicks', async () => {
  let clicks = 0;
  const ref = createRef();
  await mount(h('form', null, h(Button, { loading: true, ref, onClick: () => clicks++ }, 'Save')), (container) => {
    const button = container.querySelector('button');
    assert.equal(button.type, 'button');
    assert.equal(button.disabled, true);
    assert.equal(button.getAttribute('aria-busy'), 'true');
    assert.equal(ref.current, button);
    button.click();
    assert.equal(clicks, 0);
  });
});
test('shell menu controls one navigation region and closes after a link is chosen', async () => {
  await mount(h(ThemeRoot, null, h(ConsoleShell, {
    brand: 'Example', navigation: h(NavItem, { href: '#inbox', active: true }, 'Inbox'),
  }, 'Content')), async (container) => {
    const button = container.querySelector('button');
    const sidebar = container.querySelector('aside');
    assert.equal(button.getAttribute('aria-controls'), sidebar.id);
    assert.equal(button.getAttribute('aria-expanded'), 'false');
    await act(async () => button.click());
    assert.equal(sidebar.dataset.open, 'true');
    assert.equal(button.getAttribute('aria-expanded'), 'true');
    const link = container.querySelector('nav a');
    assert.equal(link.getAttribute('aria-current'), 'page');
    await act(async () => link.click());
    assert.equal(sidebar.dataset.open, 'false');
    const skip = container.querySelector('.a360-skip');
    assert.equal(skip.hash.slice(1), container.querySelector('main').id);
  });
});
test('package renders on the server without a browser or theme hydration dependency', () => {
  const html = renderToString(h(ThemeRoot, { theme: 'dark' }, h(FormField, { label: 'Email' }, h(TextField, { type: 'email', required: true }))));
  assert.match(html, /data-accord-theme="dark"/);
  assert.match(html, /type="email"/);
  assert.doesNotMatch(html, /undefined/);
});


function EditorTabs({ manual = false, vertical = false }) {
  const [value, setValue] = useState('build');
  return h(Tabs, { value, onValueChange: setValue, activationMode: manual ? 'manual' : 'automatic', orientation: vertical ? 'vertical' : 'horizontal' },
    h(TabsList, { 'aria-label': 'Template editor' },
      h(TabsTrigger, { value: 'build' }, 'Build'),
      h(TabsTrigger, { value: 'disabled', disabled: true }, 'Unavailable'),
      h(TabsTrigger, { value: 'preview' }, 'Preview')),
    h(TabsContent, { value: 'build' }, h('input', { 'aria-label': 'Subject' })),
    h(TabsContent, { value: 'preview' }, 'Preview content'));
}
const key = async (element, value) => {
  await act(async () => element.dispatchEvent(new window.KeyboardEvent('keydown', { key: value, bubbles: true })));
  await act(async () => new Promise(resolve => setTimeout(resolve, 10)));
};
test('tabs link panels, skip disabled triggers, wrap, and support Home/End', async () => {
  await mount(h(ThemeRoot, null, h(EditorTabs)), async container => {
    const [build, disabled, preview] = container.querySelectorAll('[role="tab"]');
    assert.equal(disabled.disabled, true);
    const panel = container.querySelector('[role="tabpanel"]:not([hidden])');
    assert.equal(panel.getAttribute('aria-labelledby'), build.id);
    assert.equal(build.getAttribute('aria-controls'), panel.id);
    await act(async () => build.focus());
    await key(build, 'ArrowRight');
    assert.equal(document.activeElement, preview);
    assert.equal(preview.getAttribute('aria-selected'), 'true');
    assert.equal(container.querySelector('input'), null);
    await key(preview, 'ArrowRight');
    assert.equal(document.activeElement, build);
    await key(build, 'End');
    assert.equal(document.activeElement, preview);
    await key(preview, 'Home');
    assert.equal(document.activeElement, build);
    assert.equal(build.getAttribute('aria-selected'), 'true');
  });
});
test('manual vertical tabs separate arrow focus from activation', async () => {
  await mount(h(ThemeRoot, null, h(EditorTabs, { manual: true, vertical: true })), async container => {
    const [build, , preview] = container.querySelectorAll('[role="tab"]');
    await act(async () => build.focus());
    await key(build, 'ArrowDown');
    assert.equal(document.activeElement, preview);
    assert.equal(build.getAttribute('aria-selected'), 'true');
    await key(preview, 'Enter');
    assert.equal(preview.getAttribute('aria-selected'), 'true');
  });
});
test('new controls render on the server with deterministic theme and associations', () => {
  const html = renderToString(h(ThemeRoot, { storageKey: 'theme' }, h(ModeSwitcher), h(EditorTabs)));
  assert.match(html, /data-accord-theme="system"/);
  assert.match(html, /role="tablist"/);
  assert.match(html, /aria-controls=/);
});


test('force-mounted panels retain draft DOM while exposing their inactive state for shared CSS', async () => {
  await mount(h(ThemeRoot, null, h(Tabs, { defaultValue: 'build' },
    h(TabsList, { 'aria-label': 'Editor' }, h(TabsTrigger, { value: 'build' }, 'Build'), h(TabsTrigger, { value: 'preview' }, 'Preview')),
    h(TabsContent, { value: 'build', forceMount: true }, h('input', { defaultValue: 'Draft' })),
    h(TabsContent, { value: 'preview' }, 'Preview'))), async container => {
    const input = container.querySelector('input');
    input.value = 'Edited draft';
    const [build, preview] = container.querySelectorAll('[role="tab"]');
    await key(preview, 'Enter');
    assert.equal(input.closest('[role="tabpanel"]').dataset.state, 'inactive');
    assert.equal(container.querySelector('input'), input);
    await key(build, 'Enter');
    assert.equal(input.value, 'Edited draft');
    assert.equal(input.closest('[role="tabpanel"]').dataset.state, 'active');
  });
});

test('appearance popover uses a labeled button instead of a native select',()=>{const html=renderToString(h(ThemeRoot,null,h(ThemeControl)));assert.match(html,/aria-label="Appearance"/);assert.match(html,/aria-haspopup="dialog"/);assert.doesNotMatch(html,/<select/);});
