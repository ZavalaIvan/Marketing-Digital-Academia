"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { courses, tasks } from "@/lib/mock-data"
import {
  BookOpen,
  CheckCircle2,
  Clock,
  TrendingUp,
  Award,
  Target,
  BarChart3,
  Calendar,
} from "lucide-react"

export default function ProgressPage() {
  const completedCourses = courses.filter((c) => c.status === "finalizado")
  const inProgressCourses = courses.filter((c) => c.status === "en_curso")
  const completedTasks = tasks.filter((t) => t.status === "revisada")
  const totalProgress = courses.reduce((acc, c) => acc + c.progress, 0) / courses.length

  const weeklyActivity = [
    { day: "Lun", hours: 2.5 },
    { day: "Mar", hours: 1.5 },
    { day: "Mié", hours: 3 },
    { day: "Jue", hours: 2 },
    { day: "Vie", hours: 1 },
    { day: "Sáb", hours: 0.5 },
    { day: "Dom", hours: 0 },
  ]

  const maxHours = Math.max(...weeklyActivity.map((d) => d.hours))

  return (
    <DashboardLayout>
      <div className="p-6 lg:p-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-foreground sm:text-3xl">
            Mi Progreso
          </h1>
          <p className="mt-1 text-muted-foreground">
            Visualiza tu avance y estadísticas de aprendizaje
          </p>
        </div>

        {/* Overall Stats */}
        <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardContent className="flex items-center gap-4 p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                <TrendingUp className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{Math.round(totalProgress)}%</p>
                <p className="text-sm text-muted-foreground">Progreso general</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex items-center gap-4 p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-success/10">
                <CheckCircle2 className="h-6 w-6 text-success" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{completedCourses.length}</p>
                <p className="text-sm text-muted-foreground">Cursos completados</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex items-center gap-4 p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-warning/10">
                <Target className="h-6 w-6 text-warning" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{completedTasks.length}/{tasks.length}</p>
                <p className="text-sm text-muted-foreground">Tareas completadas</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex items-center gap-4 p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10">
                <Clock className="h-6 w-6 text-accent" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">10.5h</p>
                <p className="text-sm text-muted-foreground">Esta semana</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Course Progress */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <BookOpen className="h-5 w-5" />
                Progreso por Curso
              </CardTitle>
              <CardDescription>
                Detalle del avance en cada curso
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {courses.map((course) => (
                  <div key={course.id} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-foreground">{course.name}</p>
                        <p className="text-sm text-muted-foreground">{course.instructor}</p>
                      </div>
                      <Badge
                        variant="outline"
                        className={
                          course.status === "finalizado"
                            ? "border-success/50 text-success"
                            : course.status === "en_curso"
                              ? "border-primary/50 text-primary"
                              : "border-warning/50 text-warning"
                        }
                      >
                        {course.status === "finalizado"
                          ? "Completado"
                          : course.status === "en_curso"
                            ? "En curso"
                            : "Próximo"}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-3">
                      <Progress value={course.progress} className="h-2 flex-1" />
                      <span className="text-sm font-medium text-muted-foreground w-12 text-right">
                        {course.progress}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Weekly Activity */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <BarChart3 className="h-5 w-5" />
                Actividad Semanal
              </CardTitle>
              <CardDescription>
                Horas de estudio por día
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex h-48 items-end justify-between gap-2">
                {weeklyActivity.map((day) => (
                  <div key={day.day} className="flex flex-1 flex-col items-center gap-2">
                    <div
                      className="w-full rounded-t-md bg-primary transition-all"
                      style={{
                        height: `${(day.hours / maxHours) * 100}%`,
                        minHeight: day.hours > 0 ? "8px" : "0",
                      }}
                    />
                    <span className="text-xs text-muted-foreground">{day.day}</span>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-border pt-4">
                <div>
                  <p className="text-sm font-medium text-foreground">Total esta semana</p>
                  <p className="text-xs text-muted-foreground">Objetivo: 12 horas</p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-primary">10.5h</p>
                  <p className="text-xs text-muted-foreground">87% del objetivo</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Tasks Performance */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Target className="h-5 w-5" />
                Rendimiento en Tareas
              </CardTitle>
              <CardDescription>
                Historial de calificaciones
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {tasks.map((task) => (
                  <div
                    key={task.id}
                    className="flex items-center justify-between rounded-lg border border-border p-4"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                          task.status === "revisada"
                            ? "bg-success/10"
                            : task.status === "entregada"
                              ? "bg-primary/10"
                              : "bg-warning/10"
                        }`}
                      >
                        {task.status === "revisada" ? (
                          <CheckCircle2 className="h-5 w-5 text-success" />
                        ) : task.status === "entregada" ? (
                          <Clock className="h-5 w-5 text-primary" />
                        ) : (
                          <Target className="h-5 w-5 text-warning" />
                        )}
                      </div>
                      <div>
                        <p className="font-medium text-foreground">{task.title}</p>
                        <p className="text-xs text-muted-foreground">
                          Fecha límite: {new Date(task.dueDate).toLocaleDateString("es-MX")}
                        </p>
                      </div>
                    </div>
                    {task.grade ? (
                      <div className="text-right">
                        <p className="text-xl font-bold text-success">{task.grade}</p>
                        <p className="text-xs text-muted-foreground">/100</p>
                      </div>
                    ) : (
                      <Badge
                        variant="outline"
                        className={
                          task.status === "entregada"
                            ? "border-primary/50 text-primary"
                            : "border-warning/50 text-warning"
                        }
                      >
                        {task.status === "entregada" ? "En revisión" : "Pendiente"}
                      </Badge>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Achievements */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Award className="h-5 w-5" />
                Logros
              </CardTitle>
              <CardDescription>
                Insignias y reconocimientos obtenidos
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-4">
                <div className="flex flex-col items-center gap-2 rounded-lg border border-border p-4 text-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                    <Award className="h-6 w-6 text-primary" />
                  </div>
                  <p className="text-xs font-medium text-foreground">Primer Curso</p>
                  <p className="text-[10px] text-muted-foreground">Completado</p>
                </div>
                <div className="flex flex-col items-center gap-2 rounded-lg border border-border p-4 text-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-success/10">
                    <CheckCircle2 className="h-6 w-6 text-success" />
                  </div>
                  <p className="text-xs font-medium text-foreground">5 Tareas</p>
                  <p className="text-[10px] text-muted-foreground">Entregadas</p>
                </div>
                <div className="flex flex-col items-center gap-2 rounded-lg border border-border p-4 text-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-warning/10">
                    <Calendar className="h-6 w-6 text-warning" />
                  </div>
                  <p className="text-xs font-medium text-foreground">Constante</p>
                  <p className="text-[10px] text-muted-foreground">7 días seguidos</p>
                </div>
                <div className="flex flex-col items-center gap-2 rounded-lg border border-border/50 p-4 text-center opacity-50">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted">
                    <TrendingUp className="h-6 w-6 text-muted-foreground" />
                  </div>
                  <p className="text-xs font-medium text-muted-foreground">Top 10%</p>
                  <p className="text-[10px] text-muted-foreground">Bloqueado</p>
                </div>
                <div className="flex flex-col items-center gap-2 rounded-lg border border-border/50 p-4 text-center opacity-50">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted">
                    <BookOpen className="h-6 w-6 text-muted-foreground" />
                  </div>
                  <p className="text-xs font-medium text-muted-foreground">3 Cursos</p>
                  <p className="text-[10px] text-muted-foreground">Bloqueado</p>
                </div>
                <div className="flex flex-col items-center gap-2 rounded-lg border border-border/50 p-4 text-center opacity-50">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted">
                    <Target className="h-6 w-6 text-muted-foreground" />
                  </div>
                  <p className="text-xs font-medium text-muted-foreground">Perfecto</p>
                  <p className="text-[10px] text-muted-foreground">Bloqueado</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  )
}
