"use client"

import { AdminLayout } from "@/components/admin/admin-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  BookOpen,
  Users,
  UserCog,
  AlertTriangle,
  AlertCircle,
  Info,
  ArrowRight,
  ExternalLink,
} from "lucide-react"
import Link from "next/link"
import { adminCourses, instructors, students, adminAlerts } from "@/lib/admin-mock-data"

export default function AdminDashboardPage() {
  const activeCourses = adminCourses.filter(c => c.status === "active").length
  const activeInstructors = instructors.filter(i => i.status === "active").length
  const activeStudents = students.filter(s => s.status === "active").length

  const getAlertIcon = (type: string) => {
    switch (type) {
      case "error":
        return <AlertCircle className="h-5 w-5 text-destructive" />
      case "warning":
        return <AlertTriangle className="h-5 w-5 text-warning" />
      case "info":
        return <Info className="h-5 w-5 text-primary" />
      default:
        return <Info className="h-5 w-5" />
    }
  }

  const getAlertBadgeVariant = (type: string) => {
    switch (type) {
      case "error":
        return "destructive"
      case "warning":
        return "secondary"
      case "info":
        return "outline"
      default:
        return "outline"
    }
  }

  return (
    <AdminLayout>
      <div className="p-6 lg:p-8 space-y-8">
        {/* Page Header */}
        <div>
          <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground mt-1">Vista general de la academia</p>
        </div>

        {/* Stats Cards */}
        <div className="grid gap-4 md:grid-cols-3">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Cursos Activos</CardTitle>
              <BookOpen className="h-5 w-5 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">{activeCourses}</div>
              <p className="text-xs text-muted-foreground mt-1">
                de {adminCourses.length} cursos totales
              </p>
              <Button variant="link" asChild className="px-0 mt-2 h-auto">
                <Link href="/admin/cursos" className="flex items-center gap-1 text-sm">
                  Ver cursos <ArrowRight className="h-3 w-3" />
                </Link>
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Instructores</CardTitle>
              <UserCog className="h-5 w-5 text-accent" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">{activeInstructors}</div>
              <p className="text-xs text-muted-foreground mt-1">
                instructores activos
              </p>
              <Button variant="link" asChild className="px-0 mt-2 h-auto">
                <Link href="/admin/instructores" className="flex items-center gap-1 text-sm">
                  Ver instructores <ArrowRight className="h-3 w-3" />
                </Link>
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Estudiantes</CardTitle>
              <Users className="h-5 w-5 text-success" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">{activeStudents}</div>
              <p className="text-xs text-muted-foreground mt-1">
                de {students.length} estudiantes registrados
              </p>
              <Button variant="link" asChild className="px-0 mt-2 h-auto">
                <Link href="/admin/estudiantes" className="flex items-center gap-1 text-sm">
                  Ver estudiantes <ArrowRight className="h-3 w-3" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Alerts Section */}
        <Card>
          <CardHeader>
            <CardTitle>Alertas y Pendientes</CardTitle>
            <CardDescription>Situaciones que requieren atención</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {adminAlerts.map((alert) => (
                <div
                  key={alert.id}
                  className="flex items-start gap-4 p-4 rounded-lg border border-border bg-card"
                >
                  <div className="flex-shrink-0 mt-0.5">
                    {getAlertIcon(alert.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h4 className="font-medium text-foreground">{alert.title}</h4>
                      <Badge variant={getAlertBadgeVariant(alert.type) as "destructive" | "secondary" | "outline"}>
                        {alert.type === "error" ? "Crítico" : alert.type === "warning" ? "Advertencia" : "Info"}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">{alert.description}</p>
                  </div>
                  {alert.link && (
                    <Button variant="ghost" size="sm" asChild>
                      <Link href={alert.link}>
                        <ExternalLink className="h-4 w-4" />
                      </Link>
                    </Button>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Acciones Rápidas</CardTitle>
            <CardDescription>Tareas frecuentes de administración</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <Button variant="outline" asChild className="h-auto py-4 flex-col gap-2 bg-transparent">
                <Link href="/admin/cursos?action=create">
                  <BookOpen className="h-5 w-5" />
                  <span>Crear Curso</span>
                </Link>
              </Button>
              <Button variant="outline" asChild className="h-auto py-4 flex-col gap-2 bg-transparent">
                <Link href="/admin/instructores?action=create">
                  <UserCog className="h-5 w-5" />
                  <span>Agregar Instructor</span>
                </Link>
              </Button>
              <Button variant="outline" asChild className="h-auto py-4 flex-col gap-2 bg-transparent">
                <Link href="/admin/estudiantes?action=invite">
                  <Users className="h-5 w-5" />
                  <span>Invitar Estudiante</span>
                </Link>
              </Button>
              <Button variant="outline" asChild className="h-auto py-4 flex-col gap-2 bg-transparent">
                <a href="https://admin.google.com" target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="h-5 w-5" />
                  <span>Google Admin</span>
                </a>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  )
}
