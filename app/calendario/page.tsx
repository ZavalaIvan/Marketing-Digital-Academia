"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { liveClasses, tasks } from "@/lib/mock-data"
import {
  Video,
  FileText,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  Clock,
} from "lucide-react"
import { useState } from "react"

const daysOfWeek = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"]
const months = [
  "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
  "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"
]

interface CalendarEvent {
  id: string
  title: string
  date: string
  time?: string
  type: "class" | "task"
  status?: string
  link?: string
}

export default function CalendarPage() {
  const [currentDate, setCurrentDate] = useState(new Date(2026, 1, 1)) // February 2026
  const [selectedDate, setSelectedDate] = useState<Date | null>(new Date(2026, 1, 15))

  // Combine classes and tasks into calendar events
  const events: CalendarEvent[] = [
    ...liveClasses.map((c) => ({
      id: c.id,
      title: c.title,
      date: c.date,
      time: c.time,
      type: "class" as const,
      status: c.status,
      link: c.meetLink,
    })),
    ...tasks.map((t) => ({
      id: t.id,
      title: t.title,
      date: t.dueDate,
      type: "task" as const,
      status: t.status,
    })),
  ]

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear()
    const month = date.getMonth()
    const firstDay = new Date(year, month, 1).getDay()
    const daysInMonth = new Date(year, month + 1, 0).getDate()
    return { firstDay, daysInMonth }
  }

  const { firstDay, daysInMonth } = getDaysInMonth(currentDate)

  const getEventsForDate = (day: number) => {
    const dateStr = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`
    return events.filter((e) => e.date === dateStr)
  }

  const getEventsForSelectedDate = () => {
    if (!selectedDate) return []
    const dateStr = `${selectedDate.getFullYear()}-${String(selectedDate.getMonth() + 1).padStart(2, "0")}-${String(selectedDate.getDate()).padStart(2, "0")}`
    return events.filter((e) => e.date === dateStr)
  }

  const prevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1))
  }

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1))
  }

  const formatSelectedDate = () => {
    if (!selectedDate) return ""
    return selectedDate.toLocaleDateString("es-MX", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    })
  }

  const selectedEvents = getEventsForSelectedDate()

  return (
    <DashboardLayout>
      <div className="p-6 lg:p-8">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground sm:text-3xl">
              Calendario
            </h1>
            <p className="mt-1 text-muted-foreground">
              Visualiza tus clases y entregas programadas
            </p>
          </div>
          <Button asChild>
            <a
              href="https://calendar.google.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <ExternalLink className="mr-2 h-4 w-4" />
              Abrir en Google Calendar
            </a>
          </Button>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Calendar Grid */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">
                  {months[currentDate.getMonth()]} {currentDate.getFullYear()}
                </CardTitle>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="icon" onClick={prevMonth}>
                    <ChevronLeft className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="icon" onClick={nextMonth}>
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-7 gap-1">
                {daysOfWeek.map((day) => (
                  <div
                    key={day}
                    className="p-2 text-center text-sm font-medium text-muted-foreground"
                  >
                    {day}
                  </div>
                ))}
                {Array.from({ length: firstDay }).map((_, i) => (
                  <div key={`empty-${i}`} className="p-2" />
                ))}
                {Array.from({ length: daysInMonth }).map((_, i) => {
                  const day = i + 1
                  const dayEvents = getEventsForDate(day)
                  const isSelected =
                    selectedDate?.getDate() === day &&
                    selectedDate?.getMonth() === currentDate.getMonth() &&
                    selectedDate?.getFullYear() === currentDate.getFullYear()
                  const isToday =
                    day === 4 && currentDate.getMonth() === 1 && currentDate.getFullYear() === 2026

                  return (
                    <button
                      key={day}
                      type="button"
                      onClick={() =>
                        setSelectedDate(
                          new Date(currentDate.getFullYear(), currentDate.getMonth(), day)
                        )
                      }
                      className={`relative min-h-20 rounded-lg border p-2 text-left transition-colors hover:bg-secondary/50 ${
                        isSelected
                          ? "border-primary bg-primary/5"
                          : "border-transparent"
                      } ${isToday ? "ring-2 ring-primary ring-offset-2" : ""}`}
                    >
                      <span
                        className={`text-sm ${
                          isToday ? "font-bold text-primary" : "text-foreground"
                        }`}
                      >
                        {day}
                      </span>
                      <div className="mt-1 space-y-1">
                        {dayEvents.slice(0, 2).map((event) => (
                          <div
                            key={event.id}
                            className={`h-1.5 rounded-full ${
                              event.type === "class" ? "bg-primary" : "bg-warning"
                            }`}
                          />
                        ))}
                        {dayEvents.length > 2 && (
                          <span className="text-[10px] text-muted-foreground">
                            +{dayEvents.length - 2} más
                          </span>
                        )}
                      </div>
                    </button>
                  )
                })}
              </div>

              {/* Legend */}
              <div className="mt-6 flex items-center gap-6 border-t border-border pt-4">
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-primary" />
                  <span className="text-sm text-muted-foreground">Clases en vivo</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-warning" />
                  <span className="text-sm text-muted-foreground">Entregas</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Selected Day Events */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg capitalize">
                {selectedDate ? formatSelectedDate() : "Selecciona un día"}
              </CardTitle>
            </CardHeader>
            <CardContent>
              {selectedEvents.length > 0 ? (
                <div className="space-y-4">
                  {selectedEvents.map((event) => (
                    <div
                      key={event.id}
                      className="flex items-start gap-3 rounded-lg border border-border p-4"
                    >
                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                          event.type === "class" ? "bg-primary/10" : "bg-warning/10"
                        }`}
                      >
                        {event.type === "class" ? (
                          <Video
                            className={`h-5 w-5 ${
                              event.status === "en_vivo" ? "text-destructive" : "text-primary"
                            }`}
                          />
                        ) : (
                          <FileText className="h-5 w-5 text-warning" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <p className="font-medium text-foreground">{event.title}</p>
                          {event.status === "en_vivo" && (
                            <Badge className="bg-destructive text-destructive-foreground shrink-0">
                              EN VIVO
                            </Badge>
                          )}
                        </div>
                        {event.time && (
                          <div className="mt-1 flex items-center gap-1 text-sm text-muted-foreground">
                            <Clock className="h-3 w-3" />
                            <span>{event.time} hrs</span>
                          </div>
                        )}
                        <Badge
                          variant="outline"
                          className="mt-2"
                        >
                          {event.type === "class" ? "Clase en vivo" : "Entrega de tarea"}
                        </Badge>
                        {event.link && (
                          <Button variant="outline" size="sm" className="mt-3 w-full bg-transparent" asChild>
                            <a href={event.link} target="_blank" rel="noopener noreferrer">
                              <Video className="mr-2 h-4 w-4" />
                              Unirse a la clase
                            </a>
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="py-8 text-center text-muted-foreground">
                  <p>No hay eventos programados para este día</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  )
}
