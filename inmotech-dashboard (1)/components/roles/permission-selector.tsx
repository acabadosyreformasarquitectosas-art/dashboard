"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Modal from "@/components/shared/modal"
import { Plus, Edit, Trash2, Shield, Users, Building2, Calendar, TrendingUp, Key, BarChart3 } from "lucide-react"

interface Permission {
  id: string
  name: string
  description: string
  icon: any
  color: string
}

interface Section {
  id: string
  name: string
  description: string
  icon: any
  color: string
}

const permissions: Permission[] = [
  {
    id: "create",
    name: "Crear",
    description: "Permite crear nuevos registros",
    icon: Plus,
    color: "bg-green-500",
  },
  {
    id: "edit",
    name: "Editar",
    description: "Permite modificar registros existentes",
    icon: Edit,
    color: "bg-blue-500",
  },
  {
    id: "delete",
    name: "Eliminar",
    description: "Permite eliminar registros",
    icon: Trash2,
    color: "bg-red-500",
  },
]

const sections: Section[] = [
  {
    id: "users",
    name: "Usuarios",
    description: "Gestión de usuarios del sistema",
    icon: Users,
    color: "bg-purple-500",
  },
  {
    id: "properties",
    name: "Inmuebles",
    description: "Gestión de propiedades",
    icon: Building2,
    color: "bg-blue-500",
  },
  {
    id: "appointments",
    name: "Citas",
    description: "Gestión de citas con clientes",
    icon: Calendar,
    color: "bg-green-500",
  },
  {
    id: "sales",
    name: "Ventas",
    description: "Gestión de ventas",
    icon: TrendingUp,
    color: "bg-orange-500",
  },
  {
    id: "rentals",
    name: "Arriendos",
    description: "Gestión de arriendos",
    icon: Key,
    color: "bg-indigo-500",
  },
  {
    id: "reports",
    name: "Reportes",
    description: "Acceso a reportes y estadísticas",
    icon: BarChart3,
    color: "bg-gray-500",
  },
]

interface PermissionSelectorProps {
  selectedPermissions: Record<string, string[]>
  onPermissionChange: (sectionId: string, permissions: string[]) => void
}

export default function PermissionSelector({ selectedPermissions, onPermissionChange }: PermissionSelectorProps) {
  const [selectedSection, setSelectedSection] = useState<string | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const handlePermissionToggle = (sectionId: string, permissionId: string) => {
    const currentPermissions = selectedPermissions[sectionId] || []
    const newPermissions = currentPermissions.includes(permissionId)
      ? currentPermissions.filter((p) => p !== permissionId)
      : [...currentPermissions, permissionId]

    onPermissionChange(sectionId, newPermissions)
  }

  const openSectionModal = (sectionId: string) => {
    setSelectedSection(sectionId)
    setIsModalOpen(true)
  }

  const getPermissionCount = (sectionId: string) => {
    return selectedPermissions[sectionId]?.length || 0
  }

  const getTotalPermissions = () => {
    return Object.values(selectedPermissions).reduce((total, perms) => total + perms.length, 0)
  }

  return (
    <div className="space-y-6">
      {/* Permission Actions */}
      <div>
        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
          <Shield className="h-5 w-5" />
          Acciones de Permisos
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {permissions.map((permission) => (
            <Card key={permission.id} className="hover:shadow-md transition-shadow duration-200">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className={`${permission.color} p-2 rounded-lg`}>
                    <permission.icon className="h-5 w-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium text-foreground">{permission.name}</h4>
                    <p className="text-sm text-muted-foreground">{permission.description}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Sections */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-foreground">Secciones del Sistema</h3>
          <Badge variant="secondary" className="bg-primary/10 text-primary">
            {getTotalPermissions()} permisos asignados
          </Badge>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {sections.map((section) => {
            const permissionCount = getPermissionCount(section.id)
            return (
              <Card
                key={section.id}
                className="hover:shadow-md transition-all duration-200 cursor-pointer group"
                onClick={() => openSectionModal(section.id)}
              >
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className={`${section.color} p-2 rounded-lg group-hover:scale-105 transition-transform`}>
                      <section.icon className="h-5 w-5 text-white" />
                    </div>
                    {permissionCount > 0 && (
                      <Badge className="bg-green-100 text-green-800">{permissionCount} permisos</Badge>
                    )}
                  </div>
                  <h4 className="font-medium text-foreground mb-1">{section.name}</h4>
                  <p className="text-sm text-muted-foreground mb-3">{section.description}</p>
                  <Button variant="outline" size="sm" className="w-full bg-transparent">
                    Configurar Permisos
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>

      {/* Permission Detail Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false)
          setSelectedSection(null)
        }}
        title={`Permisos para ${sections.find((s) => s.id === selectedSection)?.name}`}
        size="md"
      >
        {selectedSection && (
          <div className="space-y-6">
            <div className="flex items-center gap-3 p-4 bg-muted/50 rounded-lg">
              {(() => {
                const section = sections.find((s) => s.id === selectedSection)
                if (!section) return null
                return (
                  <>
                    <div className={`${section.color} p-3 rounded-lg`}>
                      <section.icon className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">{section.name}</h4>
                      <p className="text-sm text-muted-foreground">{section.description}</p>
                    </div>
                  </>
                )
              })()}
            </div>

            <div>
              <h4 className="font-medium text-foreground mb-4">Selecciona los permisos para esta sección:</h4>
              <div className="space-y-3">
                {permissions.map((permission) => {
                  const isChecked = selectedPermissions[selectedSection]?.includes(permission.id) || false
                  return (
                    <div
                      key={permission.id}
                      className="flex items-center space-x-3 p-3 border border-border rounded-lg hover:bg-muted/50 transition-colors"
                    >
                      <Checkbox
                        id={`${selectedSection}-${permission.id}`}
                        checked={isChecked}
                        onCheckedChange={() => handlePermissionToggle(selectedSection, permission.id)}
                      />
                      <div className={`${permission.color} p-2 rounded`}>
                        <permission.icon className="h-4 w-4 text-white" />
                      </div>
                      <div className="flex-1">
                        <label
                          htmlFor={`${selectedSection}-${permission.id}`}
                          className="font-medium text-foreground cursor-pointer"
                        >
                          {permission.name}
                        </label>
                        <p className="text-sm text-muted-foreground">{permission.description}</p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            <div className="flex justify-end pt-4 border-t border-border">
              <Button
                onClick={() => {
                  setIsModalOpen(false)
                  setSelectedSection(null)
                }}
              >
                Guardar Permisos
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}
