"use client"

import type React from "react"

import { useState } from "react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { ChevronUp, ChevronDown, MoreHorizontal } from "lucide-react"
import { cn } from "@/lib/utils"

interface Column {
  key: string
  label: string
  sortable?: boolean
  render?: (value: any, row: any) => React.ReactNode
  className?: string
}

interface EnhancedTableProps {
  data: any[]
  columns: Column[]
  onRowClick?: (row: any) => void
  loading?: boolean
  emptyMessage?: string
  className?: string
}

export default function EnhancedTable({
  data,
  columns,
  onRowClick,
  loading = false,
  emptyMessage = "No hay datos disponibles",
  className,
}: EnhancedTableProps) {
  const [sortConfig, setSortConfig] = useState<{ key: string; direction: "asc" | "desc" } | null>(null)

  const handleSort = (key: string) => {
    let direction: "asc" | "desc" = "asc"
    if (sortConfig && sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc"
    }
    setSortConfig({ key, direction })
  }

  const sortedData = [...data].sort((a, b) => {
    if (!sortConfig) return 0

    const aValue = a[sortConfig.key]
    const bValue = b[sortConfig.key]

    if (aValue < bValue) return sortConfig.direction === "asc" ? -1 : 1
    if (aValue > bValue) return sortConfig.direction === "asc" ? 1 : -1
    return 0
  })

  if (loading) {
    return (
      <div className={cn("rounded-lg border border-border bg-card shadow-sm", className)}>
        <div className="p-6">
          <div className="space-y-4">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="flex space-x-4">
                {columns.map((_, j) => (
                  <div key={j} className="h-4 bg-muted animate-shimmer rounded flex-1"></div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className={cn("rounded-lg border border-border bg-card shadow-sm overflow-hidden", className)}>
      <Table>
        <TableHeader>
          <TableRow>
            {columns.map((column) => (
              <TableHead
                key={column.key}
                className={cn(
                  column.sortable && "cursor-pointer select-none hover:bg-primary/10 transition-colors duration-200",
                  column.className,
                )}
                onClick={() => column.sortable && handleSort(column.key)}
              >
                <div className="flex items-center gap-2">
                  <span>{column.label}</span>
                  {column.sortable && (
                    <div className="flex flex-col">
                      <ChevronUp
                        className={cn(
                          "h-3 w-3 transition-colors duration-200",
                          sortConfig?.key === column.key && sortConfig.direction === "asc"
                            ? "text-primary"
                            : "text-muted-foreground/50",
                        )}
                      />
                      <ChevronDown
                        className={cn(
                          "h-3 w-3 -mt-1 transition-colors duration-200",
                          sortConfig?.key === column.key && sortConfig.direction === "desc"
                            ? "text-primary"
                            : "text-muted-foreground/50",
                        )}
                      />
                    </div>
                  )}
                </div>
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {sortedData.length === 0 ? (
            <TableRow>
              <TableCell colSpan={columns.length} className="text-center py-12">
                <div className="flex flex-col items-center gap-2">
                  <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center">
                    <MoreHorizontal className="h-6 w-6 text-muted-foreground" />
                  </div>
                  <p className="text-muted-foreground">{emptyMessage}</p>
                </div>
              </TableCell>
            </TableRow>
          ) : (
            sortedData.map((row, index) => (
              <TableRow
                key={index}
                className={cn(
                  onRowClick && "cursor-pointer",
                  "hover:bg-gradient-to-r hover:from-primary/5 hover:to-secondary/5",
                )}
                onClick={() => onRowClick?.(row)}
              >
                {columns.map((column) => (
                  <TableCell key={column.key} className={column.className}>
                    {column.render ? column.render(row[column.key], row) : row[column.key]}
                  </TableCell>
                ))}
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  )
}
