"use client"

import { useState } from "react"
import DashboardLayout from "@/components/dashboard/dashboard-layout"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Modal from "@/components/shared/modal"
import SearchFilterBar from "@/components/shared/search-filter-bar"
import Pagination from "@/components/shared/pagination"
import RoleForm from "@/components/roles/role-form"
import { ResponsiveTable } from "@/components/shared/responsive-table"
import { showAlert } from "@/components/shared/alert-system"
import { Plus, Shield, Users, Crown, UserCheck } from "lucide-react"

// Mock data
const mockRoles = [
  {
    id: 1,
    name: "Administrador",
    description: "Acceso completo a todas las funcionalidades del sistema",
    permissions: {
      users: ["create", "edit", "delete"],
      properties: ["create", "edit", "delete"],
      appointments: ["create", "edit", "delete"],
      sales: ["create", "edit", "delete"],
      rentals: ["create", "edit", "delete"],
      reports: ["create", "edit", "delete"],
    },
    userCount: 2,
    isSystem: true,
    createdAt: "2024-01-01",
  },
  {
    id: 2,
    name: "Agente de Ventas",
    description: "Gestión de propiedades, citas y ventas",
    permissions: {
      properties: ["create", "edit"],
      appointments: ["create", "edit", "delete"],
      sales: ["create", "edit"],
      reports: ["edit"],
    },
    userCount: 5,
    isSystem: false,
    createdAt: "2024-02-15",
  },
  {
    id: 3,
    name: "Asistente",
    description: "Gestión básica de citas y consulta de propiedades",
    permissions: {
      properties: ["edit"],
      appointments: ["create", "edit"],
    },
    userCount: 3,
    isSystem: false,
    createdAt: "2024-03-10",
  },
]

const roleFilters = [
  {
    key: "isSystem",
    label: "Tipo",
    options: [
      { value: "true", label: "Sistema" },
      { value: "false", label: "Personalizado" },
    ],
  },
]

