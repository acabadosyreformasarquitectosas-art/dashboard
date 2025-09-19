"use client"

import { useState } from "react"
import DashboardLayout from "@/components/dashboard/dashboard-layout"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Modal from "@/components/shared/modal"
import SearchFilterBar from "@/components/shared/search-filter-bar"
import Pagination from "@/components/shared/pagination"
import PropertyForm from "@/components/properties/property-form"
import { ResponsiveTable } from "@/components/shared/responsive-table"
import { showAlert } from "@/components/shared/alert-system"
import { Plus, Eye, Edit, Trash2, MapPin, Bed, Bath, Car, Building2, Grid, List } from "lucide-react"

// Mock data
const mockProperties = [
  {
    id: 1,
    title: "Apartamento Moderno en Zona Rosa",
    type: "apartamento",
    price: "450000000",
    saleType: "venta",
    location: "Zona Rosa, Bogotá",
    bedrooms: 3,
    bathrooms: 2,
    parking: 1,
    area: "120",
    stratum: "4",
    status: "Disponible",
    images: ["/modern-apartment-building.png"],
    description: "Hermoso apartamento con acabados de lujo",
    hasGarage: true,
    address: "Carrera 15 #93-47, Zona Rosa, Bogotá",
  },
  {
    id: 2,
    title: "Casa Familiar en Chapinero",
    type: "casa",
    price: "680000000",
    saleType: "venta",
    location: "Chapinero, Bogotá",
    bedrooms: 4,
    bathrooms: 3,
    parking: 2,
    area: "180",
    stratum: "5",
    status: "En Proceso",
    images: ["/family-house-garden.png"],
    description: "Casa familiar con jardín y excelente ubicación",
    hasGarage: true,
    address: "Calle 68 #11-30, Chapinero, Bogotá",
  },
  {
    id: 3,
    title: "Oficina Ejecutiva Centro",
    type: "local",
    price: "320000000",
    saleType: "arriendo",
    location: "Centro, Bogotá",
    bedrooms: 0,
    bathrooms: 2,
    parking: 1,
    area: "85",
    stratum: "3",
    status: "Vendido",
    images: ["/modern-office-building.png"],
    description: "Oficina moderna en el centro de la ciudad",
    hasGarage: false,
    address: "Carrera 7 #32-16, Centro, Bogotá",
  },
]

const propertyFilters = [
  {
    key: "type",
    label: "Tipo",
    options: [
      { value: "casa", label: "Casa" },
      { value: "apartamento", label: "Apartamento" },
      { value: "apartaestudio", label: "Apartaestudio" },
      { value: "finca", label: "Finca" },
      { value: "terreno", label: "Terreno" },
      { value: "local", label: "Local Comercial" },
    ],
  },
  {
    key: "saleType",
    label: "Operación",
    options: [
      { value: "venta", label: "Venta" },
      { value: "arriendo", label: "Arriendo" },
      { value: "ambos", label: "Venta y Arriendo" },
    ],
  },
  {
    key: "status",
    label: "Estado",
    options: [
      { value: "Disponible", label: "Disponible" },
      { value: "En Proceso", label: "En Proceso" },
      { value: "Vendido", label: "Vendido" },
    ],
  },
]

