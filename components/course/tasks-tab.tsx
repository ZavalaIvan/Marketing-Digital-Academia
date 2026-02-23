"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  FileText,
  Calendar,
  Upload,
  CheckCircle2,
  Clock,
  Star,
  ArrowLeft,
  File,
} from "lucide-react"
import { tasks, type Task } from "@/lib/mock-data"

const statusConfig = {
  pendiente: {
    label: "Pendiente",
    className: "bg-warning text-warning-foreground",
    icon: Clock,
  },
  entregada: {
    label: "Entregada",
    className: "bg-primary text-primary-foreground",
    icon: Upload,
  },
  revisada: {
    label: "Revisada",
    className: "bg-success text-success-foreground",
    icon: CheckCircle2,
  },
}

function formatDate(dateStr: string): string {
  const date = new Date(dateStr)
  return date.toLocaleDateString("es-MX", {
    day: "numeric",
    month: "long",
    year: "numeric",
  })
}

interface TaskItemProps {
  task: Task
  onSelect: (task: Task) => void
}

function TaskItem({ task, onSelect }: TaskItemProps) {
  const status = statusConfig[task.status]
  const StatusIcon = status.icon

  return (
    <Card
      className="cursor-pointer overflow-hidden transition-all hover:shadow-md"
      onClick={() => onSelect(task)}
    >
      <CardContent className="p-4">
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10">
            <FileText className="h-6 w-6 text-primary" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <h3 className="font-semibold text-foreground">{task.title}</h3>
              <Badge className={status.className}>
                <StatusIcon className="mr-1 h-3 w-3" />
                {status.label}
              </Badge>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Calendar className="h-4 w-4" />
              <span>Fecha límite: {formatDate(task.dueDate)}</span>
            </div>
            {task.grade !== undefined && (
              <div className="mt-2 flex items-center gap-1 text-sm">
                <Star className="h-4 w-4 text-warning" />
                <span className="font-medium text-foreground">
                  Calificación: {task.grade}/100
                </span>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

interface TaskDetailProps {
  task: Task
  onBack: () => void
}

function TaskDetail({ task, onBack }: TaskDetailProps) {
  const [uploadDialogOpen, setUploadDialogOpen] = useState(false)
  const [selectedFile, setSelectedFile] = useState<string | null>(null)
  const status = statusConfig[task.status]
  const StatusIcon = status.icon

  return (
    <div className="space-y-6">
      <Button variant="ghost" onClick={onBack} className="gap-2">
        <ArrowLeft className="h-4 w-4" />
        Volver a tareas
      </Button>

      <Card>
        <CardContent className="p-6">
          <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
            <div>
              <h2 className="mb-2 text-xl font-semibold text-foreground">
                {task.title}
              </h2>
              <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1.5">
                  <Calendar className="h-4 w-4" />
                  <span>Fecha límite: {formatDate(task.dueDate)}</span>
                </div>
                <Badge className={status.className}>
                  <StatusIcon className="mr-1 h-3 w-3" />
                  {status.label}
                </Badge>
              </div>
            </div>
            {task.grade !== undefined && (
              <div className="rounded-lg bg-success/10 px-4 py-2 text-center">
                <p className="text-2xl font-bold text-success">{task.grade}</p>
                <p className="text-xs text-muted-foreground">de 100 puntos</p>
              </div>
            )}
          </div>

          <div className="space-y-4">
            <div>
              <h3 className="mb-2 font-medium text-foreground">Descripción</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {task.description}
              </p>
            </div>

            {task.feedback && (
              <div className="rounded-lg border border-success/20 bg-success/5 p-4">
                <h3 className="mb-2 font-medium text-foreground">
                  Retroalimentación del instructor
                </h3>
                <p className="text-sm text-muted-foreground">{task.feedback}</p>
              </div>
            )}

            {task.status === "pendiente" && (
              <div className="pt-4">
                <Button onClick={() => setUploadDialogOpen(true)} className="w-full sm:w-auto">
                  <Upload className="mr-2 h-4 w-4" />
                  Subir entrega
                </Button>
              </div>
            )}

            {task.status === "entregada" && (
              <div className="flex items-center gap-3 rounded-lg bg-secondary p-4">
                <File className="h-8 w-8 text-primary" />
                <div>
                  <p className="font-medium text-foreground">Entrega_tarea.pdf</p>
                  <p className="text-xs text-muted-foreground">
                    Enviado el {formatDate(task.dueDate)}
                  </p>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      <Dialog open={uploadDialogOpen} onOpenChange={setUploadDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Subir entrega</DialogTitle>
            <DialogDescription>
              Sube tu archivo para completar la tarea. Formatos aceptados: PDF, DOC, DOCX.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="file">Archivo</Label>
              <Input
                id="file"
                type="file"
                accept=".pdf,.doc,.docx"
                onChange={(e) => setSelectedFile(e.target.files?.[0]?.name || null)}
              />
            </div>
            {selectedFile && (
              <p className="text-sm text-muted-foreground">
                Archivo seleccionado: {selectedFile}
              </p>
            )}
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setUploadDialogOpen(false)}>
                Cancelar
              </Button>
              <Button
                disabled={!selectedFile}
                onClick={() => {
                  // En una app real, esto subiría el archivo a Google Drive
                  setUploadDialogOpen(false)
                }}
              >
                Subir a Google Drive
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}

export function TasksTab() {
  const [selectedTask, setSelectedTask] = useState<Task | null>(null)

  if (selectedTask) {
    return <TaskDetail task={selectedTask} onBack={() => setSelectedTask(null)} />
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-foreground">Tareas del curso</h2>
        <div className="text-sm text-muted-foreground">
          {tasks.filter((t) => t.status === "pendiente").length} pendientes
        </div>
      </div>
      <div className="space-y-3">
        {tasks.map((task) => (
          <TaskItem key={task.id} task={task} onSelect={setSelectedTask} />
        ))}
      </div>
    </div>
  )
}
