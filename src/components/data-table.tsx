"use client";
import { useI18n } from "../i18n.js";

import { flexRender, type RowData, type Table } from "@tanstack/react-table";
import type { ReactNode } from "react";
import { Button } from "../index.js";

import {
  Table as RegistryTable,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
  TableCaption,
} from "./ui/table.js";
export interface DataTableProps<TData extends RowData> {
  table: Table<TData>;
  caption: string;
  emptyMessage?: ReactNode;
}

export function DataTable<TData extends RowData>({
  table,
  caption,
  emptyMessage,
}: DataTableProps<TData>) {
  const {t}=useI18n();
  const rows = table.getRowModel().rows;
  const primarySort = table.getState().sorting[0];

  return (
    <div className="a360-table-scroll">
      <RegistryTable className="a360-table">
        <TableCaption>{caption}</TableCaption>
        <TableHeader>
          {table.getHeaderGroups().map((group) => (
            <TableRow key={group.id}>
              {group.headers.map((header) => {
                if (header.isPlaceholder) {
                  return <TableHead key={header.id} colSpan={header.colSpan} />;
                }

                const { column } = header;
                const sorted = column.getIsSorted();
                const isLeaf = header.subHeaders.length === 0;
                const ariaSort =
                  isLeaf && primarySort?.id === column.id
                    ? primarySort.desc
                      ? "descending"
                      : "ascending"
                    : undefined;
                const label = flexRender(
                  column.columnDef.header,
                  header.getContext(),
                );

                return (
                  <TableHead
                    key={header.id}
                    colSpan={header.colSpan}
                    scope={isLeaf ? "col" : undefined}
                    aria-sort={ariaSort}
                  >
                    {isLeaf && column.getCanSort() ? (
                      <button
                        className="a360-table__sort"
                        type="button"
                        onClick={column.getToggleSortingHandler()}
                      >
                        {label}
                        <span aria-hidden="true">
                          {sorted === "asc"
                            ? "↑"
                            : sorted === "desc"
                              ? "↓"
                              : "↕"}
                        </span>
                      </button>
                    ) : (
                      label
                    )}
                  </TableHead>
                );
              })}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody>
          {rows.length === 0 && (
            <TableRow>
              <TableCell
                className="a360-table__empty"
                colSpan={Math.max(1, table.getVisibleLeafColumns().length)}
              >
                {emptyMessage ?? t("table.empty")}
              </TableCell>
            </TableRow>
          )}
          {rows.map((row) => (
            <TableRow key={row.id}>
              {row.getVisibleCells().map((cell) => (
                <TableCell key={cell.id}>
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </RegistryTable>
    </div>
  );
}

export function TablePagination<TData extends RowData>({
  table,
}: {
  table: Table<TData>;
}) {
  const {t,formatNumber}=useI18n();
  const { pageIndex } = table.getState().pagination;
  const pageCount = table.getPageCount();
  const page = pageIndex + 1;
  let pageStatus = t("pagination.page", {page:formatNumber(page)});
  if (pageCount === 0) pageStatus = t("pagination.empty");
  if (pageCount > 0) pageStatus = t("pagination.status", {page:formatNumber(page),pages:formatNumber(pageCount)});

  return (
    <div
      className="a360-table-pagination"
      role="group"
      aria-label={t("table.pagination")}
    >
      <span aria-live="polite">{pageStatus}</span>
      <Button
        variant="secondary"
        onClick={() => table.previousPage()}
        disabled={!table.getCanPreviousPage()}
      >
        {t("pagination.previous")}
      </Button>
      <Button
        variant="secondary"
        onClick={() => table.nextPage()}
        disabled={!table.getCanNextPage()}
      >
        {t("pagination.next")}
      </Button>
    </div>
  );
}
