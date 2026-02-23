"use client"

import { Bell, Search, User, LogOut, Settings, HelpCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { SidebarTrigger } from "@/components/ui/sidebar"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"

const notifications = [
  { id: 1, title: "Nueva tarea asignada", description: "Configuración de Google Analytics", time: "Hace 5 min", unread: true },
  { id: 2, title: "Clase en vivo en 1 hora", description: "Estrategias de Remarketing", time: "Hace 30 min", unread: true },
  { id: 3, title: "Tarea calificada", description: "Análisis de Competencia: 95/100", time: "Hace 2 horas", unread: false },
]

export function TopNavbar() {
  return (
    <header className="sticky top-0 z-40 flex h-16 items-center gap-4 border-b border-border bg-card px-4 lg:px-6">
      <SidebarTrigger className="-ml-2" />
      
      <div className="flex flex-1 items-center gap-4">
        <form className="hidden flex-1 md:flex md:max-w-sm">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Buscar cursos, recursos..."
              className="w-full pl-9"
            />
          </div>
        </form>
      </div>

      <div className="flex items-center gap-2">
        {/* Quick Links */}
        <div className="hidden items-center gap-1 lg:flex">
          <Button variant="ghost" size="sm" asChild>
            <a href="https://meet.google.com" target="_blank" rel="noopener noreferrer">
              Google Meet
            </a>
          </Button>
          <Button variant="ghost" size="sm" asChild>
            <a href="https://drive.google.com" target="_blank" rel="noopener noreferrer">
              Drive
            </a>
          </Button>
        </div>

        {/* Notifications */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="h-5 w-5" />
              <span className="absolute -right-0.5 -top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-destructive text-[10px] font-bold text-destructive-foreground">
                {notifications.filter(n => n.unread).length}
              </span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-80">
            <div className="flex items-center justify-between px-4 py-3 border-b border-border">
              <span className="font-semibold">Notificaciones</span>
              <Link href="/notificaciones" className="text-xs text-primary hover:underline">
                Ver todas
              </Link>
            </div>
            <div className="max-h-80 overflow-y-auto">
              {notifications.map((notification) => (
                <DropdownMenuItem key={notification.id} className="flex flex-col items-start gap-1 p-4 cursor-pointer">
                  <div className="flex w-full items-start justify-between gap-2">
                    <span className="font-medium text-sm">{notification.title}</span>
                    {notification.unread && (
                      <Badge variant="default" className="h-2 w-2 rounded-full p-0" />
                    )}
                  </div>
                  <span className="text-xs text-muted-foreground">{notification.description}</span>
                  <span className="text-xs text-muted-foreground">{notification.time}</span>
                </DropdownMenuItem>
              ))}
            </div>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* User Menu */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="rounded-full">
              <Avatar className="h-8 w-8">
                <AvatarFallback className="bg-primary text-primary-foreground text-sm">
                  ES
                </AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <div className="flex items-center gap-3 p-3">
              <Avatar className="h-10 w-10">
                <AvatarFallback className="bg-primary text-primary-foreground">ES</AvatarFallback>
              </Avatar>
              <div className="flex flex-col">
                <span className="text-sm font-medium">Elena Soto</span>
                <span className="text-xs text-muted-foreground">elena@ejemplo.com</span>
              </div>
            </div>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link href="/perfil" className="flex items-center">
                <User className="mr-2 h-4 w-4" />
                Mi Perfil
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link href="/configuracion" className="flex items-center">
                <Settings className="mr-2 h-4 w-4" />
                Configuración
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link href="/ayuda" className="flex items-center">
                <HelpCircle className="mr-2 h-4 w-4" />
                Ayuda
              </Link>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <a href="https://accounts.google.com/logout" className="flex items-center text-destructive">
                <LogOut className="mr-2 h-4 w-4" />
                Cerrar Sesión
              </a>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  )
}
