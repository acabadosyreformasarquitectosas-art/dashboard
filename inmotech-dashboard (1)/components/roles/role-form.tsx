"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import PermissionSelector from "./permission-selector"
import { Shield } from "lucide-react"

interface RoleFormProps {
  role?: any
  onSubmit: (data: any) => void
  onCancel: () => void
  isLoading?: boolean
}

export default function RoleForm({ role, onSubmit, onCancel, isLoading = false }: RoleFormProps) {
  const [formData, setFormData] = useState({
    name: role?.name || "",
    description: role?.description || "",
    permissions: role?.permissions || {},
  })

  const [errors, setErrors] = useState<Record<string, string>>({})

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.name.trim()) newErrors.name = "El nombre del rol es requerido"
    if (formData.name.toLowerCase() === "administrador" && !role) {
      newErrors.name = "No se puede crear otro rol con el nombre 'Administrador'"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (validateForm()) {
      onSubmit(formData)
    }
  }

  const handleInputChange = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }))
    }
  }

  const handlePermissionChange = (sectionId: string, permissions: string[]) => {
    setFormData((prev) => ({
      ...prev,
      permissions: {
        ...prev.permissions,
        [sectionId]: permissions,
      },
    }))
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Basic Information */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 mb-4">
          <Shield className="h-5 w-5 text-primary" />
          <h3 className="text-lg font-semibold text-foreground">Información del Rol</h3>
        </div>

        <div>
          <Label htmlFor="name">Nombre del Rol *</Label>
          <Input
            id="name"
            value={formData.name}
            onChange={(e) => handleInputChange("name", e.target.value)}
            placeholder="Ej: Agente de Ventas"
            className={errors.name ? "border-destructive" : ""}
            disabled={role?.name === "Administrador"}
          />
          {errors.name && <p className="text-sm text-destructive mt-1">{errors.name}</p>}
          {role?.name === "Administrador" && (
            <p className="text-sm text-muted-foreground mt-1">El rol de Administrador no puede ser modificado</p>
          )}
        </div>

        <div>
          <Label htmlFor="description">Descripción</Label>
          <Textarea
            id="description"
            value={formData.description}
            onChange={(e) => handleInputChange("description", e.target.value)}
            placeholder="Describe las responsabilidades de este rol..."
            rows={3}
            disabled={role?.name === "Administrador"}
          />
        </div>
      </div>

      {/* Permissions */}
      {role?.name !== "Administrador" && (
        <div>
          <PermissionSelector selectedPermissions={formData.permissions} onPermissionChange={handlePermissionChange} />
        </div>
      )}

      {role?.name === "Administrador" && (
        <div className="bg-primary/5 border border-primary/20 rounded-lg p-4">
          <div className="flex items-center gap-2 text-primary mb-2">
            <Shield className="h-5 w-5" />
            <span className="font-medium">Rol de Administrador</span>
          </div>
          <p className="text-sm text-muted-foreground">
            El rol de Administrador tiene acceso completo a todas las funcionalidades del sistema y no puede ser
            modificado ni eliminado.
          </p>
        </div>
      )}

      {/* Form Actions */}
      <div className="flex justify-end space-x-4 pt-6 border-t border-border">
        <Button type="button" variant="outline" onClick={onCancel} disabled={isLoading}>
          Cancelar
        </Button>
        <Button
          type="submit"
          disabled={isLoading || role?.name === "Administrador"}
          className="bg-primary hover:bg-primary/90"
        >
          {isLoading ? "Guardando..." : role ? "Actualizar Rol" : "Crear Rol"}
        </Button>
      </div>
    </form>
  )
}
