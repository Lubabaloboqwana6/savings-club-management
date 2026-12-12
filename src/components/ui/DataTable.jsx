import { ChevronRight, MoreHorizontal } from 'lucide-react'
import { useState } from 'react'
import { SearchBar, FilterSelect } from './SearchBar'
import { Button } from './Button'
import { EmptyState } from './EmptyState'
import { TableSkeleton } from './LoadingStates'

/**
 * Professional financial data table.
 * columns: [{ key, header, align?, width?, render?(row), sortable?, sortValue?(row) }]
 */
export function DataTable({
  columns,
  rows,
  keyField = 'id',
  loading = false,
  emptyTitle = 'No records found',
  emptyMessage = 'There are no records to display yet.',
  emptyIcon,
  toolbar,
  searchable = false,
  searchPlaceholder = 'Search…',
  filters,
  onRowClick,
  pageSize = 10,
  footerNote,
}) {
  const [query, setQuery] = useState('')
  const [filterValues, setFilterValues] = useState(
    Object.fromEntries((filters || []).map((f) => [f.key, f.defaultValue || 'all'])),
  )
  const [page, setPage] = useState(1)
  const [sort, setSort] = useState(null)
  const [menuOpen, setMenuOpen] = useState(null)

  const filtered = rows.filter((row) => {
    if (searchable && query) {
      const haystack = Object.values(row).join(' ').toLowerCase()
      if (!haystack.includes(query.toLowerCase())) return false
    }
    for (const f of filters || []) {
      const v = filterValues[f.key]
      if (v && v !== 'all' && String(row[f.key]) !== v) return false
    }
    return true
  })

  let sorted = filtered
  if (sort) {
    const col = columns.find((c) => c.key === sort.key)
    if (col?.sortValue) {
      sorted = [...filtered].sort((a, b) => {
        const av = col.sortValue(a)
        const bv = col.sortValue(b)
        const cmp = av < bv ? -1 : av > bv ? 1 : 0
        return sort.dir === 'asc' ? cmp : -cmp
      })
    }
  }

  const totalPages = Math.max(1, Math.ceil(sorted.length / pageSize))
  const safePage = Math.min(page, totalPages)
  const pageRows = sorted.slice((safePage - 1) * pageSize, safePage * pageSize)

  const hasToolbar = searchable || (filters && filters.length > 0)

  return (
    <div>
      {hasToolbar && (
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 px-5 py-3 border-b border-slate-100">
          {searchable && (
            <SearchBar
              value={query}
              onChange={(v) => {
                setQuery(v)
                setPage(1)
              }}
              onClear={() => setQuery('')}
              placeholder={searchPlaceholder}
              className="sm:max-w-xs w-full"
            />
          )}
          {filters && filters.length > 0 && (
            <div className="flex items-center gap-3 flex-wrap">
              {filters.map((f) => (
                <FilterSelect
                  key={f.key}
                  label={f.label}
                  value={filterValues[f.key]}
                  options={f.options}
                  onChange={(v) => {
                    setFilterValues((prev) => ({ ...prev, [f.key]: v }))
                    setPage(1)
                  }}
                />
              ))}
            </div>
          )}
        </div>
      )}

      {loading ? (
        <TableSkeleton rows={5} cols={columns.length} />
      ) : pageRows.length === 0 ? (
        <EmptyState title={emptyTitle} message={emptyMessage} icon={emptyIcon} className="py-12" />
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/80">
                {columns.map((col) => {
                  const isSorted = sort?.key === col.key
                  return (
                    <th
                      key={col.key}
                      style={col.width ? { width: col.width } : undefined}
                      className={`px-4 py-2.5 text-xs font-semibold text-slate-500 uppercase tracking-wide whitespace-nowrap
                        ${col.align === 'right' ? 'text-right' : col.align === 'center' ? 'text-center' : 'text-left'}
                        ${col.sortable ? 'cursor-pointer select-none hover:text-slate-800' : ''}`}
                      onClick={
                        col.sortable
                          ? () =>
                              setSort((prev) =>
                                prev?.key === col.key
                                  ? { key: col.key, dir: prev.dir === 'asc' ? 'desc' : 'asc' }
                                  : { key: col.key, dir: 'asc' },
                              )
                          : undefined
                      }
                      aria-sort={isSorted ? (sort.dir === 'asc' ? 'ascending' : 'descending') : undefined}
                    >
                      <span className="inline-flex items-center gap-1">
                        {col.header}
                        {col.sortable && (
                          <span className={`text-[10px] ${isSorted ? 'text-navy-600' : 'text-slate-300'}`}>
                            {isSorted && sort.dir === 'desc' ? '▼' : '▲'}
                          </span>
                        )}
                      </span>
                    </th>
                  )
                })}
              </tr>
            </thead>
            <tbody>
              {pageRows.map((row, rowIdx) => (
                <tr
                  key={row[keyField] ?? rowIdx}
                  onClick={onRowClick ? () => onRowClick(row) : undefined}
                  className={`border-b border-slate-100 last:border-0 transition-colors
                    ${onRowClick ? 'cursor-pointer' : ''} hover:bg-navy-50/40`}
                >
                  {columns.map((col) => (
                    <td
                      key={col.key}
                      className={`px-4 py-3 align-middle ${
                        col.align === 'right' ? 'text-right tabular-nums' : col.align === 'center' ? 'text-center' : 'text-left'
                      }`}
                    >
                      {col.render ? col.render(row) : row[col.key]}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {!loading && sorted.length > pageSize && (
        <div className="flex items-center justify-between px-5 py-3 border-t border-slate-100 text-xs text-slate-500">
          <span>
            Showing {(safePage - 1) * pageSize + 1}–{Math.min(safePage * pageSize, sorted.length)} of {sorted.length}
          </span>
          <div className="flex items-center gap-1">
            <Button variant="secondary" size="sm" disabled={safePage === 1} onClick={() => setPage(safePage - 1)}>
              Previous
            </Button>
            <span className="px-2 tabular-nums">
              Page {safePage} of {totalPages}
            </span>
            <Button variant="secondary" size="sm" disabled={safePage === totalPages} onClick={() => setPage(safePage + 1)}>
              Next
            </Button>
          </div>
        </div>
      )}

      {footerNote && !loading && pageRows.length > 0 && (
        <div className="px-5 py-2.5 border-t border-slate-100 text-xs text-slate-500">{footerNote}</div>
      )}
    </div>
  )
}

/** Simple list-style table for mobile-friendly financial summaries */
export function MiniTable({ columns, rows, keyField = 'id' }) {
  return (
    <table className="w-full text-sm">
      <thead>
        <tr className="border-b border-slate-200">
          {columns.map((col) => (
            <th
              key={col.key}
              className={`px-4 py-2 text-xs font-semibold text-slate-500 uppercase tracking-wide ${
                col.align === 'right' ? 'text-right' : 'text-left'
              }`}
            >
              {col.header}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row[keyField]} className="border-b border-slate-100 last:border-0">
            {columns.map((col) => (
              <td key={col.key} className={`px-4 py-2.5 ${col.align === 'right' ? 'text-right tabular-nums' : ''}`}>
                {col.render ? col.render(row) : row[col.key]}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}
