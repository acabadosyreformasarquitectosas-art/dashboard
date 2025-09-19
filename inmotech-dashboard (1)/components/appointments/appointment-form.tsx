"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import Calendar from "./calendar"
import { Clock, User, Building2, Phone, Mail } from "lucide-react"

interface AppointmentFormProps {
  appointment?: any
  onSubmit: (data: any) => void
  onCancel: () => void
  isLoading?: boolean
  properties?: Array<{ id: number; title: string }>
}

const timeSlots = [
  "08:00",
  "08:30",
  "09:00",
  "09:30",
  "10:00",
  "10:30",
  "11:00",
  "11:30",
  "12:00",
  "12:30",
  "14:00",
  "14:30",
  "15:00",
  "15:30",
  "16:00",
  "16:30",
  "17:00",
  "17:30",
  "18:00",
]

const mockProperties = [
  { id: 1, title: "Apartamento Moderno en Zona Rosa" },
  { id: 2, title: "Casa Familiar en Chapinero" },
  { id: 3, title: "Oficina Ejecutiva Centro" },
]

// Mock blocked dates (weekends and some specific dates)
const getBlockedDates = () => {
  const blocked = []
  const today = new Date()

  // Block next 30 days' weekends and some random dates
  for (let i = 0; i < 30; i++) {
    const date = new Date(today)
    date.setDate(today.getDate() + i)

    // Block weekends
    if (date.getDay() === 0 || date.getDay() === 6) {
      blocked.push(new Date(date))
    }

    // Block some random dates as "no available"
    if (i === 5 || i === 12 || i === 18) {
      blocked.push(new Date(date))
    }
  }

  return blocked
}

