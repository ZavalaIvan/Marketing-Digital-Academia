"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Bell,
  Video,
  FileText,
  MessageSquare,
  Award,
  CheckCircle2,
  Clock,
} from "lucide-react"

interface Notification {
  id: string
  type: "class" | "task" | "message" | "grade" | "certificate"
  title: string
  description: string
  time: string
  read: boolean
  link?: string
}

const notifications: Notification[] = [
  {
    id: "1",
    type: "class",
    title: "Clase en vivo en 1 hora",
    description: "Estrategias de Remarketing - Marketing Digital Avanzado",
    time: "Hace 5 minutos",
    read: false,
    link: "https://meet.google.com/klm-nopq-rst",
  },
  {
    id: "2",
    type: "task",
    title: "Nueva tarea asignada",
    description: "Configuración de Google Analytics - Fecha límite: 25 de febrero",
    time: "Hace 30 minutos",
    read: false,
  },
  {
    id: "3",
    type: "grade",
    title: "Tarea calificada",
    description: "Análisis de Competencia - Calificación: 95/100",
    time: "Hace 2 horas",
    read: false,
  },
  {
    id: "4",
    type: "message",
    title: "Nuevo mensaje del instructor",
    description: "María García López te envió un mensaje en el chat del curso",
    time: "Hace 3 horas",
    read: true,
  },
  {
    id: "5",
    type: "class",
    title: "Clase grabada disponible",
    description: "La grabación de 'Introducción a Google Ads' ya está disponible",
    time: "Hace 1 día",
    read: true,
    link: "https://drive.google.com",
  },
  {
    id: "6",
    type: "certificate",
    title: "Certificado disponible",
    description: "Has completado el curso 'Publicidad en Redes Sociales'",
    time: "Hace 2 días",
    read: true,
  },
  {
    id: "7",
    type: "task",
    title: "Recordatorio de entrega",
    description: "Plan de Marketing Digital - Entrega mañana",
    time: "Hace 3 días",
    read: true,
  },
  {
    id: "8",
    type: "message",
    title: "Respuesta en el foro",
    description: "Carlos Mendoza respondió a tu pregunta sobre segmentación",
    time: "Hace 4 días",
    read: true,
  },
]

const getNotificationIcon = (type: Notification["type"]) => {
  switch (type) {
    case "class":
      return <Video className="h-5 w-5 text-primary" />
    case "task":
      return <FileText className="h-5 w-5 text-warning" />
    case "message":
      return <MessageSquare className="h-5 w-5 text-accent" />
    case "grade":
      return <CheckCircle2 className="h-5 w-5 text-success" />
    case "certificate":
      return <Award className="h-5 w-5 text-primary" />
  }
}

const getIconBgColor = (type: Notification["type"]) => {
  switch (type) {
    case "class":
      return "bg-primary/10"
    case "task":
      return "bg-warning/10"
    case "message":
      return "bg-accent/10"
    case "grade":
      return "bg-success/10"
    case "certificate":
      return "bg-primary/10"
  }
}

export default function NotificationsPage() {
  const unreadNotifications = notifications.filter((n) => !n.read)
  const readNotifications = notifications.filter((n) => n.read)

  const NotificationItem = ({ notification }: { notification: Notification }) => (
    <div
      className={`flex items-start gap-4 rounded-lg border p-4 transition-colors hover:bg-secondary/50 ${
        notification.read ? "border-border" : "border-primary/20 bg-primary/5"
      }`}
    >
      <div
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${getIconBgColor(
          notification.type
        )}`}
      >
        {getNotificationIcon(notification.type)}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className={`font-medium ${notification.read ? "text-foreground" : "text-foreground"}`}>
              {notification.title}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">{notification.description}</p>
          </div>
          {!notification.read && (
            <Badge className="shrink-0 bg-primary text-primary-foreground">Nuevo</Badge>
          )}
        </div>
        <div className="mt-2 flex items-center gap-4">
          <span className="flex items-center gap-1 text-xs text-muted-foreground">
            <Clock className="h-3 w-3" />
            {notification.time}
          </span>
          {notification.link && (
            <Button variant="link" size="sm" className="h-auto p-0 text-xs" asChild>
              <a href={notification.link} target="_blank" rel="noopener noreferrer">
                Ver más
              </a>
            </Button>
          )}
        </div>
      </div>
    </div>
  )

  return (
    <DashboardLayout>
      <div className="p-6 lg:p-8">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground sm:text-3xl">
              Notificaciones
            </h1>
            <p className="mt-1 text-muted-foreground">
              Mantente al día con las actualizaciones de tus cursos
            </p>
          </div>
          <Button variant="outline">
            Marcar todas como leídas
          </Button>
        </div>

        <Tabs defaultValue="todas" className="w-full">
          <TabsList className="mb-6">
            <TabsTrigger value="todas">
              Todas ({notifications.length})
            </TabsTrigger>
            <TabsTrigger value="no_leidas">
              No leídas ({unreadNotifications.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="todas">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Bell className="h-5 w-5" />
                  Todas las notificaciones
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {notifications.map((notification) => (
                    <NotificationItem key={notification.id} notification={notification} />
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="no_leidas">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Bell className="h-5 w-5" />
                  Notificaciones no leídas
                </CardTitle>
              </CardHeader>
              <CardContent>
                {unreadNotifications.length > 0 ? (
                  <div className="space-y-4">
                    {unreadNotifications.map((notification) => (
                      <NotificationItem key={notification.id} notification={notification} />
                    ))}
                  </div>
                ) : (
                  <div className="py-12 text-center text-muted-foreground">
                    <Bell className="mx-auto mb-4 h-12 w-12 opacity-50" />
                    <p>No tienes notificaciones sin leer</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}
