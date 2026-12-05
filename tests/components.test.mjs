import test from 'node:test';
import assert from 'node:assert/strict';
import { createElement as h, act, createRef } from 'react';
import { renderToString } from 'react-dom/server';
import { createRoot } from 'react-dom/client';
import { JSDOM } from 'jsdom';
import { Button, ConsoleShell, FormField, NavItem, Select, TextField, ThemeRoot } from '../dist/index.js';

const dom = new JSDOM('<!doctype html><div id="root"></div>', { url: 'http://localhost' });
globalThis.window = dom.window;
globalThis.document = dom.window.document;
globalThis.HTMLElement = dom.window.HTMLElement;
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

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
