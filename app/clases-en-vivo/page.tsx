"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { liveClasses } from "@/lib/mock-data"
import {
  Video,
  Calendar,
  Clock,
  ExternalLink,
  Play,
  Users,
  ArrowRight,
} from "lucide-react"

export default function LiveClassesPage() {
  const liveNow = liveClasses.filter((c) => c.status === "en_vivo")
  const upcoming = liveClasses.filter((c) => c.status === "proxima")
  const past = liveClasses.filter((c) => c.status === "finalizada")

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString("es-MX", {
      weekday: "long",
      day: "numeric",
      month: "long",
    })
  }

  return (
    <DashboardLayout>
      <div className="p-6 lg:p-8">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground sm:text-3xl">
              Clases en Vivo
            </h1>
            <p className="mt-1 text-muted-foreground">
              Accede a tus clases en vivo y grabaciones
            </p>
          </div>
          <Button asChild>
            <a href="https://meet.google.com" target="_blank" rel="noopener noreferrer">
              <ExternalLink className="mr-2 h-4 w-4" />
              Abrir Google Meet
            </a>
          </Button>
        </div>

        {/* Live Now */}
        {liveNow.length > 0 && (
          <div className="mb-8">
            <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-foreground">
              <span className="relative flex h-3 w-3">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-destructive opacity-75" />
                <span className="relative inline-flex h-3 w-3 rounded-full bg-destructive" />
              </span>
              En vivo ahora
            </h2>
            <div className="grid gap-4">
              {liveNow.map((liveClass) => (
                <Card key={liveClass.id} className="border-destructive/20 bg-destructive/5">
                  <CardContent className="p-6">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex items-start gap-4">
                        <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-destructive/10">
                          <Video className="h-7 w-7 text-destructive" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="font-semibold text-foreground">
                              {liveClass.title}
                            </h3>
                            <Badge className="bg-destructive text-destructive-foreground animate-pulse">
                              EN VIVO
                            </Badge>
                          </div>
                          <p className="mt-1 text-sm text-muted-foreground">
                            Marketing Digital Avanzado
                          </p>
                          <div className="mt-2 flex items-center gap-4 text-sm text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <Users className="h-4 w-4" />
                              24 participantes
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="h-4 w-4" />
                              Iniciada hace 15 min
                            </span>
                          </div>
                        </div>
                      </div>
                      <Button size="lg" className="shrink-0" asChild>
                        <a href={liveClass.meetLink} target="_blank" rel="noopener noreferrer">
                          <Play className="mr-2 h-5 w-5" />
                          Unirse ahora
                        </a>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Upcoming Classes */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Calendar className="h-5 w-5" />
                Próximas Clases
              </CardTitle>
            </CardHeader>
            <CardContent>
              {upcoming.length > 0 ? (
                <div className="space-y-4">
                  {upcoming.map((liveClass) => (
                    <div
                      key={liveClass.id}
                      className="flex items-start justify-between gap-4 rounded-lg border border-border p-4"
                    >
                      <div className="flex items-start gap-3">
                        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                          <Video className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                          <p className="font-medium text-foreground">{liveClass.title}</p>
                          <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <Calendar className="h-3 w-3" />
                              {formatDate(liveClass.date)}
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              {liveClass.time} hrs
                            </span>
                          </div>
                        </div>
                      </div>
                      <Button variant="outline" size="sm" asChild>
                        <a href="https://calendar.google.com" target="_blank" rel="noopener noreferrer">
                          Agendar
                        </a>
                      </Button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="py-8 text-center text-muted-foreground">
                  <Calendar className="mx-auto mb-4 h-12 w-12 opacity-50" />
                  <p>No hay clases programadas próximamente</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Past Classes (Recordings) */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Video className="h-5 w-5" />
                  Grabaciones
                </CardTitle>
                <Button variant="ghost" size="sm" asChild>
                  <a href="https://drive.google.com" target="_blank" rel="noopener noreferrer">
                    Ver todas
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </a>
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              {past.length > 0 ? (
                <div className="space-y-4">
                  {past.map((liveClass) => (
                    <a
                      key={liveClass.id}
                      href="https://drive.google.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-start gap-3 rounded-lg border border-border p-4 transition-colors hover:bg-secondary/50"
                    >
                      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-muted">
                        <Video className="h-6 w-6 text-muted-foreground" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-foreground">{liveClass.title}</p>
                        <div className="mt-1 flex items-center gap-2 text-xs text-muted-foreground">
                          <Calendar className="h-3 w-3" />
                          {formatDate(liveClass.date)}
                        </div>
                        <Badge variant="outline" className="mt-2">
                          Grabación disponible
                        </Badge>
                      </div>
                      <Play className="h-5 w-5 text-muted-foreground" />
                    </a>
                  ))}
                </div>
              ) : (
                <div className="py-8 text-center text-muted-foreground">
                  <Video className="mx-auto mb-4 h-12 w-12 opacity-50" />
                  <p>No hay grabaciones disponibles</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Google Meet Info */}
        <Card className="mt-6">
          <CardContent className="p-6">
            <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10">
                <svg className="h-7 w-7 text-primary" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                </svg>
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-foreground">Clases con Google Meet</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Todas las clases en vivo se realizan a través de Google Meet. Asegúrate de tener tu 
                  cuenta de Google conectada y el micrófono/cámara listos antes de unirte.
                </p>
              </div>
              <Button variant="outline" asChild>
                <a href="https://support.google.com/meet" target="_blank" rel="noopener noreferrer">
                  Guía de Google Meet
                </a>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