export default function RolesPage() {
  const [roles, setRoles] = useState(mockRoles)
  const [filteredRoles, setFilteredRoles] = useState(mockRoles)
  const [currentPage, setCurrentPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [isEditModalOpen, setIsEditModalOpen] = useState(false)
  const [isViewModalOpen, setIsViewModalOpen] = useState(false)
  const [selectedRole, setSelectedRole] = useState<any>(null)

  const totalPages = Math.ceil(filteredRoles.length / pageSize)
  const startIndex = (currentPage - 1) * pageSize
  const paginatedRoles = filteredRoles.slice(startIndex, startIndex + pageSize)

  const handleSearch = (query: string) => {
    const filtered = roles.filter(
      (role) =>
        role.name.toLowerCase().includes(query.toLowerCase()) ||
        role.description.toLowerCase().includes(query.toLowerCase()),
    )
    setFilteredRoles(filtered)
    setCurrentPage(1)
  }

  const handleFilter = (filters: Record<string, string>) => {
    let filtered = roles

    Object.entries(filters).forEach(([key, value]) => {
      if (key === "isSystem") {
        filtered = filtered.filter((role) => role.isSystem.toString() === value)
      }
    })

    setFilteredRoles(filtered)
    setCurrentPage(1)
  }

  const handleCreateRole = (data: any) => {
    const newRole = {
      ...data,
      id: Date.now(),
      userCount: 0,
      isSystem: false,
      createdAt: new Date().toISOString().split("T")[0],
    }
    setRoles([...roles, newRole])
    setFilteredRoles([...filteredRoles, newRole])
    setIsCreateModalOpen(false)
    showAlert.success("Rol creado", "El rol se ha creado exitosamente")
  }

  const handleEditRole = (data: any) => {
    const updatedRoles = roles.map((role) => (role.id === selectedRole.id ? { ...role, ...data } : role))
    setRoles(updatedRoles)
    setFilteredRoles(updatedRoles)
    setIsEditModalOpen(false)
    setSelectedRole(null)
    showAlert.success("Rol actualizado", "Los cambios se han guardado correctamente")
  }

  const handleDeleteRole = (id: number) => {
    const role = roles.find((r) => r.id === id)
    if (role?.isSystem) {
      showAlert.error("Error", "No se puede eliminar un rol del sistema")
      return
    }
    if (role?.userCount > 0) {
      showAlert.warning("Advertencia", "No se puede eliminar un rol que tiene usuarios asignados")
      return
    }
    if (confirm("¿Estás seguro de que deseas eliminar este rol?")) {
      const updatedRoles = roles.filter((role) => role.id !== id)
      setRoles(updatedRoles)
      setFilteredRoles(updatedRoles)
      showAlert.success("Rol eliminado", "El rol se ha eliminado correctamente")
    }
  }

  const getPermissionCount = (permissions: Record<string, string[]>) => {
    return Object.values(permissions).reduce((total, perms) => total + perms.length, 0)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("es-ES", {
      day: "numeric",
      month: "short",
      year: "numeric",
    })
  }

  const getPermissionSummary = (permissions: Record<string, string[]>) => {
    const sections = Object.keys(permissions)
    if (sections.length === 0) return "Sin permisos"
    if (sections.length <= 2) {
      return sections.join(", ")
    }
    return `${sections.slice(0, 2).join(", ")} y ${sections.length - 2} más`
  }

  const tableColumns = [
    {
      key: "name",
      label: "Rol",
      sortable: true,
      render: (value: string, row: any) => (
        <div className="flex items-center gap-3">
          <div
            className={`w-10 h-10 rounded-full flex items-center justify-center ${
              row.isSystem ? "bg-yellow-100" : "bg-blue-100"
            }`}
          >
            {row.isSystem ? (
              <Crown className="h-5 w-5 text-yellow-600" />
            ) : (
              <Shield className="h-5 w-5 text-blue-600" />
            )}
          </div>
          <div>
            <p className="font-medium text-slate-900">{value}</p>
            <p className="text-sm text-slate-500 line-clamp-1 max-w-[200px]">{row.description}</p>
          </div>
        </div>
      ),
    },
    {
      key: "permissions",
      label: "Permisos",
      render: (value: Record<string, string[]>) => (
        <div className="space-y-1">
          <Badge variant="secondary" className="bg-slate-100 text-slate-700">
            {getPermissionCount(value)} permisos
          </Badge>
          <p className="text-sm text-slate-500 line-clamp-1">{getPermissionSummary(value)}</p>
        </div>
      ),
    },
    {
      key: "userCount",
      label: "Usuarios",
      sortable: true,
      render: (value: number) => (
        <div className="flex items-center gap-2">
          <Users className="h-4 w-4 text-slate-400" />
          <span className="font-medium text-slate-700">{value}</span>
        </div>
      ),
    },
    {
      key: "isSystem",
      label: "Tipo",
      render: (value: boolean) => (
        <Badge className={value ? "bg-blue-100 text-blue-800" : "bg-green-100 text-green-800"}>
          {value ? "Sistema" : "Personalizado"}
        </Badge>
      ),
    },
    {
      key: "createdAt",
      label: "Creado",
      sortable: true,
      render: (value: string) => <span className="text-sm text-slate-600">{formatDate(value)}</span>,
    },
  ]

  return (
    <DashboardLayout>
      <div className="space-y-6 animate-fade-in">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Gestión de Roles</h1>
            <p className="text-muted-foreground">Administra los roles y permisos del sistema</p>
          </div>
          <Button onClick={() => setIsCreateModalOpen(true)} className="bg-primary hover:bg-primary/90">
            <Plus className="h-4 w-4 mr-2" />
            Crear Rol
          </Button>
        </div>

        {/* Search and Filters */}
        <SearchFilterBar
          onSearch={handleSearch}
          onFilter={handleFilter}
          filters={roleFilters}
          placeholder="Buscar por nombre o descripción..."
        />

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Roles</p>
                  <p className="text-2xl font-bold text-foreground">{roles.length}</p>
                </div>
                <Shield className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Roles Sistema</p>
                  <p className="text-2xl font-bold text-blue-600">{roles.filter((r) => r.isSystem).length}</p>
                </div>
                <Crown className="h-8 w-8 text-blue-500" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Roles Personalizados</p>
                  <p className="text-2xl font-bold text-green-600">{roles.filter((r) => !r.isSystem).length}</p>
                </div>
                <UserCheck className="h-8 w-8 text-green-500" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Usuarios Asignados</p>
                  <p className="text-2xl font-bold text-orange-600">
                    {roles.reduce((total, role) => total + role.userCount, 0)}
                  </p>
                </div>
                <Users className="h-8 w-8 text-orange-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Roles Table */}
        <ResponsiveTable
          columns={tableColumns}
          data={paginatedRoles}
          onView={(row) => {
            setSelectedRole(row)
            setIsViewModalOpen(true)
          }}
          onEdit={(row) => {
            if (row.isSystem && row.name === "Administrador") {
              showAlert.warning("Advertencia", "No se puede editar el rol de Administrador")
              return
            }
            setSelectedRole(row)
            setIsEditModalOpen(true)
          }}
          onDelete={(row) => handleDeleteRole(row.id)}
          emptyMessage="No se encontraron roles"
        />

        {/* Empty State */}
        {filteredRoles.length === 0 && (
          <div className="text-center py-12">
            <Shield className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">No se encontraron roles</h3>
            <p className="text-muted-foreground mb-4">Intenta ajustar los filtros o crear un nuevo rol</p>
            <Button onClick={() => setIsCreateModalOpen(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Crear Rol
            </Button>
          </div>
        )}

        {/* Pagination */}
        {filteredRoles.length > 0 && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            pageSize={pageSize}
            totalItems={filteredRoles.length}
            onPageChange={setCurrentPage}
            onPageSizeChange={setPageSize}
          />
        )}

        {/* Create Modal */}
        <Modal isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} title="Crear Nuevo Rol" size="xl">
          <RoleForm onSubmit={handleCreateRole} onCancel={() => setIsCreateModalOpen(false)} />
        </Modal>

        {/* Edit Modal */}
        <Modal
          isOpen={isEditModalOpen}
          onClose={() => {
            setIsEditModalOpen(false)
            setSelectedRole(null)
          }}
          title="Editar Rol"
          size="xl"
        >
          {selectedRole && (
            <RoleForm
              role={selectedRole}
              onSubmit={handleEditRole}
              onCancel={() => {
                setIsEditModalOpen(false)
                setSelectedRole(null)
              }}
            />
          )}
        </Modal>

        {/* View Modal */}
        <Modal
          isOpen={isViewModalOpen}
          onClose={() => {
            setIsViewModalOpen(false)
            setSelectedRole(null)
          }}
          title="Detalles del Rol"
          size="lg"
        >
          {selectedRole && (
            <div className="space-y-6">
              {/* Role Info */}
              <div className="flex items-center gap-4 p-4 bg-muted/50 rounded-lg">
                {selectedRole.isSystem ? (
                  <Crown className="h-8 w-8 text-yellow-500" />
                ) : (
                  <Shield className="h-8 w-8 text-primary" />
                )}
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-foreground">{selectedRole.name}</h3>
                  <p className="text-muted-foreground">{selectedRole.description}</p>
                  <div className="flex items-center gap-4 mt-2">
                    <Badge
                      className={selectedRole.isSystem ? "bg-blue-100 text-blue-800" : "bg-green-100 text-green-800"}
                    >
                      {selectedRole.isSystem ? "Rol del Sistema" : "Rol Personalizado"}
                    </Badge>
                    <span className="text-sm text-muted-foreground">{selectedRole.userCount} usuarios asignados</span>
                  </div>
                </div>
              </div>

              {/* Permissions */}
              <div>
                <h4 className="font-semibold text-foreground mb-4">Permisos Asignados</h4>
                {Object.keys(selectedRole.permissions).length > 0 ? (
                  <div className="space-y-4">
                    {Object.entries(selectedRole.permissions).map(([section, perms]) => (
                      <div key={section} className="border border-border rounded-lg p-4">
                        <h5 className="font-medium text-foreground mb-2 capitalize">{section}</h5>
                        <div className="flex flex-wrap gap-2">
                          {(perms as string[]).map((perm) => (
                            <Badge key={perm} variant="secondary" className="capitalize">
                              {perm === "create" ? "Crear" : perm === "edit" ? "Editar" : "Eliminar"}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-muted-foreground">No hay permisos asignados a este rol.</p>
                )}
              </div>

              {/* Metadata */}
              <div className="pt-4 border-t border-border">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">Creado:</span>
                    <p className="font-medium">{formatDate(selectedRole.createdAt)}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Total de permisos:</span>
                    <p className="font-medium">{getPermissionCount(selectedRole.permissions)}</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </Modal>
      </div>
    </DashboardLayout>
  )
}
