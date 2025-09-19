"use client"

import { Button } from "@/components/ui/button"
import Modal from "./modal"
import { AlertTriangle, Trash2, Eye } from "lucide-react"

interface ConfirmationDialogProps {
  isOpen: boolean
  onClose: () => void
  onConfirm: () => void
  title: string
  message: string
  type?: "danger" | "warning" | "info"
  confirmText?: string
  cancelText?: string
  isLoading?: boolean
}

const typeConfig = {
  danger: {
    icon: Trash2,
    iconColor: "text-red-500",
    confirmButtonClass: "bg-red-600 hover:bg-red-700 text-white",
  },
  warning: {
    icon: AlertTriangle,
    iconColor: "text-yellow-500",
    confirmButtonClass: "bg-yellow-600 hover:bg-yellow-700 text-white",
  },
  info: {
    icon: Eye,
    iconColor: "text-blue-500",
    confirmButtonClass: "bg-blue-600 hover:bg-blue-700 text-white",
  },
}

export default function ConfirmationDialog({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  type = "danger",
  confirmText = "Confirmar",
  cancelText = "Cancelar",
  isLoading = false,
}: ConfirmationDialogProps) {
  const config = typeConfig[type]
  const Icon = config.icon

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title} size="sm">
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <div className={`p-3 rounded-full bg-muted ${config.iconColor}`}>
            <Icon className="h-6 w-6" />
          </div>
          <p className="text-foreground">{message}</p>
        </div>

        <div className="flex justify-end space-x-3">
          <Button variant="outline" onClick={onClose} disabled={isLoading}>
            {cancelText}
          </Button>
          <Button onClick={onConfirm} disabled={isLoading} className={config.confirmButtonClass}>
            {isLoading ? "Procesando..." : confirmText}
          </Button>
        </div>
      </div>
    </Modal>
  )
}
