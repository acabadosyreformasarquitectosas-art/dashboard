"use client"

import { useState } from "react"
import DashboardLayout from "@/components/dashboard/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Modal from "@/components/shared/modal"
import SearchFilterBar from "@/components/shared/search-filter-bar"
import Pagination from "@/components/shared/pagination"
import AppointmentForm from "@/components/appointments/appointment-form"
import Calendar from "@/components/appointments/calendar"
import { ResponsiveTable } from "@/components/shared/responsive-table"
import { showAlert } from "@/components/shared/alert-system"
import { Plus, CalendarIcon, Clock, User, Building2, Phone } from "lucide-react"

// Mock data
const mockAppointments = [
  {
    id: 1,
    clientName: "María González",
    clientPhone: "3001234567",
    clientEmail: "maria.gonzalez@email.com",
    propertyId: 1,
    property: "Apartamento Moderno en Zona Rosa",
    date: "2024-12-20",
    time: "10:00",
    status: "Confirmada",
    notes: "Cliente interesado en compra inmediata",
  },
  {
    id: 2,
    clientName: "Carlos Rodríguez",
    clientPhone: "3009876543",
    clientEmail: "carlos.rodriguez@email.com",
    propertyId: 2,
    property: "Casa Familiar en Chapinero",
    date: "2024-12-21",
    time: "14:30",
    status: "Pendiente",
    notes: "Primera visita, requiere información de financiación",
  },
  {
    id: 3,
    clientName: "Ana Martínez",
    clientPhone: "3005555555",
    clientEmail: "ana.martinez@email.com",
    propertyId: 3,
    property: "Oficina Ejecutiva Centro",
    date: "2024-12-22",
    time: "09:00",
    status: "Completada",
    notes: "Visita realizada exitosamente",
  },
]

const appointmentFilters = [
  {
    key: "status",
    label: "Estado",
    options: [
      { value: "Pendiente", label: "Pendiente" },
      { value: "Confirmada", label: "Confirmada" },
      { value: "Completada", label: "Completada" },
      { value: "Cancelada", label: "Cancelada" },
    ],
  },
  {
    key: "date",
    label: "Fecha",
    options: [
      { value: "today", label: "Hoy" },
      { value: "tomorrow", label: "Mañana" },
      { value: "week", label: "Esta semana" },
      { value: "month", label: "Este mes" },
    ],
  },
]

