"use client"

import { useState } from "react"
import DashboardLayout from "@/components/dashboard/dashboard-layout"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Modal from "@/components/shared/modal"
import SearchFilterBar from "@/components/shared/search-filter-bar"
import Pagination from "@/components/shared/pagination"
import { ResponsiveTable } from "@/components/shared/responsive-table"
import { showAlert } from "@/components/shared/alert-system"
import { Plus, DollarSign, TrendingUp, Users, Building2, Calendar, User, Phone } from "lucide-react"

// Mock data
const mockSales = [
  {
    id: 1,
    propertyId: 1,
    property: "Apartamento Moderno en Zona Rosa",
    clientName: "María González",
    clientPhone: "3001234567",
    clientEmail: "maria.gonzalez@email.com",
    salePrice: 450000000,
    commission: 22500000,
    commissionRate: 5,
    status: "Completada",
    saleDate: "2024-12-15",
    agentName: "Carlos Mendoza",
    paymentMethod: "Financiación",
    notes: "Venta exitosa con financiación bancaria",
  },
  {
    id: 2,
    propertyId: 2,
    property: "Casa Familiar en Chapinero",
    clientName: "Roberto Silva",
    clientPhone: "3009876543",
    clientEmail: "roberto.silva@email.com",
    salePrice: 680000000,
    commission: 34000000,
    commissionRate: 5,
    status: "En Proceso",
    saleDate: "2024-12-20",
    agentName: "Ana Rodríguez",
    paymentMethod: "Contado",
    notes: "Pendiente documentación legal",
  },
  {
    id: 3,
    propertyId: 3,
    property: "Oficina Ejecutiva Centro",
    clientName: "Empresa XYZ Ltda",
    clientPhone: "3005555555",
    clientEmail: "contacto@empresaxyz.com",
    salePrice: 320000000,
    commission: 16000000,
    commissionRate: 5,
    status: "Negociación",
    saleDate: "2024-12-25",
    agentName: "Luis Martínez",
    paymentMethod: "Financiación",
    notes: "En proceso de negociación de precio",
  },
]

const salesFilters = [
  {
    key: "status",
    label: "Estado",
    options: [
      { value: "Completada", label: "Completada" },
      { value: "En Proceso", label: "En Proceso" },
      { value: "Negociación", label: "Negociación" },
      { value: "Cancelada", label: "Cancelada" },
    ],
  },
  {
    key: "paymentMethod",
    label: "Método de Pago",
    options: [
      { value: "Contado", label: "Contado" },
      { value: "Financiación", label: "Financiación" },
      { value: "Mixto", label: "Mixto" },
    ],
  },
]

