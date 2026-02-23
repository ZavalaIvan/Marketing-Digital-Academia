"use client"

import { use, useState } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import {
  ArrowLeft,
  User,
  Video,
  MessageSquare,
  FileText,
  ClipboardCheck,
  Calendar,
  Clock,
  BookOpen,
  ExternalLink,
} from "lucide-react"
import Link from "next/link"
import { courses, liveClasses, tasks } from "@/lib/mock-data"
import { ClassesTab } from "@/components/course/classes-tab"
import { ChatTab } from "@/components/course/chat-tab"
import { TasksTab } from "@/components/course/tasks-tab"
import { ExamTab } from "@/components/course/exam-tab"

const statusConfig = {
  proxima: {
    label: "Próxima clase",
    className: "bg-warning text-warning-foreground",
  },
  en_curso: {
    label: "En curso",
    className: "bg-primary text-primary-foreground",
  },
  finalizado: {
    label: "Finalizado",
    className: "bg-success text-success-foreground",
  },
}

export default function CoursePage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = use(params)
  const [activeTab, setActiveTab] = useState("clases")

  const course = courses.find((c) => c.id === id) || courses[0]
  const status = statusConfig[course.status]

  const upcomingClass = liveClasses.find((c) => c.status === "en_vivo" || c.status === "proxima")
  const pendingTasks = tasks.filter((t) => t.status === "pendiente")

  return (
    <DashboardLayout>
      <div className="p-6 lg:p-8">
        {/* Back Button */}
        <Button variant="ghost" asChild className="mb-6 gap-2">
          <Link href="/cursos">
            <ArrowLeft className="h-4 w-4" />
            Volver a mis cursos
          </Link>
        </Button>

        {/* Course Header */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
              <div className="flex-1">
                <div className="mb-3 flex flex-wrap items-center gap-3">
                  <h1 className="text-2xl font-bold text-foreground">{course.name}</h1>
                  <Badge className={status.className}>{status.label}</Badge>
                </div>
                <p className="mb-4 text-muted-foreground">{course.description}</p>
                <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <User className="h-4 w-4" />
                    <span>{course.instructor}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <BookOpen className="h-4 w-4" />
                    <span>8 módulos</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    <span>40 horas</span>
                  </div>
                </div>
              </div>

              {course.status === "en_curso" && (
                <div className="flex flex-col items-end gap-2">
                  <div className="text-right">
                    <p className="text-3xl font-bold text-primary">{course.progress}%</p>
                    <p className="text-sm text-muted-foreground">completado</p>
                  </div>
                  <Progress value={course.progress} className="h-2 w-48" />
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Quick Stats */}
        <div className="mb-8 grid gap-4 sm:grid-cols-3">
          {upcomingClass && (
            <Card className="border-primary/20 bg-primary/5">
              <CardContent className="flex items-center gap-4 p-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                  <Video className="h-6 w-6 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">
                    {upcomingClass.status === "en_vivo" ? "Clase en vivo" : "Próxima clase"}
                  </p>
                  <p className="text-xs text-muted-foreground truncate">{upcomingClass.title}</p>
                </div>
                <Button size="sm" asChild>
                  <a href={upcomingClass.meetLink} target="_blank" rel="noopener noreferrer">
                    Unirse
                  </a>
                </Button>
              </CardContent>
            </Card>
          )}

          <Card>
            <CardContent className="flex items-center gap-4 p-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-warning/10">
                <FileText className="h-6 w-6 text-warning" />
              </div>
              <div>
                <p className="text-xl font-bold text-foreground">{pendingTasks.length}</p>
                <p className="text-xs text-muted-foreground">Tareas pendientes</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex items-center gap-4 p-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10">
                <ExternalLink className="h-6 w-6 text-accent" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-foreground">Recursos</p>
                <p className="text-xs text-muted-foreground">Materiales del curso</p>
              </div>
              <Button variant="outline" size="sm" asChild>
                <a href="https://drive.google.com" target="_blank" rel="noopener noreferrer">
                  Drive
                </a>
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Course Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 lg:w-auto lg:inline-grid">
            <TabsTrigger value="clases" className="gap-2">
              <Video className="h-4 w-4" />
              <span className="hidden sm:inline">Clases</span>
            </TabsTrigger>
            <TabsTrigger value="chat" className="gap-2">
              <MessageSquare className="h-4 w-4" />
              <span className="hidden sm:inline">Chat</span>
            </TabsTrigger>
            <TabsTrigger value="tareas" className="gap-2">
              <FileText className="h-4 w-4" />
              <span className="hidden sm:inline">Tareas</span>
            </TabsTrigger>
            <TabsTrigger value="examen" className="gap-2">
              <ClipboardCheck className="h-4 w-4" />
              <span className="hidden sm:inline">Examen</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="clases">
            <ClassesTab />
          </TabsContent>

          <TabsContent value="chat">
            <ChatTab />
          </TabsContent>

          <TabsContent value="tareas">
            <TasksTab />
          </TabsContent>

          <TabsContent value="examen">
            <ExamTab />
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}
