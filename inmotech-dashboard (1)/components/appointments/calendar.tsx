"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ChevronLeft, ChevronRight, Clock, User, Building2 } from "lucide-react"
import { cn } from "@/lib/utils"

interface CalendarProps {
  selectedDate?: Date
  onDateSelect: (date: Date) => void
  appointments?: Array<{
    id: number
    date: string
    time: string
    clientName: string
    property: string
    status: string
  }>
  blockedDates?: Date[]
}

const months = [
  "Enero",
  "Febrero",
  "Marzo",
  "Abril",
  "Mayo",
  "Junio",
  "Julio",
  "Agosto",
  "Septiembre",
  "Octubre",
  "Noviembre",
  "Diciembre",
]

const weekDays = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"]

export default function Calendar({ selectedDate, onDateSelect, appointments = [], blockedDates = [] }: CalendarProps) {
  const [currentDate, setCurrentDate] = useState(new Date())

  const today = new Date()
  const year = currentDate.getFullYear()
  const month = currentDate.getMonth()

  const firstDayOfMonth = new Date(year, month, 1)
  const lastDayOfMonth = new Date(year, month + 1, 0)
  const firstDayWeekday = firstDayOfMonth.getDay()
  const daysInMonth = lastDayOfMonth.getDate()

  const previousMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1))
  }

  const nextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1))
  }

  const isDateBlocked = (date: Date) => {
    return blockedDates.some(
      (blockedDate) =>
        blockedDate.getDate() === date.getDate() &&
        blockedDate.getMonth() === date.getMonth() &&
        blockedDate.getFullYear() === date.getFullYear(),
    )
  }

  const isWeekend = (date: Date) => {
    const day = date.getDay()
    return day === 0 || day === 6 // Sunday or Saturday
  }

  const isPastDate = (date: Date) => {
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    return date < today
  }

  const getAppointmentsForDate = (date: Date) => {
    const dateString = date.toISOString().split("T")[0]
    return appointments.filter((apt) => apt.date === dateString)
  }

  const isDateSelected = (date: Date) => {
    if (!selectedDate) return false
    return (
      date.getDate() === selectedDate.getDate() &&
      date.getMonth() === selectedDate.getMonth() &&
      date.getFullYear() === selectedDate.getFullYear()
    )
  }

  const handleDateClick = (date: Date) => {
    if (!isPastDate(date) && !isDateBlocked(date)) {
      onDateSelect(date)
    }
  }

  const renderCalendarDays = () => {
    const days = []

    // Empty cells for days before the first day of the month
    for (let i = 0; i < firstDayWeekday; i++) {
      days.push(<div key={`empty-${i}`} className="h-24 p-1" />)
    }

    // Days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(year, month, day)
      const isBlocked = isDateBlocked(date)
      const isWeekendDay = isWeekend(date)
      const isPast = isPastDate(date)
      const isSelected = isDateSelected(date)
      const dayAppointments = getAppointmentsForDate(date)
      const isToday =
        date.getDate() === today.getDate() &&
        date.getMonth() === today.getMonth() &&
        date.getFullYear() === today.getFullYear()

      const isDisabled = isPast || isBlocked || isWeekendDay

      days.push(
        <div
          key={day}
          className={cn(
            "h-24 p-1 border border-border cursor-pointer transition-all duration-200 hover:bg-muted/50",
            isDisabled && "cursor-not-allowed opacity-50",
            isSelected && "bg-primary/10 border-primary",
            isToday && "bg-accent/20",
          )}
          onClick={() => handleDateClick(date)}
        >
          <div className="h-full flex flex-col">
            <div className="flex items-center justify-between mb-1">
              <span
                className={cn(
                  "text-sm font-medium",
                  isSelected && "text-primary",
                  isToday && "text-accent-foreground",
                  isDisabled && "text-muted-foreground",
                )}
              >
                {day}
              </span>
              {isBlocked && <div className="w-2 h-2 bg-destructive rounded-full" />}
              {isWeekendDay && !isBlocked && <div className="w-2 h-2 bg-muted-foreground rounded-full" />}
            </div>

            <div className="flex-1 space-y-1 overflow-hidden">
              {dayAppointments.slice(0, 2).map((appointment) => (
                <div
                  key={appointment.id}
                  className="text-xs p-1 bg-primary/20 text-primary rounded truncate"
                  title={`${appointment.time} - ${appointment.clientName}`}
                >
                  {appointment.time}
                </div>
              ))}
              {dayAppointments.length > 2 && (
                <div className="text-xs text-muted-foreground">+{dayAppointments.length - 2} más</div>
              )}
            </div>
          </div>
        </div>,
      )
    }

    return days
  }

  return (
    <div className="bg-card rounded-lg border border-border p-4">
      {/* Calendar Header */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-foreground">
          {months[month]} {year}
        </h3>
        <div className="flex space-x-2">
          <Button variant="outline" size="sm" onClick={previousMonth}>
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="sm" onClick={nextMonth}>
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-4 mb-4 text-xs">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-primary/20 rounded" />
          <span>Disponible</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-destructive rounded-full" />
          <span>Bloqueado</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-muted-foreground rounded-full" />
          <span>Fin de semana</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-primary/20 rounded" />
          <span>Con citas</span>
        </div>
      </div>

      {/* Week Days Header */}
      <div className="grid grid-cols-7 gap-1 mb-2">
        {weekDays.map((day) => (
          <div key={day} className="h-8 flex items-center justify-center text-sm font-medium text-muted-foreground">
            {day}
          </div>
        ))}
      </div>

      {/* Calendar Grid */}
      <div className="grid grid-cols-7 gap-1">{renderCalendarDays()}</div>

      {/* Selected Date Info */}
      {selectedDate && (
        <div className="mt-4 p-3 bg-muted/50 rounded-lg">
          <h4 className="font-medium text-foreground mb-2">
            Fecha seleccionada:{" "}
            {selectedDate.toLocaleDateString("es-ES", {
              weekday: "long",
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </h4>
          {getAppointmentsForDate(selectedDate).length > 0 ? (
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Citas programadas:</p>
              {getAppointmentsForDate(selectedDate).map((appointment) => (
                <div key={appointment.id} className="flex items-center gap-2 text-sm">
                  <Clock className="h-4 w-4 text-primary" />
                  <span>{appointment.time}</span>
                  <User className="h-4 w-4 text-muted-foreground" />
                  <span>{appointment.clientName}</span>
                  <Building2 className="h-4 w-4 text-muted-foreground" />
                  <span className="truncate">{appointment.property}</span>
                  <Badge
                    className={
                      appointment.status === "Confirmada"
                        ? "bg-green-100 text-green-800"
                        : appointment.status === "Pendiente"
                          ? "bg-yellow-100 text-yellow-800"
                          : "bg-red-100 text-red-800"
                    }
                  >
                    {appointment.status}
                  </Badge>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">No hay citas programadas para esta fecha.</p>
          )}
        </div>
      )}
    </div>
  )
}
