// @vitest-environment node
import {test} from 'vitest';
import assert from 'node:assert/strict';
import { createElement as h, act, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { JSDOM } from 'jsdom';
import { useReactTable, getCoreRowModel, getSortedRowModel, getPaginationRowModel } from '@tanstack/react-table';
import { DataTable, TablePagination } from '@accord360/ui/table';
import { useAppForm } from '@accord360/ui/form';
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
const tableData = [{ name: 'Beta' }, { name: 'Alpha' }];
const tableColumns = [{ accessorKey: 'name', header: 'Name' }];
function TableFixture() {
  const [sorting, onSortingChange] = useState([]);
  const table = useReactTable({ data: tableData, columns: tableColumns, state: { sorting }, onSortingChange, getCoreRowModel: getCoreRowModel(), getSortedRowModel: getSortedRowModel(), getPaginationRowModel: getPaginationRowModel(), initialState: { pagination: { pageSize: 1 } } });
  return h('div', null, h(DataTable, { table, caption: 'Members' }), h(TablePagination, { table }));
}
test('table adapter uses app-owned sorting and pagination state', async () => {
  await mount(h(TableFixture), async container => {
    assert.equal(container.querySelector('caption').textContent, 'Members');
    assert.equal(container.querySelector('tbody td').textContent, 'Beta');
    const sort = container.querySelector('th button');
    await act(async () => sort.click());
    assert.equal(container.querySelector('th').getAttribute('aria-sort'), 'ascending');
    assert.equal(container.querySelector('tbody td').textContent, 'Alpha');
    await act(async () => [...container.querySelectorAll('button')].find(el => el.textContent === 'Next').click());
    assert.equal(container.querySelector('tbody td').textContent, 'Beta');
    assert.match(container.querySelector('[aria-live]').textContent, /Page 2 of 2/);
  });
});
function FormFixture() {
  const form = useAppForm({ defaultValues: { name: '' }, onSubmit: async () => {} });
  return h(form.AppForm, null, h('form', { onSubmit: e => { e.preventDefault(); void form.handleSubmit(); } },
    h(form.AppField, { name: 'name', validators: { onSubmit: ({ value }) => value ? undefined : 'Name is required' }, children: field => h(field.TextField, { label: 'Name' }) }),
    h(form.SubmitButton, null, 'Save')));
}
test('form adapter exposes submit validation through accessible shared fields', async () => {
  await mount(h(FormFixture), async container => {
    assert.equal(container.querySelector('label').htmlFor, container.querySelector('input').id);
    await act(async () => container.querySelector('button').click());
    assert.equal(container.querySelector('[role="alert"]').textContent, 'Name is required');
    assert.equal(container.querySelector('input').getAttribute('aria-invalid'), 'true');
  });
});
