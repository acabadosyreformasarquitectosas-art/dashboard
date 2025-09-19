import React, { useState } from "react"
import { Link, useLocation } from "react-router-dom"
import {
  Home,
  Building2,
  Calendar,
  TrendingUp,
  FileText,
  BarChart3,
  Users,
  Settings,
  Menu,
  X,
  ChevronDown,
  ChevronRight,
  ExternalLink,
  LogOut,
} from "lucide-react"
import { Button } from "../ui/button"

const navigation = [
  { name: "Dashboard", href: "/", icon: Home, current: true },
  {
    name: "Inmuebles",
    href: "/inmuebles",
    icon: Building2,
    current: false,
    children: [
      { name: "Ver Todos", href: "/inmuebles" },
      { name: "Agregar Nuevo", href: "/inmuebles?modal=create" },
    ],
  },
  {
    name: "Citas",
    href: "/citas",
    icon: Calendar,
    current: false,
    children: [
      { name: "Ver Todas", href: "/citas" },
      { name: "Programar Nueva", href: "/citas?modal=create" },
    ],
  },
  {
    name: "Ventas",
    href: "/ventas",
    icon: TrendingUp,
    current: false,
    children: [
      { name: "Ver Todas", href: "/ventas" },
      { name: "Nueva Venta", href: "/ventas?modal=create" },
    ],
  },
  {
    name: "Arriendos",
    href: "/arriendos",
    icon: FileText,
    current: false,
    children: [
      { name: "Ver Todos", href: "/arriendos" },
      { name: "Nuevo Arriendo", href: "/arriendos?modal=create" },
    ],
  },
  {
    name: "Reportes Inmobiliarios",
    href: "/reportes",
    icon: BarChart3,
    current: false,
    children: [
      { name: "Ventas", href: "/reportes/ventas" },
      { name: "Arriendos", href: "/reportes/arriendos" },
      { name: "Propiedades", href: "/reportes/propiedades" },
    ],
  },
  { name: "Usuarios", href: "/usuarios", icon: Users, current: false },
  { name: "Roles", href: "/roles", icon: Settings, current: false },
]

export default function DashboardLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [expandedItems, setExpandedItems] = useState({})
  const location = useLocation()

  const toggleExpanded = (itemName) => {
    setExpandedItems((prev) => ({
      ...prev,
      [itemName]: !prev[itemName],
    }))
  }

  const isCurrentPath = (href) => {
    return location.pathname === href
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Mobile sidebar backdrop */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-40 bg-black/50 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Sidebar */}
      <div
        className={`
        fixed inset-y-0 left-0 z-50 w-72 bg-gradient-to-b from-sidebar via-sidebar to-sidebar/95 
        transform transition-transform duration-300 ease-in-out lg:translate-x-0
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
        border-r border-sidebar-border/20 shadow-2xl
      `}
      >
        <div className="flex h-full flex-col">
          {/* Logo */}
          <div className="flex h-16 items-center justify-between px-6 border-b border-sidebar-border/20">
            <div className="flex items-center space-x-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-sidebar-primary to-sidebar-accent">
                <Building2 className="h-5 w-5 text-white" />
              </div>
              <div>
                <h1 className="text-lg font-bold text-sidebar-foreground gradient-text">MATRIZ</h1>
                <p className="text-xs text-sidebar-foreground/70">INMOBILIARIA</p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden text-sidebar-foreground hover:bg-sidebar-accent/20"
            >
              <X className="h-5 w-5" />
            </Button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto custom-scrollbar">
            {navigation.map((item) => (
              <div key={item.name}>
                <div className="group">
                  <Link
                    to={item.href}
                    className={`
                      flex items-center justify-between w-full px-3 py-2.5 text-sm font-medium rounded-lg
                      transition-all duration-200 hover:bg-sidebar-accent/20
                      ${
                        isCurrentPath(item.href)
                          ? "bg-gradient-to-r from-sidebar-primary to-sidebar-accent text-sidebar-primary-foreground shadow-lg"
                          : "text-sidebar-foreground/80 hover:text-sidebar-foreground"
                      }
                    `}
                    onClick={(e) => {
                      if (item.children) {
                        e.preventDefault()
                        toggleExpanded(item.name)
                      }
                    }}
                  >
                    <div className="flex items-center space-x-3">
                      <item.icon className="h-5 w-5" />
                      <span>{item.name}</span>
                    </div>
                    {item.children && (
                      <div className="transition-transform duration-200">
                        {expandedItems[item.name] ? (
                          <ChevronDown className="h-4 w-4" />
                        ) : (
                          <ChevronRight className="h-4 w-4" />
                        )}
                      </div>
                    )}
                  </Link>
                </div>

                {/* Submenu */}
                {item.children && expandedItems[item.name] && (
                  <div className="ml-6 mt-2 space-y-1 animate-slide-up">
                    {item.children.map((child) => (
                      <Link
                        key={child.name}
                        to={child.href}
                        className="flex items-center px-3 py-2 text-sm text-sidebar-foreground/70 rounded-md hover:bg-sidebar-accent/10 hover:text-sidebar-foreground transition-colors duration-200"
                      >
                        <span>{child.name}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Footer */}
          <div className="p-4 border-t border-sidebar-border/20">
            <div className="space-y-2">
              <a
                href="/sitio"
                className="flex items-center space-x-3 px-3 py-2 text-sm text-sidebar-foreground/80 rounded-lg hover:bg-sidebar-accent/20 hover:text-sidebar-foreground transition-colors duration-200"
              >
                <ExternalLink className="h-4 w-4" />
                <span>Ir al Sitio</span>
              </a>
              <button className="flex items-center space-x-3 w-full px-3 py-2 text-sm text-red-400 rounded-lg hover:bg-red-500/10 hover:text-red-300 transition-colors duration-200">
                <LogOut className="h-4 w-4" />
                <span>Cerrar Sesión</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="lg:pl-72">
        {/* Mobile header */}
        <div className="sticky top-0 z-30 flex h-16 items-center gap-x-4 border-b border-border bg-background/95 backdrop-blur px-4 shadow-sm lg:hidden">
          <Button variant="ghost" size="sm" onClick={() => setSidebarOpen(true)} className="text-foreground">
            <Menu className="h-6 w-6" />
          </Button>
          <div className="flex items-center space-x-2">
            <Building2 className="h-6 w-6 text-primary" />
            <span className="font-semibold text-foreground">MATRIZ INMOBILIARIA</span>
          </div>
        </div>

        {/* Page content */}
        <main className="flex-1">
          <div className="p-4 lg:p-8">{children}</div>
        </main>
      </div>
    </div>
  )
}