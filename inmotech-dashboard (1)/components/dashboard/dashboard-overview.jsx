"use client"

import { useState } from "react"
import { Building2, Calendar, TrendingUp, Users, Eye, Edit, Trash2, Bed, Bath, Car, Ruler } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

const stats = [
  {
    title: "Total Inmuebles",
    value: "248",
    change: "+12%",
    changeType: "positive",
    icon: Building2,
    color: "from-blue-500 to-blue-600",
  },
  {
    title: "Citas Programadas",
    value: "32",
    change: "+8%",
    changeType: "positive",
    icon: Calendar,
    color: "from-green-500 to-green-600",
  },
  {
    title: "Ventas del Mes",
    value: "18",
    change: "+23%",
    changeType: "positive",
    icon: TrendingUp,
    color: "from-purple-500 to-purple-600",
  },
  {
    title: "Clientes Activos",
    value: "156",
    change: "+5%",
    changeType: "positive",
    icon: Users,
    color: "from-orange-500 to-orange-600",
  },
]

const recentProperties = [
  {
    id: 1,
    title: "Apartamento Moderno en Zona Norte",
    type: "Apartamento",
    operation: "Venta",
    price: "$450,000,000",
    area: "120",
    bedrooms: 3,
    bathrooms: 2,
    parking: 1,
    stratum: 4,
    image: "/modern-apartment-building.png",
    status: "Disponible",
  },
  {
    id: 2,
    title: "Casa Familiar con Jardín",
    type: "Casa",
    operation: "Arriendo",
    price: "$2,500,000/mes",
    area: "180",
    bedrooms: 4,
    bathrooms: 3,
    parking: 2,
    stratum: 3,
    image: "/family-house-garden.png",
    status: "Disponible",
  },
  {
    id: 3,
    title: "Oficina Ejecutiva Centro",
    type: "Oficina",
    operation: "Venta",
    price: "$320,000,000",
    area: "85",
    bedrooms: 0,
    bathrooms: 1,
    parking: 1,
    stratum: 5,
    image: "/modern-office-building.png",
    status: "Reservado",
  },
]

export default function DashboardOverview() {
  const [selectedProperty, setSelectedProperty] = useState(null)

  const getStatusColor = (status) => {
    switch (status) {
      case "Disponible":
        return "bg-green-100 text-green-800 border-green-200"
      case "Reservado":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "Vendido":
        return "bg-red-100 text-red-800 border-red-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col space-y-2">
        <h1 className="text-3xl font-bold tracking-tight gradient-text">Dashboard</h1>
        <p className="text-muted-foreground">Resumen general de tu sistema inmobiliario</p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <Card key={stat.title} className="card-hover animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
              <div className={`p-2 rounded-lg bg-gradient-to-r ${stat.color}`}>
                <stat.icon className="h-4 w-4 text-white" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">{stat.value}</div>
              <p className="text-xs text-muted-foreground">
                <span className={`font-medium ${stat.changeType === "positive" ? "text-green-600" : "text-red-600"}`}>
                  {stat.change}
                </span>{" "}
                desde el mes pasado
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent Properties */}
      <Card className="animate-slide-up" style={{ animationDelay: "0.4s" }}>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-xl font-semibold">Inmuebles Recientes</CardTitle>
              <CardDescription>Últimas propiedades agregadas al sistema</CardDescription>
            </div>
            <Button variant="outline" asChild>
              <a href="/inmuebles">Ver Todos</a>
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {recentProperties.map((property, index) => (
              <div
                key={property.id}
                className="group relative overflow-hidden rounded-xl border border-border bg-card hover-lift animate-slide-up"
                style={{ animationDelay: `${0.5 + index * 0.1}s` }}
              >
                {/* Property Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={property.image || "/placeholder.svg"}
                    alt={property.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute top-3 left-3">
                    <Badge className={getStatusColor(property.status)}>{property.status}</Badge>
                  </div>
                  <div className="absolute top-3 right-3">
                    <Badge variant="secondary" className="bg-white/90 text-gray-800">
                      {property.operation}
                    </Badge>
                  </div>
                </div>

                {/* Property Info */}
                <div className="p-4 space-y-3">
                  <div>
                    <h3 className="font-semibold text-foreground line-clamp-2 group-hover:text-primary transition-colors">
                      {property.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">{property.type}</p>
                  </div>

                  <div className="text-lg font-bold text-primary">{property.price}</div>

                  {/* Property Details */}
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-1">
                        <Ruler className="h-4 w-4" />
                        <span>{property.area}m²</span>
                      </div>
                      {property.bedrooms > 0 && (
                        <div className="flex items-center space-x-1">
                          <Bed className="h-4 w-4" />
                          <span>{property.bedrooms}</span>
                        </div>
                      )}
                      <div className="flex items-center space-x-1">
                        <Bath className="h-4 w-4" />
                        <span>{property.bathrooms}</span>
                      </div>
                      {property.parking > 0 && (
                        <div className="flex items-center space-x-1">
                          <Car className="h-4 w-4" />
                          <span>{property.parking}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center justify-between pt-2 border-t border-border">
                    <div className="text-xs text-muted-foreground">Estrato {property.stratum}</div>
                    <div className="flex items-center space-x-1">
                      <Button
                        size="sm"
                        variant="ghost"
                        className="h-8 w-8 p-0 text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        className="h-8 w-8 p-0 text-amber-600 hover:text-amber-700 hover:bg-amber-50"
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        className="h-8 w-8 p-0 text-red-600 hover:text-red-700 hover:bg-red-50"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
