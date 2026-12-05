import type { Meta, StoryObj } from '@storybook/react-vite';
import { useReactTable, getCoreRowModel, getSortedRowModel, getPaginationRowModel } from '@tanstack/react-table';
import { useAppForm } from '../src/form.js';
import { DataTable, TablePagination } from '../src/table.js';
import { Card, CardBody } from '../src/index.js';
const meta = { title: 'Integrations/TanStack' } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
function FormDemo() {
  const form = useAppForm({ defaultValues: { name: '' }, onSubmit: async () => { await new Promise(resolve => setTimeout(resolve, 1000)); } });
  return <Card style={{ maxWidth: 480 }}><CardBody><form onSubmit={e => { e.preventDefault(); void form.handleSubmit(); }} style={{ display: 'grid', gap: 16 }}><form.AppField name="name" validators={{ onSubmit: ({ value }) => value.trim() ? undefined : 'Enter a name' }}>{field => <field.TextField label="Project name" hint="Submit an empty name to see validation" />}</form.AppField><form.AppForm><form.SubmitButton pendingLabel="Saving…">Save project</form.SubmitButton></form.AppForm></form></CardBody></Card>;
}
export const Form: Story = { render: () => <FormDemo /> };
const data = [{ name: 'Primary connection', status: 'Connected' }, { name: 'Sandbox', status: 'Paused' }, { name: 'Regional connection', status: 'Connected' }];
const columns = [{ accessorKey: 'name', header: 'Name' }, { accessorKey: 'status', header: 'Status' }];
function TableDemo({ empty = false }: { empty?: boolean }) {
  const table = useReactTable({ data: empty ? [] : data, columns, getCoreRowModel: getCoreRowModel(), getSortedRowModel: getSortedRowModel(), getPaginationRowModel: getPaginationRowModel(), initialState: { pagination: { pageSize: 2 } } });
  return <Card><CardBody><DataTable table={table} caption="Connections" /><TablePagination table={table} /></CardBody></Card>;
}
export const Table: Story = { render: () => <TableDemo /> };
export const EmptyTable: Story = { render: () => <TableDemo empty /> };
