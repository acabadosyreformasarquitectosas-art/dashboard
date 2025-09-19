"use client"

import { useState, useEffect } from "react"
import { X, CheckCircle, AlertTriangle, XCircle, Info } from "lucide-react"
import { cn } from "@/lib/utils"

export interface Alert {
  id: string
  type: "success" | "error" | "warning" | "info"
  title: string
  message?: string
  duration?: number
}

interface AlertProps {
  alert: Alert
  onClose: (id: string) => void
}

const AlertComponent = ({ alert, onClose }: AlertProps) => {
  const [isVisible, setIsVisible] = useState(false)
  const [isLeaving, setIsLeaving] = useState(false)

  useEffect(() => {
    setIsVisible(true)

    if (alert.duration && alert.duration > 0) {
      const timer = setTimeout(() => {
        handleClose()
      }, alert.duration)

      return () => clearTimeout(timer)
    }
  }, [alert.duration])

  const handleClose = () => {
    setIsLeaving(true)
    setTimeout(() => {
      onClose(alert.id)
    }, 300)
  }

  const getAlertStyles = () => {
    switch (alert.type) {
      case "success":
        return {
          container: "bg-gradient-to-r from-emerald-50 to-green-50 border-emerald-200 shadow-emerald-100",
          icon: "text-emerald-600",
          title: "text-emerald-800",
          message: "text-emerald-700",
          closeButton: "text-emerald-500 hover:text-emerald-700 hover:bg-emerald-100",
        }
      case "error":
        return {
          container: "bg-gradient-to-r from-red-50 to-rose-50 border-red-200 shadow-red-100",
          icon: "text-red-600",
          title: "text-red-800",
          message: "text-red-700",
          closeButton: "text-red-500 hover:text-red-700 hover:bg-red-100",
        }
      case "warning":
        return {
          container: "bg-gradient-to-r from-amber-50 to-yellow-50 border-amber-200 shadow-amber-100",
          icon: "text-amber-600",
          title: "text-amber-800",
          message: "text-amber-700",
          closeButton: "text-amber-500 hover:text-amber-700 hover:bg-amber-100",
        }
      case "info":
        return {
          container: "bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200 shadow-blue-100",
          icon: "text-blue-600",
          title: "text-blue-800",
          message: "text-blue-700",
          closeButton: "text-blue-500 hover:text-blue-700 hover:bg-blue-100",
        }
    }
  }

  const getIcon = () => {
    switch (alert.type) {
      case "success":
        return <CheckCircle className="h-5 w-5" />
      case "error":
        return <XCircle className="h-5 w-5" />
      case "warning":
        return <AlertTriangle className="h-5 w-5" />
      case "info":
        return <Info className="h-5 w-5" />
    }
  }

  const styles = getAlertStyles()

  return (
    <div
      className={cn(
        "relative flex items-start gap-3 p-4 rounded-xl border-2 shadow-lg backdrop-blur-sm transition-all duration-300 ease-out",
        styles.container,
        isVisible && !isLeaving ? "translate-x-0 opacity-100 scale-100" : "translate-x-full opacity-0 scale-95",
      )}
    >
      <div className={cn("flex-shrink-0 mt-0.5", styles.icon)}>{getIcon()}</div>

      <div className="flex-1 min-w-0">
        <h4 className={cn("text-sm font-semibold", styles.title)}>{alert.title}</h4>
        {alert.message && <p className={cn("text-sm mt-1", styles.message)}>{alert.message}</p>}
      </div>

      <button
        onClick={handleClose}
        className={cn("flex-shrink-0 p-1 rounded-lg transition-all duration-200", styles.closeButton)}
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  )
}

// Alert Container Component
export const AlertContainer = () => {
  const [alerts, setAlerts] = useState<Alert[]>([])

  const removeAlert = (id: string) => {
    setAlerts((prev) => prev.filter((alert) => alert.id !== id))
  }

  // Global function to add alerts
  useEffect(() => {
    const addAlert = (alert: Omit<Alert, "id">) => {
      const newAlert: Alert = {
        ...alert,
        id: Math.random().toString(36).substr(2, 9),
        duration: alert.duration || 5000,
      }
      setAlerts((prev) => [...prev, newAlert])
    }

    // Make it globally available
    ;(window as any).showAlert = addAlert

    return () => {
      delete (window as any).showAlert
    }
  }, [])

  return (
    <div className="fixed top-4 right-4 z-50 space-y-3 max-w-md w-full">
      {alerts.map((alert) => (
        <AlertComponent key={alert.id} alert={alert} onClose={removeAlert} />
      ))}
    </div>
  )
}

// Helper functions for easy use
export const showAlert = {
  success: (title: string, message?: string, duration?: number) => {
    if (typeof window !== "undefined" && (window as any).showAlert) {
      ;(window as any).showAlert({ type: "success", title, message, duration })
    }
  },
  error: (title: string, message?: string, duration?: number) => {
    if (typeof window !== "undefined" && (window as any).showAlert) {
      ;(window as any).showAlert({ type: "error", title, message, duration })
    }
  },
  warning: (title: string, message?: string, duration?: number) => {
    if (typeof window !== "undefined" && (window as any).showAlert) {
      ;(window as any).showAlert({ type: "warning", title, message, duration })
    }
  },
  info: (title: string, message?: string, duration?: number) => {
    if (typeof window !== "undefined" && (window as any).showAlert) {
      ;(window as any).showAlert({ type: "info", title, message, duration })
    }
  },
}

export default AlertContainer
