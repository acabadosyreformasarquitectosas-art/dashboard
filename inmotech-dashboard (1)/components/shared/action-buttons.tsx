"use client"

import { Eye, Edit, Trash2, MoreHorizontal } from "lucide-react"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { cn } from "@/lib/utils"

interface ActionButtonsProps {
  onView?: () => void
  onEdit?: () => void
  onDelete?: () => void
  viewLabel?: string
  editLabel?: string
  deleteLabel?: string
  compact?: boolean
  className?: string
}

export const ActionButtons = ({
  onView,
  onEdit,
  onDelete,
  viewLabel = "Ver",
  editLabel = "Editar",
  deleteLabel = "Eliminar",
  compact = false,
  className,
}: ActionButtonsProps) => {
  if (compact) {
    return (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            size="sm"
            className={cn("h-8 w-8 p-0 hover:bg-slate-100 transition-all duration-200", className)}
          >
            <MoreHorizontal className="h-4 w-4 text-slate-600" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-40">
          {onView && (
            <DropdownMenuItem onClick={onView} className="text-blue-600 focus:text-blue-700 focus:bg-blue-50">
              <Eye className="mr-2 h-4 w-4" />
              {viewLabel}
            </DropdownMenuItem>
          )}
          {onEdit && (
            <DropdownMenuItem onClick={onEdit} className="text-amber-600 focus:text-amber-700 focus:bg-amber-50">
              <Edit className="mr-2 h-4 w-4" />
              {editLabel}
            </DropdownMenuItem>
          )}
          {onDelete && (
            <DropdownMenuItem onClick={onDelete} className="text-red-600 focus:text-red-700 focus:bg-red-50">
              <Trash2 className="mr-2 h-4 w-4" />
              {deleteLabel}
            </DropdownMenuItem>
          )}
        </DropdownMenuContent>
      </DropdownMenu>
    )
  }

  return (
    <div className={cn("flex items-center gap-1", className)}>
      {onView && (
        <Button
          variant="ghost"
          size="sm"
          onClick={onView}
          className="h-8 w-8 p-0 text-blue-600 hover:text-blue-700 hover:bg-blue-50 transition-all duration-200 group"
        >
          <Eye className="h-4 w-4 group-hover:scale-110 transition-transform duration-200" />
        </Button>
      )}
      {onEdit && (
        <Button
          variant="ghost"
          size="sm"
          onClick={onEdit}
          className="h-8 w-8 p-0 text-amber-600 hover:text-amber-700 hover:bg-amber-50 transition-all duration-200 group"
        >
          <Edit className="h-4 w-4 group-hover:scale-110 transition-transform duration-200" />
        </Button>
      )}
      {onDelete && (
        <Button
          variant="ghost"
          size="sm"
          onClick={onDelete}
          className="h-8 w-8 p-0 text-red-600 hover:text-red-700 hover:bg-red-50 transition-all duration-200 group"
        >
          <Trash2 className="h-4 w-4 group-hover:scale-110 transition-transform duration-200" />
        </Button>
      )}
    </div>
  )
}
