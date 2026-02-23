"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { CourseCard } from "@/components/course-card"
import { courses, liveClasses, tasks } from "@/lib/mock-data"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  BookOpen,
  Clock,
  CheckCircle2,
  AlertCircle,
  Video,
  Calendar,
  FileText,
  TrendingUp,
  Play,
  ArrowRight,
} from "lucide-react"
import Link from "next/link"

export default function DashboardPage() {
  const upcomingClass = liveClasses.find((c) => c.status === "en_vivo" || c.status === "proxima")
  const pendingTasks = tasks.filter((t) => t.status === "pendiente")
  const inProgressCourses = courses.filter((c) => c.status === "en_curso")

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr)
    return date.toLocaleDateString("es-MX", {
      weekday: "long",
      day: "numeric",
      month: "long",
    })
  }

  return (
    <DashboardLayout>
      <div className="p-6 lg:p-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-foreground sm:text-3xl">
            Bienvenida, Elena
          </h1>
          <p className="mt-1 text-muted-foreground">
            Continúa tu aprendizaje donde lo dejaste
          </p>
        </div>

        {/* Stats Overview */}
        <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardContent className="flex items-center gap-4 p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                <BookOpen className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {inProgressCourses.length}
                </p>
                <p className="text-sm text-muted-foreground">Cursos activos</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex items-center gap-4 p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-success/10">
                <CheckCircle2 className="h-6 w-6 text-success" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {courses.filter((c) => c.status === "finalizado").length}
                </p>
                <p className="text-sm text-muted-foreground">Completados</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex items-center gap-4 p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-warning/10">
                <AlertCircle className="h-6 w-6 text-warning" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {pendingTasks.length}
                </p>
                <p className="text-sm text-muted-foreground">Tareas pendientes</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex items-center gap-4 p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10">
                <TrendingUp className="h-6 w-6 text-accent" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">85%</p>
                <p className="text-sm text-muted-foreground">Promedio general</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Main Content */}
          <div className="space-y-6 lg:col-span-2">
            {/* Next Class Alert */}
            {upcomingClass && (
              <Card className="border-primary/20 bg-primary/5">
                <CardContent className="p-6">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary">
                        <Video className="h-6 w-6 text-primary-foreground" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold text-foreground">
                            {upcomingClass.title}
                          </h3>
                          {upcomingClass.status === "en_vivo" && (
                            <Badge className="bg-destructive text-destructive-foreground animate-pulse">
                              EN VIVO
                            </Badge>
                          )}
                        </div>
                        <p className="mt-1 text-sm text-muted-foreground">
                          {formatDate(upcomingClass.date)} a las {upcomingClass.time} hrs
                        </p>
                      </div>
                    </div>
                    <Button asChild className="shrink-0">
                      <a
                        href={upcomingClass.meetLink}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Play className="mr-2 h-4 w-4" />
                        {upcomingClass.status === "en_vivo" ? "Unirse ahora" : "Ver detalles"}
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* My Courses */}
            <div>
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-lg font-semibold text-foreground">Mis Cursos</h2>
                <Button variant="ghost" size="sm" asChild>
                  <Link href="/cursos">
                    Ver todos
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {courses.slice(0, 2).map((course) => (
                  <CourseCard key={course.id} course={course} />
                ))}
              </div>
            </div>

            {/* Continue Learning */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Continúa donde lo dejaste</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {inProgressCourses.map((course) => (
                    <Link
                      key={course.id}
                      href={`/curso/${course.id}`}
                      className="flex items-center gap-4 rounded-lg border border-border p-4 transition-colors hover:bg-secondary/50"
                    >
                      <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10">
                        <BookOpen className="h-7 w-7 text-primary" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-foreground truncate">
                          {course.name}
                        </h4>
                        <p className="mt-1 text-sm text-muted-foreground">
                          {course.instructor}
                        </p>
                        <div className="mt-2 flex items-center gap-3">
                          <Progress value={course.progress} className="h-2 flex-1" />
                          <span className="text-xs font-medium text-muted-foreground">
                            {course.progress}%
                          </span>
                        </div>
                      </div>
                      <ArrowRight className="h-5 w-5 text-muted-foreground" />
                    </Link>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar Content */}
          <div className="space-y-6">
            {/* Upcoming Schedule */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">Próximas Clases</CardTitle>
                  <Button variant="ghost" size="icon" asChild>
                    <a
                      href="https://calendar.google.com"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Calendar className="h-4 w-4" />
                    </a>
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {liveClasses.slice(0, 3).map((liveClass) => (
                    <div
                      key={liveClass.id}
                      className="flex items-start gap-3 rounded-lg p-3 transition-colors hover:bg-secondary/50"
                    >
                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                          liveClass.status === "en_vivo"
                            ? "bg-destructive/10"
                            : liveClass.status === "finalizada"
                              ? "bg-muted"
                              : "bg-primary/10"
                        }`}
                      >
                        <Video
                          className={`h-5 w-5 ${
                            liveClass.status === "en_vivo"
                              ? "text-destructive"
                              : liveClass.status === "finalizada"
                                ? "text-muted-foreground"
                                : "text-primary"
                          }`}
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-foreground truncate">
                          {liveClass.title}
                        </p>
                        <div className="mt-1 flex items-center gap-2 text-xs text-muted-foreground">
                          <Clock className="h-3 w-3" />
                          <span>
                            {new Date(liveClass.date).toLocaleDateString("es-MX", {
                              day: "numeric",
                              month: "short",
                            })}{" "}
                            - {liveClass.time}
                          </span>
                        </div>
                      </div>
                      {liveClass.status === "en_vivo" && (
                        <Badge className="bg-destructive text-destructive-foreground text-xs">
                          VIVO
                        </Badge>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Pending Tasks */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">Tareas Pendientes</CardTitle>
                  <Badge variant="secondary">{pendingTasks.length}</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {tasks.slice(0, 3).map((task) => (
                    <Link
                      key={task.id}
                      href="/curso/1?tab=tareas"
                      className="flex items-start gap-3 rounded-lg p-3 transition-colors hover:bg-secondary/50"
                    >
                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                          task.status === "revisada"
                            ? "bg-success/10"
                            : task.status === "entregada"
                              ? "bg-primary/10"
                              : "bg-warning/10"
                        }`}
                      >
                        <FileText
                          className={`h-5 w-5 ${
                            task.status === "revisada"
                              ? "text-success"
                              : task.status === "entregada"
                                ? "text-primary"
                                : "text-warning"
                          }`}
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-foreground truncate">
                          {task.title}
                        </p>
                        <div className="mt-1 flex items-center gap-2">
                          <Badge
                            variant="outline"
                            className={`text-xs ${
                              task.status === "revisada"
                                ? "border-success/50 text-success"
                                : task.status === "entregada"
                                  ? "border-primary/50 text-primary"
                                  : "border-warning/50 text-warning"
                            }`}
                          >
                            {task.status === "revisada"
                              ? "Revisada"
                              : task.status === "entregada"
                                ? "Entregada"
                                : "Pendiente"}
                          </Badge>
                          {task.grade && (
                            <span className="text-xs font-medium text-success">
                              {task.grade}/100
                            </span>
                          )}
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Access */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Accesos Rápidos</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-3">
                  <a
                    href="https://meet.google.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center gap-2 rounded-lg border border-border p-4 text-center transition-colors hover:bg-secondary/50"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                      <Video className="h-5 w-5 text-primary" />
                    </div>
                    <span className="text-xs font-medium text-foreground">Google Meet</span>
                  </a>
                  <a
                    href="https://drive.google.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center gap-2 rounded-lg border border-border p-4 text-center transition-colors hover:bg-secondary/50"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
                      <FileText className="h-5 w-5 text-accent" />
                    </div>
                    <span className="text-xs font-medium text-foreground">Google Drive</span>
                  </a>
                  <a
                    href="https://calendar.google.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center gap-2 rounded-lg border border-border p-4 text-center transition-colors hover:bg-secondary/50"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-warning/10">
                      <Calendar className="h-5 w-5 text-warning" />
                    </div>
                    <span className="text-xs font-medium text-foreground">Calendario</span>
                  </a>
                  <a
                    href="https://chat.google.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center gap-2 rounded-lg border border-border p-4 text-center transition-colors hover:bg-secondary/50"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-success/10">
                      <svg
                        className="h-5 w-5 text-success"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                      >
                        <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H6l-2 2V4h16v12z" />
                      </svg>
                    </div>
                    <span className="text-xs font-medium text-foreground">Google Chat</span>
                  </a>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