export default function InmueblesPage() {
  const [properties, setProperties] = useState(mockProperties)
  const [filteredProperties, setFilteredProperties] = useState(mockProperties)
  const [currentPage, setCurrentPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [isEditModalOpen, setIsEditModalOpen] = useState(false)
  const [isViewModalOpen, setIsViewModalOpen] = useState(false)
  const [selectedProperty, setSelectedProperty] = useState<any>(null)
  const [viewMode, setViewMode] = useState<"grid" | "table">("grid")

  const totalPages = Math.ceil(filteredProperties.length / pageSize)
  const startIndex = (currentPage - 1) * pageSize
  const paginatedProperties = filteredProperties.slice(startIndex, startIndex + pageSize)

  const handleSearch = (query: string) => {
    const filtered = properties.filter(
      (property) =>
        property.title.toLowerCase().includes(query.toLowerCase()) ||
        property.location.toLowerCase().includes(query.toLowerCase()) ||
        property.type.toLowerCase().includes(query.toLowerCase()),
    )
    setFilteredProperties(filtered)
    setCurrentPage(1)
  }

  const handleFilter = (filters: Record<string, string>) => {
    let filtered = properties

    Object.entries(filters).forEach(([key, value]) => {
      filtered = filtered.filter((property) => property[key as keyof typeof property] === value)
    })

    setFilteredProperties(filtered)
    setCurrentPage(1)
  }

  const handleCreateProperty = (data: any) => {
    const newProperty = {
      ...data,
      id: Date.now(),
      status: "Disponible",
      location: data.address.split(",").slice(-2).join(",").trim(),
    }
    setProperties([newProperty, ...properties])
    setFilteredProperties([newProperty, ...filteredProperties])
    setIsCreateModalOpen(false)
    showAlert.success("Inmueble creado", "El inmueble se ha agregado exitosamente")
  }

  const handleEditProperty = (data: any) => {
    const updatedProperties = properties.map((p) => (p.id === selectedProperty.id ? { ...p, ...data } : p))
    setProperties(updatedProperties)
    setFilteredProperties(updatedProperties)
    setIsEditModalOpen(false)
    setSelectedProperty(null)
    showAlert.success("Inmueble actualizado", "Los cambios se han guardado correctamente")
  }

  const handleDeleteProperty = (id: number) => {
    if (confirm("¿Estás seguro de que deseas eliminar este inmueble?")) {
      const updatedProperties = properties.filter((p) => p.id !== id)
      setProperties(updatedProperties)
      setFilteredProperties(updatedProperties)
      showAlert.success("Inmueble eliminado", "El inmueble se ha eliminado correctamente")
    }
  }

  const formatPrice = (price: string) => {
    return new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: "COP",
      minimumFractionDigits: 0,
    }).format(Number(price))
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Disponible":
        return "bg-green-100 text-green-800 hover:bg-green-200"
      case "En Proceso":
        return "bg-yellow-100 text-yellow-800 hover:bg-yellow-200"
      case "Vendido":
        return "bg-red-100 text-red-800 hover:bg-red-200"
      default:
        return "bg-gray-100 text-gray-800 hover:bg-gray-200"
    }
  }

  const tableColumns = [
    {
      key: "title",
      label: "Título",
      sortable: true,
      render: (value: string, row: any) => (
        <div className="flex items-center gap-3">
          <img src={row.images[0] || "/placeholder.svg"} alt={value} className="w-12 h-12 rounded-lg object-cover" />
          <div>
            <p className="font-medium text-slate-900 line-clamp-1">{value}</p>
            <p className="text-sm text-slate-500 capitalize">{row.type}</p>
          </div>
        </div>
      ),
    },
    {
      key: "price",
      label: "Precio",
      sortable: true,
      render: (value: string) => <span className="font-semibold text-blue-600">{formatPrice(value)}</span>,
    },
    {
      key: "location",
      label: "Ubicación",
      render: (value: string) => (
        <div className="flex items-center gap-1">
          <MapPin className="h-4 w-4 text-slate-400" />
          <span className="text-sm text-slate-600 line-clamp-1">{value}</span>
        </div>
      ),
    },
    {
      key: "details",
      label: "Detalles",
      render: (value: any, row: any) => (
        <div className="flex items-center gap-4 text-sm text-slate-600">
          {row.bedrooms > 0 && (
            <div className="flex items-center gap-1">
              <Bed className="h-4 w-4" />
              {row.bedrooms}
            </div>
          )}
          <div className="flex items-center gap-1">
            <Bath className="h-4 w-4" />
            {row.bathrooms}
          </div>
          <div className="flex items-center gap-1">
            <Car className="h-4 w-4" />
            {row.parking}
          </div>
          <span>{row.area}m²</span>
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
            <h1 className="text-2xl font-bold text-foreground">Gestión de Inmuebles</h1>
            <p className="text-muted-foreground">Administra tu portafolio de propiedades</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center bg-slate-100 rounded-lg p-1">
              <Button
                variant={viewMode === "grid" ? "default" : "ghost"}
                size="sm"
                onClick={() => setViewMode("grid")}
                className="h-8 px-3"
              >
                <Grid className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === "table" ? "default" : "ghost"}
                size="sm"
                onClick={() => setViewMode("table")}
                className="h-8 px-3"
              >
                <List className="h-4 w-4" />
              </Button>
            </div>
            <Button onClick={() => setIsCreateModalOpen(true)} className="bg-primary hover:bg-primary/90">
              <Plus className="h-4 w-4 mr-2" />
              Agregar Inmueble
            </Button>
          </div>
        </div>

        {/* Search and Filters */}
        <SearchFilterBar
          onSearch={handleSearch}
          onFilter={handleFilter}
          filters={propertyFilters}
          placeholder="Buscar por título, ubicación o tipo..."
        />

        {/* Conditional rendering for grid and table views */}
        {viewMode === "table" ? (
          <ResponsiveTable
            columns={tableColumns}
            data={paginatedProperties}
            onView={(row) => {
              setSelectedProperty(row)
              setIsViewModalOpen(true)
            }}
            onEdit={(row) => {
              setSelectedProperty(row)
              setIsEditModalOpen(true)
            }}
            onDelete={(row) => handleDeleteProperty(row.id)}
            emptyMessage="No se encontraron inmuebles"
          />
        ) : (
          <>
            {/* Properties Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {paginatedProperties.map((property, index) => (
                <Card
                  key={property.id}
                  className="group hover:shadow-lg transition-all duration-300 animate-scale-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="aspect-video relative overflow-hidden rounded-t-lg">
                    <img
                      src={property.images[0] || "/placeholder.svg"}
                      alt={property.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-2 right-2">
                      <Badge className={getStatusColor(property.status)}>{property.status}</Badge>
                    </div>
                    <div className="absolute top-2 left-2">
                      <Badge variant="secondary" className="bg-black/50 text-white hover:bg-black/60">
                        {property.saleType === "venta"
                          ? "Venta"
                          : property.saleType === "arriendo"
                            ? "Arriendo"
                            : "Ambos"}
                      </Badge>
                    </div>
                  </div>

                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-semibold text-foreground line-clamp-2 flex-1">{property.title}</h3>
                      <div className="flex items-center ml-2">
                        <Building2 className="h-4 w-4 text-muted-foreground mr-1" />
                        <span className="text-sm text-muted-foreground capitalize">{property.type}</span>
                      </div>
                    </div>

                    <p className="text-lg font-bold text-primary mb-3">{formatPrice(property.price)}</p>

                    <div className="flex items-center text-sm text-muted-foreground mb-3">
                      <MapPin className="h-4 w-4 mr-1" />
                      <span className="line-clamp-1">{property.location}</span>
                    </div>

                    <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
                      {property.bedrooms > 0 && (
                        <div className="flex items-center">
                          <Bed className="h-4 w-4 mr-1" />
                          {property.bedrooms}
                        </div>
                      )}
                      <div className="flex items-center">
                        <Bath className="h-4 w-4 mr-1" />
                        {property.bathrooms}
                      </div>
                      <div className="flex items-center">
                        <Car className="h-4 w-4 mr-1" />
                        {property.parking}
                      </div>
                      <div className="text-xs">{property.area}m²</div>
                    </div>

                    <div className="flex items-center justify-between">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setSelectedProperty(property)
                          setIsViewModalOpen(true)
                        }}
                      >
                        <Eye className="h-4 w-4 mr-1" />
                        Ver
                      </Button>
                      <div className="flex space-x-1">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            setSelectedProperty(property)
                            setIsEditModalOpen(true)
                          }}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className="text-destructive hover:text-destructive hover:bg-destructive/10 bg-transparent"
                          onClick={() => handleDeleteProperty(property.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Empty State */}
            {filteredProperties.length === 0 && (
              <div className="text-center py-12">
                <Building2 className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-foreground mb-2">No se encontraron inmuebles</h3>
                <p className="text-muted-foreground mb-4">Intenta ajustar los filtros o agregar un nuevo inmueble</p>
                <Button onClick={() => setIsCreateModalOpen(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  Agregar Inmueble
                </Button>
              </div>
            )}

            {/* Pagination */}
            {filteredProperties.length > 0 && (
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                pageSize={pageSize}
                totalItems={filteredProperties.length}
                onPageChange={setCurrentPage}
                onPageSizeChange={setPageSize}
              />
            )}
          </>
        )}

        {/* Create Modal */}
        <Modal
          isOpen={isCreateModalOpen}
          onClose={() => setIsCreateModalOpen(false)}
          title="Crear Nuevo Inmueble"
          size="xl"
        >
          <PropertyForm onSubmit={handleCreateProperty} onCancel={() => setIsCreateModalOpen(false)} />
        </Modal>

        {/* Edit Modal */}
        <Modal
          isOpen={isEditModalOpen}
          onClose={() => {
            setIsEditModalOpen(false)
            setSelectedProperty(null)
          }}
          title="Editar Inmueble"
          size="xl"
        >
          {selectedProperty && (
            <PropertyForm
              property={selectedProperty}
              onSubmit={handleEditProperty}
              onCancel={() => {
                setIsEditModalOpen(false)
                setSelectedProperty(null)
              }}
            />
          )}
        </Modal>

        {/* View Modal */}
        <Modal
          isOpen={isViewModalOpen}
          onClose={() => {
            setIsViewModalOpen(false)
            setSelectedProperty(null)
          }}
          title="Detalles del Inmueble"
          size="xl"
        >
          {selectedProperty && (
            <div className="space-y-6">
              {/* Images */}
              {selectedProperty.images.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {selectedProperty.images.map((image: string, index: number) => (
                    <img
                      key={index}
                      src={image || "/placeholder.svg"}
                      alt={`${selectedProperty.title} - ${index + 1}`}
                      className="w-full h-48 object-cover rounded-lg border border-border"
                    />
                  ))}
                </div>
              )}

              {/* Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold text-foreground mb-4">Información General</h3>
                  <div className="space-y-3">
                    <div>
                      <span className="text-sm text-muted-foreground">Título:</span>
                      <p className="font-medium">{selectedProperty.title}</p>
                    </div>
                    <div>
                      <span className="text-sm text-muted-foreground">Tipo:</span>
                      <p className="font-medium capitalize">{selectedProperty.type}</p>
                    </div>
                    <div>
                      <span className="text-sm text-muted-foreground">Precio:</span>
                      <p className="font-medium text-primary">{formatPrice(selectedProperty.price)}</p>
                    </div>
                    <div>
                      <span className="text-sm text-muted-foreground">Operación:</span>
                      <p className="font-medium capitalize">{selectedProperty.saleType}</p>
                    </div>
                    <div>
                      <span className="text-sm text-muted-foreground">Estado:</span>
                      <Badge className={getStatusColor(selectedProperty.status)}>{selectedProperty.status}</Badge>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold text-foreground mb-4">Características</h3>
                  <div className="space-y-3">
                    <div>
                      <span className="text-sm text-muted-foreground">Área:</span>
                      <p className="font-medium">{selectedProperty.area} m²</p>
                    </div>
                    {selectedProperty.bedrooms > 0 && (
                      <div>
                        <span className="text-sm text-muted-foreground">Habitaciones:</span>
                        <p className="font-medium">{selectedProperty.bedrooms}</p>
                      </div>
                    )}
                    <div>
                      <span className="text-sm text-muted-foreground">Baños:</span>
                      <p className="font-medium">{selectedProperty.bathrooms}</p>
                    </div>
                    <div>
                      <span className="text-sm text-muted-foreground">Parqueaderos:</span>
                      <p className="font-medium">{selectedProperty.parking}</p>
                    </div>
                    {selectedProperty.stratum && (
                      <div>
                        <span className="text-sm text-muted-foreground">Estrato:</span>
                        <p className="font-medium">{selectedProperty.stratum}</p>
                      </div>
                    )}
                    <div>
                      <span className="text-sm text-muted-foreground">Garaje:</span>
                      <p className="font-medium">{selectedProperty.hasGarage ? "Sí" : "No"}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Address */}
              <div>
                <h3 className="font-semibold text-foreground mb-2">Ubicación</h3>
                <div className="flex items-center text-muted-foreground">
                  <MapPin className="h-4 w-4 mr-2" />
                  {selectedProperty.address}
                </div>
              </div>

              {/* Description */}
              {selectedProperty.description && (
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Descripción</h3>
                  <p className="text-muted-foreground">{selectedProperty.description}</p>
                </div>
              )}
            </div>
          )}
        </Modal>
      </div>
    </DashboardLayout>
  )
}