export default function VentasPage() {
  const [sales, setSales] = useState(mockSales)
  const [filteredSales, setFilteredSales] = useState(mockSales)
  const [currentPage, setCurrentPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [isEditModalOpen, setIsEditModalOpen] = useState(false)
  const [isViewModalOpen, setIsViewModalOpen] = useState(false)
  const [selectedSale, setSelectedSale] = useState<any>(null)

  const totalPages = Math.ceil(filteredSales.length / pageSize)
  const startIndex = (currentPage - 1) * pageSize
  const paginatedSales = filteredSales.slice(startIndex, startIndex + pageSize)

  const handleSearch = (query: string) => {
    const filtered = sales.filter(
      (sale) =>
        sale.clientName.toLowerCase().includes(query.toLowerCase()) ||
        sale.property.toLowerCase().includes(query.toLowerCase()) ||
        sale.agentName.toLowerCase().includes(query.toLowerCase()),
    )
    setFilteredSales(filtered)
    setCurrentPage(1)
  }

  const handleFilter = (filters: Record<string, string>) => {
    let filtered = sales

    Object.entries(filters).forEach(([key, value]) => {
      filtered = filtered.filter((sale) => sale[key as keyof typeof sale] === value)
    })

    setFilteredSales(filtered)
    setCurrentPage(1)
  }

  const handleDeleteSale = (id: number) => {
    if (confirm("¿Estás seguro de que deseas eliminar esta venta?")) {
      const updatedSales = sales.filter((sale) => sale.id !== id)
      setSales(updatedSales)
      setFilteredSales(updatedSales)
      showAlert.success("Venta eliminada", "La venta se ha eliminado correctamente")
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Completada":
        return "bg-green-100 text-green-800 hover:bg-green-200"
      case "En Proceso":
        return "bg-blue-100 text-blue-800 hover:bg-blue-200"
      case "Negociación":
        return "bg-yellow-100 text-yellow-800 hover:bg-yellow-200"
      case "Cancelada":
        return "bg-red-100 text-red-800 hover:bg-red-200"
      default:
        return "bg-gray-100 text-gray-800 hover:bg-gray-200"
    }
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: "COP",
      minimumFractionDigits: 0,
    }).format(amount)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("es-ES", {
      day: "numeric",
      month: "short",
      year: "numeric",
    })
  }

  const totalSalesValue = sales
    .filter((sale) => sale.status === "Completada")
    .reduce((total, sale) => total + sale.salePrice, 0)

  const totalCommissions = sales
    .filter((sale) => sale.status === "Completada")
    .reduce((total, sale) => total + sale.commission, 0)

  const tableColumns = [
    {
      key: "property",
      label: "Propiedad",
      sortable: true,
      render: (value: string, row: any) => (
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
            <Building2 className="h-5 w-5 text-blue-600" />
          </div>
          <div>
            <p className="font-medium text-slate-900 line-clamp-1 max-w-[200px]">{value}</p>
            <p className="text-sm text-slate-500">{formatCurrency(row.salePrice)}</p>
          </div>
        </div>
      ),
    },
    {
      key: "clientName",
      label: "Cliente",
      sortable: true,
      render: (value: string, row: any) => (
        <div className="flex items-center gap-2">
          <User className="h-4 w-4 text-slate-400" />
          <div>
            <p className="font-medium text-slate-900">{value}</p>
            <div className="flex items-center gap-1 text-xs text-slate-500">
              <Phone className="h-3 w-3" />
              {row.clientPhone}
            </div>
          </div>
        </div>
      ),
    },
    {
      key: "agentName",
      label: "Agente",
      sortable: true,
      render: (value: string) => (
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
            <User className="h-4 w-4 text-green-600" />
          </div>
          <span className="text-sm font-medium text-slate-700">{value}</span>
        </div>
      ),
    },
    {
      key: "status",
      label: "Estado",
      sortable: true,
      render: (value: string) => <Badge className={getStatusColor(value)}>{value}</Badge>,
    },
    {
      key: "saleDate",
      label: "Fecha",
      sortable: true,
      render: (value: string) => (
        <div className="flex items-center gap-1 text-sm text-slate-600">
          <Calendar className="h-4 w-4" />
          {formatDate(value)}
        </div>
      ),
    },
  ]

  return (
    <DashboardLayout>
      <div className="space-y-6 animate-fade-in">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Gestión de Ventas</h1>
            <p className="text-muted-foreground">Administra las ventas de propiedades</p>
          </div>
          <Button onClick={() => setIsCreateModalOpen(true)} className="bg-primary hover:bg-primary/90">
            <Plus className="h-4 w-4 mr-2" />
            Nueva Venta
          </Button>
        </div>

        {/* Search and Filters */}
        <SearchFilterBar
          onSearch={handleSearch}
          onFilter={handleFilter}
          filters={salesFilters}
          placeholder="Buscar por cliente, propiedad o agente..."
        />

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Ventas</p>
                  <p className="text-2xl font-bold text-foreground">{sales.length}</p>
                </div>
                <DollarSign className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Valor Total</p>
                  <p className="text-lg font-bold text-green-600">{formatCurrency(totalSalesValue)}</p>
                </div>
                <TrendingUp className="h-8 w-8 text-green-500" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Comisiones</p>
                  <p className="text-lg font-bold text-blue-600">{formatCurrency(totalCommissions)}</p>
                </div>
                <DollarSign className="h-8 w-8 text-blue-500" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Completadas</p>
                  <p className="text-2xl font-bold text-orange-600">
                    {sales.filter((sale) => sale.status === "Completada").length}
                  </p>
                </div>
                <Users className="h-8 w-8 text-orange-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sales Table */}
        <ResponsiveTable
          columns={tableColumns}
          data={paginatedSales}
          onView={(row) => {
            setSelectedSale(row)
            setIsViewModalOpen(true)
          }}
          onEdit={(row) => {
            setSelectedSale(row)
            setIsEditModalOpen(true)
          }}
          onDelete={(row) => handleDeleteSale(row.id)}
          emptyMessage="No se encontraron ventas"
        />

        {/* Empty State */}
        {filteredSales.length === 0 && (
          <div className="text-center py-12">
            <DollarSign className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">No se encontraron ventas</h3>
            <p className="text-muted-foreground mb-4">Intenta ajustar los filtros o crear una nueva venta</p>
            <Button onClick={() => setIsCreateModalOpen(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Nueva Venta
            </Button>
          </div>
        )}

        {/* Pagination */}
        {filteredSales.length > 0 && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            pageSize={pageSize}
            totalItems={filteredSales.length}
            onPageChange={setCurrentPage}
            onPageSizeChange={setPageSize}
          />
        )}

        {/* View Modal */}
        <Modal
          isOpen={isViewModalOpen}
          onClose={() => {
            setIsViewModalOpen(false)
            setSelectedSale(null)
          }}
          title="Detalles de la Venta"
          size="lg"
        >
          {selectedSale && (
            <div className="space-y-6">
              {/* Sale Info */}
              <div className="flex items-center gap-4 p-4 bg-muted/50 rounded-lg">
                <Building2 className="h-8 w-8 text-primary" />
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-foreground">{selectedSale.property}</h3>
                  <p className="text-2xl font-bold text-green-600">{formatCurrency(selectedSale.salePrice)}</p>
                  <Badge className={getStatusColor(selectedSale.status)}>{selectedSale.status}</Badge>
                </div>
              </div>

              {/* Client and Agent Info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                    <User className="h-5 w-5" />
                    Cliente
                  </h4>
                  <div className="space-y-2">
                    <div>
                      <span className="text-sm text-muted-foreground">Nombre:</span>
                      <p className="font-medium">{selectedSale.clientName}</p>
                    </div>
                    <div>
                      <span className="text-sm text-muted-foreground">Teléfono:</span>
                      <p className="font-medium">{selectedSale.clientPhone}</p>
                    </div>
                    <div>
                      <span className="text-sm text-muted-foreground">Email:</span>
                      <p className="font-medium">{selectedSale.clientEmail}</p>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                    <Users className="h-5 w-5" />
                    Agente
                  </h4>
                  <div className="space-y-2">
                    <div>
                      <span className="text-sm text-muted-foreground">Nombre:</span>
                      <p className="font-medium">{selectedSale.agentName}</p>
                    </div>
                    <div>
                      <span className="text-sm text-muted-foreground">Comisión:</span>
                      <p className="font-medium text-green-600">{formatCurrency(selectedSale.commission)}</p>
                    </div>
                    <div>
                      <span className="text-sm text-muted-foreground">Tasa:</span>
                      <p className="font-medium">{selectedSale.commissionRate}%</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Sale Details */}
              <div>
                <h4 className="font-semibold text-foreground mb-3">Detalles de la Venta</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <span className="text-sm text-muted-foreground">Fecha de Venta:</span>
                    <p className="font-medium">{formatDate(selectedSale.saleDate)}</p>
                  </div>
                  <div>
                    <span className="text-sm text-muted-foreground">Método de Pago:</span>
                    <p className="font-medium">{selectedSale.paymentMethod}</p>
                  </div>
                </div>
              </div>

              {/* Notes */}
              {selectedSale.notes && (
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Notas</h4>
                  <p className="text-muted-foreground bg-muted/50 p-3 rounded-lg">{selectedSale.notes}</p>
                </div>
              )}
            </div>
          )}
        </Modal>
      </div>
    </DashboardLayout>
  )
}