export default function AppointmentForm({
  appointment,
  onSubmit,
  onCancel,
  isLoading = false,
  properties = mockProperties,
}: AppointmentFormProps) {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(
    appointment?.date ? new Date(appointment.date) : undefined,
  )
  const [formData, setFormData] = useState({
    clientName: appointment?.clientName || "",
    clientPhone: appointment?.clientPhone || "",
    clientEmail: appointment?.clientEmail || "",
    propertyId: appointment?.propertyId || "",
    time: appointment?.time || "",
    notes: appointment?.notes || "",
    status: appointment?.status || "Pendiente",
  })

  const [errors, setErrors] = useState<Record<string, string>>({})
  const [showCalendar, setShowCalendar] = useState(true)

  const blockedDates = getBlockedDates()

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.clientName.trim()) newErrors.clientName = "El nombre del cliente es requerido"
    if (!formData.clientPhone.trim()) newErrors.clientPhone = "El teléfono es requerido"
    if (!formData.clientEmail.trim()) newErrors.clientEmail = "El email es requerido"
    if (!selectedDate) newErrors.date = "La fecha es requerida"
    if (!formData.time) newErrors.time = "La hora es requerida"
    if (!formData.propertyId) newErrors.propertyId = "La propiedad es requerida"

    // Validate email format
    if (formData.clientEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.clientEmail)) {
      newErrors.clientEmail = "El formato del email no es válido"
    }

    // Validate phone format (basic)
    if (formData.clientPhone && !/^\d{10}$/.test(formData.clientPhone.replace(/\D/g, ""))) {
      newErrors.clientPhone = "El teléfono debe tener 10 dígitos"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (validateForm()) {
      const appointmentData = {
        ...formData,
        date: selectedDate?.toISOString().split("T")[0],
        property: properties.find((p) => p.id === Number(formData.propertyId))?.title || "",
      }
      onSubmit(appointmentData)
    }
  }

  const handleInputChange = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }))
    }
  }

  const handleDateSelect = (date: Date) => {
    setSelectedDate(date)
    if (errors.date) {
      setErrors((prev) => ({ ...prev, date: "" }))
    }
  }

  return (
    <div className="space-y-6">
      {/* Calendar Section */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-foreground">Seleccionar Fecha</h3>
          <Button type="button" variant="outline" size="sm" onClick={() => setShowCalendar(!showCalendar)}>
            {showCalendar ? "Ocultar" : "Mostrar"} Calendario
          </Button>
        </div>

        {showCalendar && (
          <div className="mb-6">
            <Calendar
              selectedDate={selectedDate}
              onDateSelect={handleDateSelect}
              blockedDates={blockedDates}
              appointments={[]} // You can pass existing appointments here
            />
            {errors.date && <p className="text-sm text-destructive mt-2">{errors.date}</p>}
          </div>
        )}

        {selectedDate && (
          <div className="bg-primary/5 border border-primary/20 rounded-lg p-4 mb-6">
            <div className="flex items-center gap-2 text-primary">
              <Clock className="h-5 w-5" />
              <span className="font-medium">
                Fecha seleccionada:{" "}
                {selectedDate.toLocaleDateString("es-ES", {
                  weekday: "long",
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Form Section */}
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Client Information */}
          <div className="md:col-span-2">
            <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
              <User className="h-5 w-5" />
              Información del Cliente
            </h3>
          </div>

          <div>
            <Label htmlFor="clientName">Nombre Completo *</Label>
            <Input
              id="clientName"
              value={formData.clientName}
              onChange={(e) => handleInputChange("clientName", e.target.value)}
              placeholder="Ej: Juan Pérez"
              className={errors.clientName ? "border-destructive" : ""}
            />
            {errors.clientName && <p className="text-sm text-destructive mt-1">{errors.clientName}</p>}
          </div>

          <div>
            <Label htmlFor="clientPhone">Teléfono *</Label>
            <div className="relative">
              <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                id="clientPhone"
                value={formData.clientPhone}
                onChange={(e) => handleInputChange("clientPhone", e.target.value)}
                placeholder="Ej: 3001234567"
                className={`pl-10 ${errors.clientPhone ? "border-destructive" : ""}`}
              />
            </div>
            {errors.clientPhone && <p className="text-sm text-destructive mt-1">{errors.clientPhone}</p>}
          </div>

          <div className="md:col-span-2">
            <Label htmlFor="clientEmail">Email *</Label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                id="clientEmail"
                type="email"
                value={formData.clientEmail}
                onChange={(e) => handleInputChange("clientEmail", e.target.value)}
                placeholder="Ej: juan.perez@email.com"
                className={`pl-10 ${errors.clientEmail ? "border-destructive" : ""}`}
              />
            </div>
            {errors.clientEmail && <p className="text-sm text-destructive mt-1">{errors.clientEmail}</p>}
          </div>

          {/* Appointment Details */}
          <div className="md:col-span-2">
            <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
              <Building2 className="h-5 w-5" />
              Detalles de la Cita
            </h3>
          </div>

          <div>
            <Label htmlFor="propertyId">Propiedad *</Label>
            <Select value={formData.propertyId} onValueChange={(value) => handleInputChange("propertyId", value)}>
              <SelectTrigger className={errors.propertyId ? "border-destructive" : ""}>
                <SelectValue placeholder="Seleccionar propiedad" />
              </SelectTrigger>
              <SelectContent>
                {properties.map((property) => (
                  <SelectItem key={property.id} value={property.id.toString()}>
                    {property.title}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.propertyId && <p className="text-sm text-destructive mt-1">{errors.propertyId}</p>}
          </div>

          <div>
            <Label htmlFor="time">Hora *</Label>
            <Select value={formData.time} onValueChange={(value) => handleInputChange("time", value)}>
              <SelectTrigger className={errors.time ? "border-destructive" : ""}>
                <SelectValue placeholder="Seleccionar hora" />
              </SelectTrigger>
              <SelectContent>
                {timeSlots.map((time) => (
                  <SelectItem key={time} value={time}>
                    {time}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.time && <p className="text-sm text-destructive mt-1">{errors.time}</p>}
          </div>

          <div>
            <Label htmlFor="status">Estado</Label>
            <Select value={formData.status} onValueChange={(value) => handleInputChange("status", value)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Pendiente">Pendiente</SelectItem>
                <SelectItem value="Confirmada">Confirmada</SelectItem>
                <SelectItem value="Completada">Completada</SelectItem>
                <SelectItem value="Cancelada">Cancelada</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="md:col-span-2">
            <Label htmlFor="notes">Notas Adicionales</Label>
            <Textarea
              id="notes"
              value={formData.notes}
              onChange={(e) => handleInputChange("notes", e.target.value)}
              placeholder="Información adicional sobre la cita..."
              rows={3}
            />
          </div>
        </div>

        {/* Form Actions */}
        <div className="flex justify-end space-x-4 pt-6 border-t border-border">
          <Button type="button" variant="outline" onClick={onCancel} disabled={isLoading}>
            Cancelar
          </Button>
          <Button type="submit" disabled={isLoading} className="bg-primary hover:bg-primary/90">
            {isLoading ? "Guardando..." : appointment ? "Actualizar Cita" : "Crear Cita"}
          </Button>
        </div>
      </form>
    </div>
  )
}
