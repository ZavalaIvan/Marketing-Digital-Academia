"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  Search,
  FileText,
  Video,
  ImageIcon,
  FileSpreadsheet,
  Presentation,
  Download,
  ExternalLink,
  Folder,
  Clock,
} from "lucide-react"

interface Resource {
  id: string
  name: string
  type: "pdf" | "video" | "image" | "spreadsheet" | "presentation" | "folder"
  course: string
  size: string
  lastModified: string
  driveLink: string
}

const resources: Resource[] = [
  {
    id: "1",
    name: "Guía Completa de Google Ads",
    type: "pdf",
    course: "Marketing Digital Avanzado",
    size: "2.4 MB",
    lastModified: "Hace 2 días",
    driveLink: "https://drive.google.com",
  },
  {
    id: "2",
    name: "Clase 1 - Introducción a Google Ads",
    type: "video",
    course: "Marketing Digital Avanzado",
    size: "450 MB",
    lastModified: "Hace 5 días",
    driveLink: "https://drive.google.com",
  },
  {
    id: "3",
    name: "Plantilla de Análisis de Competencia",
    type: "spreadsheet",
    course: "Marketing Digital Avanzado",
    size: "156 KB",
    lastModified: "Hace 1 semana",
    driveLink: "https://drive.google.com",
  },
  {
    id: "4",
    name: "Presentación - Estrategias de Remarketing",
    type: "presentation",
    course: "Marketing Digital Avanzado",
    size: "8.2 MB",
    lastModified: "Hace 1 semana",
    driveLink: "https://drive.google.com",
  },
  {
    id: "5",
    name: "Infografías de Marketing",
    type: "folder",
    course: "Marketing Digital Avanzado",
    size: "24 archivos",
    lastModified: "Hace 2 semanas",
    driveLink: "https://drive.google.com",
  },
  {
    id: "6",
    name: "Checklist SEO On-Page",
    type: "pdf",
    course: "SEO y Posicionamiento Web",
    size: "890 KB",
    lastModified: "Hace 3 días",
    driveLink: "https://drive.google.com",
  },
  {
    id: "7",
    name: "Plantilla de Calendario de Contenido",
    type: "spreadsheet",
    course: "Publicidad en Redes Sociales",
    size: "234 KB",
    lastModified: "Hace 4 días",
    driveLink: "https://drive.google.com",
  },
  {
    id: "8",
    name: "Ejemplos de Anuncios Exitosos",
    type: "image",
    course: "Publicidad en Redes Sociales",
    size: "12 archivos",
    lastModified: "Hace 1 semana",
    driveLink: "https://drive.google.com",
  },
]

const getResourceIcon = (type: Resource["type"]) => {
  switch (type) {
    case "pdf":
      return <FileText className="h-6 w-6 text-destructive" />
    case "video":
      return <Video className="h-6 w-6 text-primary" />
    case "image":
      return <ImageIcon className="h-6 w-6 text-accent" />
    case "spreadsheet":
      return <FileSpreadsheet className="h-6 w-6 text-success" />
    case "presentation":
      return <Presentation className="h-6 w-6 text-warning" />
    case "folder":
      return <Folder className="h-6 w-6 text-primary" />
  }
}

const getIconBgColor = (type: Resource["type"]) => {
  switch (type) {
    case "pdf":
      return "bg-destructive/10"
    case "video":
      return "bg-primary/10"
    case "image":
      return "bg-accent/10"
    case "spreadsheet":
      return "bg-success/10"
    case "presentation":
      return "bg-warning/10"
    case "folder":
      return "bg-primary/10"
  }
}

const getTypeLabel = (type: Resource["type"]) => {
  switch (type) {
    case "pdf":
      return "PDF"
    case "video":
      return "Video"
    case "image":
      return "Imagen"
    case "spreadsheet":
      return "Hoja de cálculo"
    case "presentation":
      return "Presentación"
    case "folder":
      return "Carpeta"
  }
}

export default function ResourcesPage() {
  const courses = [...new Set(resources.map((r) => r.course))]

  return (
    <DashboardLayout>
      <div className="p-6 lg:p-8">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground sm:text-3xl">
              Recursos
            </h1>
            <p className="mt-1 text-muted-foreground">
              Materiales de estudio y recursos compartidos
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative w-full sm:w-72">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Buscar recursos..."
                className="pl-9"
              />
            </div>
            <Button asChild>
              <a href="https://drive.google.com" target="_blank" rel="noopener noreferrer">
                <ExternalLink className="mr-2 h-4 w-4" />
                Abrir Drive
              </a>
            </Button>
          </div>
        </div>

        <div className="space-y-8">
          {courses.map((course) => (
            <Card key={course}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">{course}</CardTitle>
                  <Badge variant="secondary">
                    {resources.filter((r) => r.course === course).length} archivos
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {resources
                    .filter((r) => r.course === course)
                    .map((resource) => (
                      <a
                        key={resource.id}
                        href={resource.driveLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-start gap-4 rounded-lg border border-border p-4 transition-colors hover:bg-secondary/50"
                      >
                        <div
                          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-lg ${getIconBgColor(
                            resource.type
                          )}`}
                        >
                          {getResourceIcon(resource.type)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-foreground truncate">
                            {resource.name}
                          </p>
                          <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                            <Badge variant="outline" className="text-xs">
                              {getTypeLabel(resource.type)}
                            </Badge>
                            <span>{resource.size}</span>
                          </div>
                          <div className="mt-2 flex items-center gap-1 text-xs text-muted-foreground">
                            <Clock className="h-3 w-3" />
                            {resource.lastModified}
                          </div>
                        </div>
                        <Button variant="ghost" size="icon" className="shrink-0">
                          <Download className="h-4 w-4" />
                        </Button>
                      </a>
                    ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  )
}