export default function CitasPage() {
  const [appointments, setAppointments] = useState(mockAppointments)
  const [filteredAppointments, setFilteredAppointments] = useState(mockAppointments)
  const [currentPage, setCurrentPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [isEditModalOpen, setIsEditModalOpen] = useState(false)
  const [isViewModalOpen, setIsViewModalOpen] = useState(false)
  const [isCalendarModalOpen, setIsCalendarModalOpen] = useState(false)
  const [selectedAppointment, setSelectedAppointment] = useState<any>(null)
  const [viewMode, setViewMode] = useState<"table" | "calendar">("table")

  const totalPages = Math.ceil(filteredAppointments.length / pageSize)
  const startIndex = (currentPage - 1) * pageSize
  const paginatedAppointments = filteredAppointments.slice(startIndex, startIndex + pageSize)

  const handleSearch = (query: string) => {
    const filtered = appointments.filter(
      (appointment) =>
        appointment.clientName.toLowerCase().includes(query.toLowerCase()) ||
        appointment.property.toLowerCase().includes(query.toLowerCase()) ||
        appointment.clientEmail.toLowerCase().includes(query.toLowerCase()),
    )
    setFilteredAppointments(filtered)
    setCurrentPage(1)
  }

  const handleFilter = (filters: Record<string, string>) => {
    let filtered = appointments

    Object.entries(filters).forEach(([key, value]) => {
      if (key === "date") {
        const today = new Date()
        const tomorrow = new Date(today)
        tomorrow.setDate(today.getDate() + 1)

        switch (value) {
          case "today":
            filtered = filtered.filter((apt) => apt.date === today.toISOString().split("T")[0])
            break
          case "tomorrow":
            filtered = filtered.filter((apt) => apt.date === tomorrow.toISOString().split("T")[0])
            break
          case "week":
            const weekStart = new Date(today)
            weekStart.setDate(today.getDate() - today.getDay())
            const weekEnd = new Date(weekStart)
            weekEnd.setDate(weekStart.getDate() + 6)
            filtered = filtered.filter((apt) => {
              const aptDate = new Date(apt.date)
              return aptDate >= weekStart && aptDate <= weekEnd
            })
            break
          case "month":
            filtered = filtered.filter((apt) => {
              const aptDate = new Date(apt.date)
              return aptDate.getMonth() === today.getMonth() && aptDate.getFullYear() === today.getFullYear()
            })
            break
        }
      } else {
        filtered = filtered.filter((appointment) => appointment[key as keyof typeof appointment] === value)
      }
    })

    setFilteredAppointments(filtered)
    setCurrentPage(1)
  }

  const handleCreateAppointment = (data: any) => {
    const newAppointment = {
      ...data,
      id: Date.now(),
    }
    setAppointments([newAppointment, ...appointments])
    setFilteredAppointments([newAppointment, ...filteredAppointments])
    setIsCreateModalOpen(false)
    showAlert.success("Cita creada", "La cita se ha programado exitosamente")
  }

  const handleEditAppointment = (data: any) => {
    const updatedAppointments = appointments.map((apt) =>
      apt.id === selectedAppointment.id ? { ...apt, ...data } : apt,
    )
    setAppointments(updatedAppointments)
    setFilteredAppointments(updatedAppointments)
    setIsEditModalOpen(false)
    setSelectedAppointment(null)
    showAlert.success("Cita actualizada", "Los cambios se han guardado correctamente")
  }

  const handleDeleteAppointment = (id: number) => {
    if (confirm("¿Estás seguro de que deseas eliminar esta cita?")) {
      const updatedAppointments = appointments.filter((apt) => apt.id !== id)
      setAppointments(updatedAppointments)
      setFilteredAppointments(updatedAppointments)
      showAlert.success("Cita eliminada", "La cita se ha eliminado correctamente")
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Confirmada":
        return "bg-green-100 text-green-800 hover:bg-green-200"
      case "Pendiente":
        return "bg-yellow-100 text-yellow-800 hover:bg-yellow-200"
      case "Completada":
        return "bg-blue-100 text-blue-800 hover:bg-blue-200"
      case "Cancelada":
        return "bg-red-100 text-red-800 hover:bg-red-200"
      default:
        return "bg-gray-100 text-gray-800 hover:bg-gray-200"
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("es-ES", {
      weekday: "short",
      day: "numeric",
      month: "short",
      year: "numeric",
    })
  }

  const tableColumns = [
    {
      key: "clientName",
      label: "Cliente",
      sortable: true,
      render: (value: string, row: any) => (
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
            <User className="h-5 w-5 text-blue-600" />
          </div>
          <div>
            <p className="font-medium text-slate-900">{value}</p>
            <div className="flex items-center gap-2 text-sm text-slate-500">
              <Phone className="h-3 w-3" />
              {row.clientPhone}
            </div>
          </div>
        </div>
      ),
    },
    {
      key: "property",
      label: "Propiedad",
      render: (value: string) => (
        <div className="flex items-center gap-2">
          <Building2 className="h-4 w-4 text-slate-400" />
          <span className="text-sm text-slate-600 line-clamp-2 max-w-[200px]">{value}</span>
        </div>
      ),
    },
    {
      key: "date",
      label: "Fecha y Hora",
      sortable: true,
      render: (value: string, row: any) => (
        <div className="space-y-1">
          <div className="flex items-center gap-1 text-sm font-medium">
            <CalendarIcon className="h-4 w-4 text-slate-400" />
            {formatDate(value)}
          </div>
          <div className="flex items-center gap-1 text-sm text-slate-500">
            <Clock className="h-4 w-4" />
            {row.time}
          </div>
        </div>
      ),
    },
    {
      key: "status",
      label: "Estado",
      sortable: true,
      render: (value: string) => <Badge className={getStatusColor(value)}>{value}</Badge>,
    },
  ]

  return (
    <DashboardLayout>
      <div className="space-y-6 animate-fade-in">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Gestión de Citas</h1>
            <p className="text-muted-foreground">Administra las citas con tus clientes</p>
          </div>
          <div className="flex gap-2">
            <Button variant={viewMode === "calendar" ? "default" : "outline"} onClick={() => setViewMode("calendar")}>
              <CalendarIcon className="h-4 w-4 mr-2" />
              Calendario
            </Button>
            <Button variant={viewMode === "table" ? "default" : "outline"} onClick={() => setViewMode("table")}>
              Lista
            </Button>
            <Button onClick={() => setIsCreateModalOpen(true)} className="bg-primary hover:bg-primary/90">
              <Plus className="h-4 w-4 mr-2" />
              Nueva Cita
            </Button>
          </div>
        </div>

        {/* Search and Filters */}
        <SearchFilterBar
          onSearch={handleSearch}
          onFilter={handleFilter}
          filters={appointmentFilters}
          placeholder="Buscar por cliente, propiedad o email..."
        />

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Citas</p>
                  <p className="text-2xl font-bold text-foreground">{appointments.length}</p>
                </div>
                <CalendarIcon className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Confirmadas</p>
                  <p className="text-2xl font-bold text-green-600">
                    {appointments.filter((apt) => apt.status === "Confirmada").length}
                  </p>
                </div>
                <Clock className="h-8 w-8 text-green-500" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Pendientes</p>
                  <p className="text-2xl font-bold text-yellow-600">
                    {appointments.filter((apt) => apt.status === "Pendiente").length}
                  </p>
                </div>
                <User className="h-8 w-8 text-yellow-500" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Completadas</p>
                  <p className="text-2xl font-bold text-blue-600">
                    {appointments.filter((apt) => apt.status === "Completada").length}
                  </p>
                </div>
                <Building2 className="h-8 w-8 text-blue-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Content */}
        {viewMode === "calendar" ? (
          <Card>
            <CardHeader>
              <CardTitle>Calendario de Citas</CardTitle>
            </CardHeader>
            <CardContent>
              <Calendar
                appointments={appointments}
                onDateSelect={(date) => {
                  // Handle date selection in calendar view
                  console.log("Selected date:", date)
                }}
              />
            </CardContent>
          </Card>
        ) : (
          <ResponsiveTable
            columns={tableColumns}
            data={paginatedAppointments}
            onView={(row) => {
              setSelectedAppointment(row)
              setIsViewModalOpen(true)
            }}
            onEdit={(row) => {
              setSelectedAppointment(row)
              setIsEditModalOpen(true)
            }}
            onDelete={(row) => handleDeleteAppointment(row.id)}
            emptyMessage="No se encontraron citas"
          />
        )}

        {/* Empty State */}
        {filteredAppointments.length === 0 && (
          <div className="text-center py-12">
            <CalendarIcon className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">No se encontraron citas</h3>
            <p className="text-muted-foreground mb-4">Intenta ajustar los filtros o crear una nueva cita</p>
            <Button onClick={() => setIsCreateModalOpen(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Nueva Cita
            </Button>
          </div>
        )}

        {/* Pagination */}
        {filteredAppointments.length > 0 && viewMode === "table" && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            pageSize={pageSize}
            totalItems={filteredAppointments.length}
            onPageChange={setCurrentPage}
            onPageSizeChange={setPageSize}
          />
        )}

        {/* Create Modal */}
        <Modal
          isOpen={isCreateModalOpen}
          onClose={() => setIsCreateModalOpen(false)}
          title="Crear Nueva Cita"
          size="xl"
        >
          <AppointmentForm onSubmit={handleCreateAppointment} onCancel={() => setIsCreateModalOpen(false)} />
        </Modal>

        {/* Edit Modal */}
        <Modal
          isOpen={isEditModalOpen}
          onClose={() => {
            setIsEditModalOpen(false)
            setSelectedAppointment(null)
          }}
          title="Editar Cita"
          size="xl"
        >
          {selectedAppointment && (
            <AppointmentForm
              appointment={selectedAppointment}
              onSubmit={handleEditAppointment}
              onCancel={() => {
                setIsEditModalOpen(false)
                setSelectedAppointment(null)
              }}
            />
          )}
        </Modal>

        {/* View Modal */}
        <Modal
          isOpen={isViewModalOpen}
          onClose={() => {
            setIsViewModalOpen(false)
            setSelectedAppointment(null)
          }}
          title="Detalles de la Cita"
          size="lg"
        >
          {selectedAppointment && (
            <div className="space-y-6">
              {/* Client Info */}
              <div>
                <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                  <User className="h-5 w-5" />
                  Información del Cliente
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <span className="text-sm text-muted-foreground">Nombre:</span>
                    <p className="font-medium">{selectedAppointment.clientName}</p>
                  </div>
                  <div>
                    <span className="text-sm text-muted-foreground">Teléfono:</span>
                    <p className="font-medium">{selectedAppointment.clientPhone}</p>
                  </div>
                  <div className="md:col-span-2">
                    <span className="text-sm text-muted-foreground">Email:</span>
                    <p className="font-medium">{selectedAppointment.clientEmail}</p>
                  </div>
                </div>
              </div>

              {/* Appointment Details */}
              <div>
                <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                  <CalendarIcon className="h-5 w-5" />
                  Detalles de la Cita
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <span className="text-sm text-muted-foreground">Fecha:</span>
                    <p className="font-medium">{formatDate(selectedAppointment.date)}</p>
                  </div>
                  <div>
                    <span className="text-sm text-muted-foreground">Hora:</span>
                    <p className="font-medium">{selectedAppointment.time}</p>
                  </div>
                  <div className="md:col-span-2">
                    <span className="text-sm text-muted-foreground">Propiedad:</span>
                    <p className="font-medium">{selectedAppointment.property}</p>
                  </div>
                  <div>
                    <span className="text-sm text-muted-foreground">Estado:</span>
                    <Badge className={getStatusColor(selectedAppointment.status)}>{selectedAppointment.status}</Badge>
                  </div>
                </div>
              </div>

              {/* Notes */}
              {selectedAppointment.notes && (
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Notas</h3>
                  <p className="text-muted-foreground bg-muted/50 p-3 rounded-lg">{selectedAppointment.notes}</p>
                </div>
              )}
            </div>
          )}
        </Modal>
      </div>
    </DashboardLayout>
  )
}
