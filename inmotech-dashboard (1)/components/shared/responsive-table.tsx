"use client"

import type React from "react"
import { useState } from "react"
import { ChevronDown, ChevronUp, Search, Filter, Eye, Edit, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

interface Column {
  key: string
  label: string
  sortable?: boolean
  width?: string
  className?: string
  render?: (value: any, row: any) => React.ReactNode
}

interface ResponsiveTableProps {
  columns: Column[]
  data: any[]
  onView?: (row: any) => void
  onEdit?: (row: any) => void
  onDelete?: (row: any) => void
  searchable?: boolean
  filterable?: boolean
  className?: string
  emptyMessage?: string
  loading?: boolean
}

export const ResponsiveTable = ({
  columns,
  data,
  onView,
  onEdit,
  onDelete,
  searchable = true,
  filterable = false,
  className,
  emptyMessage = "No hay datos disponibles",
  loading = false,
}: ResponsiveTableProps) => {
  const [sortColumn, setSortColumn] = useState<string | null>(null)
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc")
  const [searchTerm, setSearchTerm] = useState("")
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 10

  const handleSort = (columnKey: string) => {
    if (sortColumn === columnKey) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc")
    } else {
      setSortColumn(columnKey)
      setSortDirection("asc")
    }
  }

  const filteredData = data.filter((row) => {
    if (!searchTerm) return true
    return Object.values(row).some((value) => String(value).toLowerCase().includes(searchTerm.toLowerCase()))
  })

  const sortedData = [...filteredData].sort((a, b) => {
    if (!sortColumn) return 0

    const aValue = a[sortColumn]
    const bValue = b[sortColumn]

    if (aValue < bValue) return sortDirection === "asc" ? -1 : 1
    if (aValue > bValue) return sortDirection === "asc" ? 1 : -1
    return 0
  })

  const paginatedData = sortedData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage)
  const totalPages = Math.ceil(sortedData.length / itemsPerPage)

  if (loading) {
    return (
      <div className="space-y-4">
        {searchable && (
          <div className="flex gap-4">
            <div className="flex-1">
              <div className="h-10 bg-slate-200 rounded-lg animate-pulse" />
            </div>
          </div>
        )}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="p-6 space-y-4">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="flex gap-4">
                {columns.map((_, j) => (
                  <div key={j} className="h-4 bg-slate-200 rounded animate-pulse flex-1" />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className={cn("space-y-4", className)}>
      {searchable && (
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
            <Input
              placeholder="Buscar..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-white border-slate-200 focus:border-blue-500 focus:ring-blue-500"
            />
          </div>
          {filterable && (
            <Button variant="outline" className="shrink-0 bg-transparent">
              <Filter className="h-4 w-4 mr-2" />
              Filtros
            </Button>
          )}
        </div>
      )}

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        {/* Desktop Table - Only show on large screens */}
        <div className="hidden xl:block">
          <div className="overflow-x-auto">
            <table className="w-full min-w-full">
              <thead className="bg-gradient-to-r from-slate-50 to-slate-100 border-b border-slate-200">
                <tr>
                  {columns.map((column) => (
                    <th
                      key={column.key}
                      className={cn(
                        "px-4 py-4 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider whitespace-nowrap",
                        column.sortable && "cursor-pointer hover:bg-slate-200 transition-colors duration-200",
                        column.className,
                      )}
                      onClick={() => column.sortable && handleSort(column.key)}
                    >
                      <div className="flex items-center gap-2">
                        {column.label}
                        {column.sortable && (
                          <div className="flex flex-col">
                            <ChevronUp
                              className={cn(
                                "h-3 w-3 transition-colors duration-200",
                                sortColumn === column.key && sortDirection === "asc"
                                  ? "text-blue-600"
                                  : "text-slate-400",
                              )}
                            />
                            <ChevronDown
                              className={cn(
                                "h-3 w-3 -mt-1 transition-colors duration-200",
                                sortColumn === column.key && sortDirection === "desc"
                                  ? "text-blue-600"
                                  : "text-slate-400",
                              )}
                            />
                          </div>
                        )}
                      </div>
                    </th>
                  ))}
                  {(onView || onEdit || onDelete) && (
                    <th className="px-4 py-4 text-right text-xs font-semibold text-slate-700 uppercase tracking-wider whitespace-nowrap">
                      Acciones
                    </th>
                  )}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {paginatedData.map((row, index) => (
                  <tr
                    key={index}
                    className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all duration-200"
                  >
                    {columns.map((column) => (
                      <td key={column.key} className="px-4 py-4 text-sm text-slate-900">
                        <div className="max-w-xs truncate">
                          {column.render ? column.render(row[column.key], row) : row[column.key]}
                        </div>
                      </td>
                    ))}
                    {(onView || onEdit || onDelete) && (
                      <td className="px-4 py-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          {onView && (
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => onView(row)}
                              className="h-8 w-8 p-0 text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                            >
                              <Eye className="h-4 w-4" />
                            </Button>
                          )}
                          {onEdit && (
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => onEdit(row)}
                              className="h-8 w-8 p-0 text-amber-600 hover:text-amber-700 hover:bg-amber-50"
                            >
                              <Edit className="h-4 w-4" />
                            </Button>
                          )}
                          {onDelete && (
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => onDelete(row)}
                              className="h-8 w-8 p-0 text-red-600 hover:text-red-700 hover:bg-red-50"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          )}
                        </div>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Tablet View - Show key columns only */}
        <div className="hidden md:block xl:hidden">
          <div className="divide-y divide-slate-200">
            {paginatedData.map((row, index) => (
              <div key={index} className="p-4 hover:bg-slate-50 transition-colors duration-200">
                <div className="flex items-center justify-between">
                  <div className="flex-1 grid grid-cols-2 gap-4">
                    {columns.slice(0, 2).map((column) => (
                      <div key={column.key}>
                        <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">
                          {column.label}
                        </span>
                        <div className="mt-1 text-sm text-slate-900">
                          {column.render ? column.render(row[column.key], row) : row[column.key]}
                        </div>
                      </div>
                    ))}
                  </div>
                  {(onView || onEdit || onDelete) && (
                    <div className="flex items-center gap-2 ml-4">
                      {onView && (
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => onView(row)}
                          className="h-8 w-8 p-0 text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                      )}
                      {onEdit && (
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => onEdit(row)}
                          className="h-8 w-8 p-0 text-amber-600 hover:text-amber-700 hover:bg-amber-50"
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                      )}
                      {onDelete && (
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => onDelete(row)}
                          className="h-8 w-8 p-0 text-red-600 hover:text-red-700 hover:bg-red-50"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile Cards - Show essential info only */}
        <div className="md:hidden divide-y divide-slate-200">
          {paginatedData.map((row, index) => (
            <div key={index} className="p-4 hover:bg-slate-50 transition-colors duration-200">
              <div className="space-y-3">
                {/* Show only the first column as main info */}
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="text-sm font-medium text-slate-900">
                      {columns[0].render ? columns[0].render(row[columns[0].key], row) : row[columns[0].key]}
                    </div>
                    {columns[1] && (
                      <div className="text-xs text-slate-500 mt-1">
                        {columns[1].render ? columns[1].render(row[columns[1].key], row) : row[columns[1].key]}
                      </div>
                    )}
                  </div>
                  {(onView || onEdit || onDelete) && (
                    <div className="flex items-center gap-1 ml-2">
                      {onView && (
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => onView(row)}
                          className="h-7 w-7 p-0 text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                        >
                          <Eye className="h-3 w-3" />
                        </Button>
                      )}
                      {onEdit && (
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => onEdit(row)}
                          className="h-7 w-7 p-0 text-amber-600 hover:text-amber-700 hover:bg-amber-50"
                        >
                          <Edit className="h-3 w-3" />
                        </Button>
                      )}
                      {onDelete && (
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => onDelete(row)}
                          className="h-7 w-7 p-0 text-red-600 hover:text-red-700 hover:bg-red-50"
                        >
                          <Trash2 className="h-3 w-3" />
                        </Button>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {paginatedData.length === 0 && (
          <div className="text-center py-12">
            <div className="text-slate-400 text-lg mb-2">📋</div>
            <p className="text-slate-600">{emptyMessage}</p>
          </div>
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-600">
            Mostrando {(currentPage - 1) * itemsPerPage + 1} a {Math.min(currentPage * itemsPerPage, sortedData.length)}{" "}
            de {sortedData.length} resultados
          </p>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="text-xs"
            >
              Anterior
            </Button>
            <div className="flex items-center gap-1">
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                const pageNum = i + 1
                return (
                  <Button
                    key={pageNum}
                    variant={currentPage === pageNum ? "default" : "outline"}
                    size="sm"
                    onClick={() => setCurrentPage(pageNum)}
                    className="w-8 h-8 p-0 text-xs"
                  >
                    {pageNum}
                  </Button>
                )
              })}
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="text-xs"
            >
              Siguiente
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
