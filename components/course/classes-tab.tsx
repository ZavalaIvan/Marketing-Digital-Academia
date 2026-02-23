"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Video, Calendar, Clock, ExternalLink } from "lucide-react"
import { liveClasses, type LiveClass } from "@/lib/mock-data"

const statusConfig = {
  proxima: {
    label: "Próxima",
    className: "bg-secondary text-secondary-foreground",
  },
  en_vivo: {
    label: "En vivo",
    className: "bg-destructive text-destructive-foreground animate-pulse",
  },
  finalizada: {
    label: "Finalizada",
    className: "bg-muted text-muted-foreground",
  },
}

function formatDate(dateStr: string): string {
  const date = new Date(dateStr)
  return date.toLocaleDateString("es-MX", {
    weekday: "long",
    day: "numeric",
    month: "long",
  })
}

interface ClassItemProps {
  classItem: LiveClass
}

function ClassItem({ classItem }: ClassItemProps) {
  const status = statusConfig[classItem.status]
  const isJoinable = classItem.status === "en_vivo"

  return (
    <Card className="overflow-hidden transition-all hover:shadow-md">
      <CardContent className="p-4">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10">
              <Video className="h-6 w-6 text-primary" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="mb-2 flex flex-wrap items-center gap-2">
                <h3 className="font-semibold text-foreground">{classItem.title}</h3>
                <Badge className={status.className}>{status.label}</Badge>
              </div>
              <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1.5">
                  <Calendar className="h-4 w-4" />
                  <span className="capitalize">{formatDate(classItem.date)}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Clock className="h-4 w-4" />
                  <span>{classItem.time} hrs</span>
                </div>
              </div>
            </div>
          </div>
          <Button
            asChild={isJoinable}
            disabled={!isJoinable}
            className={isJoinable ? "shrink-0" : "shrink-0 opacity-50"}
          >
            {isJoinable ? (
              <a
                href={classItem.meetLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                Unirme a la clase
                <ExternalLink className="ml-2 h-4 w-4" />
              </a>
            ) : (
              <>
                {classItem.status === "finalizada" ? "Clase finalizada" : "Unirme a la clase"}
              </>
            )}
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

export function ClassesTab() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-foreground">Clases en vivo</h2>
        <Button variant="outline" asChild>
          <a
            href="https://calendar.google.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Calendar className="mr-2 h-4 w-4" />
            Ver calendario
          </a>
        </Button>
      </div>
      <div className="space-y-3">
        {liveClasses.map((classItem) => (
          <ClassItem key={classItem.id} classItem={classItem} />
        ))}
      </div>
    </div>
  )
}
