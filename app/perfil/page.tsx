"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { courses } from "@/lib/mock-data"
import {
  User,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Award,
  BookOpen,
  ExternalLink,
  Edit2,
} from "lucide-react"

export default function ProfilePage() {
  const completedCourses = courses.filter((c) => c.status === "finalizado")
  const inProgressCourses = courses.filter((c) => c.status === "en_curso")

  const userInfo = {
    name: "Elena Soto",
    email: "elena@ejemplo.com",
    phone: "+52 55 1234 5678",
    location: "Ciudad de México, México",
    joinDate: "Enero 2026",
    plan: "Premium",
  }

  return (
    <DashboardLayout>
      <div className="p-6 lg:p-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-foreground sm:text-3xl">
            Mi Perfil
          </h1>
          <p className="mt-1 text-muted-foreground">
            Administra tu información personal y configuración de cuenta
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Profile Card */}
          <Card className="lg:row-span-2">
            <CardContent className="pt-6">
              <div className="flex flex-col items-center text-center">
                <Avatar className="h-24 w-24">
                  <AvatarFallback className="bg-primary text-primary-foreground text-2xl">
                    ES
                  </AvatarFallback>
                </Avatar>
                <h2 className="mt-4 text-xl font-semibold text-foreground">
                  {userInfo.name}
                </h2>
                <p className="text-sm text-muted-foreground">{userInfo.email}</p>
                <Badge className="mt-3 bg-primary/10 text-primary hover:bg-primary/10">
                  {userInfo.plan}
                </Badge>

                <Separator className="my-6" />

                <div className="w-full space-y-4 text-left">
                  <div className="flex items-center gap-3">
                    <Mail className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm text-foreground">{userInfo.email}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm text-foreground">{userInfo.phone}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm text-foreground">{userInfo.location}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm text-foreground">Miembro desde {userInfo.joinDate}</span>
                  </div>
                </div>

                <Separator className="my-6" />

                <div className="grid w-full grid-cols-2 gap-4">
                  <div className="rounded-lg bg-secondary/50 p-4 text-center">
                    <p className="text-2xl font-bold text-primary">{completedCourses.length}</p>
                    <p className="text-xs text-muted-foreground">Cursos completados</p>
                  </div>
                  <div className="rounded-lg bg-secondary/50 p-4 text-center">
                    <p className="text-2xl font-bold text-primary">{inProgressCourses.length}</p>
                    <p className="text-xs text-muted-foreground">En progreso</p>
                  </div>
                </div>

                <Button className="mt-6 w-full" asChild>
                  <a href="https://myaccount.google.com" target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="mr-2 h-4 w-4" />
                    Administrar cuenta de Google
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Personal Information */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-lg">Información Personal</CardTitle>
                  <CardDescription>
                    Tu información básica de perfil
                  </CardDescription>
                </div>
                <Button variant="outline" size="sm">
                  <Edit2 className="mr-2 h-4 w-4" />
                  Editar
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid gap-6 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="firstName">Nombre</Label>
                  <Input id="firstName" defaultValue="Elena" disabled />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Apellido</Label>
                  <Input id="lastName" defaultValue="Soto" disabled />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Correo electrónico</Label>
                  <Input id="email" type="email" defaultValue={userInfo.email} disabled />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Teléfono</Label>
                  <Input id="phone" type="tel" defaultValue={userInfo.phone} disabled />
                </div>
                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor="location">Ubicación</Label>
                  <Input id="location" defaultValue={userInfo.location} disabled />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Learning Progress */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="text-lg">Mi Aprendizaje</CardTitle>
              <CardDescription>
                Resumen de tu progreso académico
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="flex items-center gap-4 rounded-lg border border-border p-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                    <BookOpen className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">{courses.length}</p>
                    <p className="text-sm text-muted-foreground">Total de cursos</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 rounded-lg border border-border p-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-success/10">
                    <Award className="h-6 w-6 text-success" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">{completedCourses.length}</p>
                    <p className="text-sm text-muted-foreground">Certificados</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 rounded-lg border border-border p-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10">
                    <User className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">85%</p>
                    <p className="text-sm text-muted-foreground">Promedio general</p>
                  </div>
                </div>
              </div>

              <Separator className="my-6" />

              <div className="space-y-4">
                <h4 className="font-medium text-foreground">Cursos recientes</h4>
                {courses.slice(0, 2).map((course) => (
                  <div
                    key={course.id}
                    className="flex items-center justify-between rounded-lg border border-border p-4"
                  >
                    <div className="flex items-center gap-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                        <BookOpen className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium text-foreground">{course.name}</p>
                        <p className="text-sm text-muted-foreground">{course.instructor}</p>
                      </div>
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
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  )
}
