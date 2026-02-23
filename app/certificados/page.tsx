"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { courses } from "@/lib/mock-data"
import {
  Award,
  Download,
  Share2,
  ExternalLink,
  Calendar,
  Clock,
  CheckCircle2,
} from "lucide-react"

interface Certificate {
  id: string
  courseName: string
  instructor: string
  completedDate: string
  duration: string
  grade: number
  credentialId: string
}

const certificates: Certificate[] = [
  {
    id: "1",
    courseName: "Publicidad en Redes Sociales",
    instructor: "Ana Martínez",
    completedDate: "2026-01-28",
    duration: "40 horas",
    grade: 92,
    credentialId: "ADM-2026-001234",
  },
]

const pendingCertificates = courses.filter((c) => c.status === "en_curso")

export default function CertificatesPage() {
  return (
    <DashboardLayout>
      <div className="p-6 lg:p-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-foreground sm:text-3xl">
            Mis Certificados
          </h1>
          <p className="mt-1 text-muted-foreground">
            Descarga y comparte tus certificados de finalización
          </p>
        </div>

        {/* Stats */}
        <div className="mb-8 grid gap-4 sm:grid-cols-3">
          <Card>
            <CardContent className="flex items-center gap-4 p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                <Award className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{certificates.length}</p>
                <p className="text-sm text-muted-foreground">Certificados obtenidos</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex items-center gap-4 p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-warning/10">
                <Clock className="h-6 w-6 text-warning" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{pendingCertificates.length}</p>
                <p className="text-sm text-muted-foreground">En progreso</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex items-center gap-4 p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-success/10">
                <CheckCircle2 className="h-6 w-6 text-success" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">40h</p>
                <p className="text-sm text-muted-foreground">Horas certificadas</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Certificates */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Award className="h-5 w-5" />
                Certificados Obtenidos
              </CardTitle>
            </CardHeader>
            <CardContent>
              {certificates.length > 0 ? (
                <div className="space-y-4">
                  {certificates.map((cert) => (
                    <div
                      key={cert.id}
                      className="rounded-xl border border-border bg-gradient-to-r from-primary/5 to-transparent p-6"
                    >
                      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                        <div className="flex items-start gap-4">
                          <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-primary/10">
                            <Award className="h-8 w-8 text-primary" />
                          </div>
                          <div>
                            <h3 className="text-lg font-semibold text-foreground">
                              {cert.courseName}
                            </h3>
                            <p className="text-sm text-muted-foreground">
                              Instructor: {cert.instructor}
                            </p>
                            <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                              <span className="flex items-center gap-1">
                                <Calendar className="h-3 w-3" />
                                {new Date(cert.completedDate).toLocaleDateString("es-MX", {
                                  day: "numeric",
                                  month: "long",
                                  year: "numeric",
                                })}
                              </span>
                              <span className="flex items-center gap-1">
                                <Clock className="h-3 w-3" />
                                {cert.duration}
                              </span>
                            </div>
                            <div className="mt-2 flex items-center gap-2">
                              <Badge className="bg-success/10 text-success hover:bg-success/10">
                                Calificación: {cert.grade}/100
                              </Badge>
                              <Badge variant="outline">
                                ID: {cert.credentialId}
                              </Badge>
                            </div>
                          </div>
                        </div>
                        <div className="flex flex-wrap gap-2 lg:flex-col">
                          <Button asChild>
                            <a href="https://drive.google.com" target="_blank" rel="noopener noreferrer">
                              <Download className="mr-2 h-4 w-4" />
                              Descargar PDF
                            </a>
                          </Button>
                          <Button variant="outline" asChild>
                            <a href="https://www.linkedin.com/sharing/share-offsite/" target="_blank" rel="noopener noreferrer">
                              <Share2 className="mr-2 h-4 w-4" />
                              Compartir
                            </a>
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="py-12 text-center text-muted-foreground">
                  <Award className="mx-auto mb-4 h-12 w-12 opacity-50" />
                  <p>Aún no tienes certificados</p>
                  <p className="mt-1 text-sm">Completa tus cursos para obtener certificados</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Pending Certificates */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Clock className="h-5 w-5" />
                Próximos Certificados
              </CardTitle>
            </CardHeader>
            <CardContent>
              {pendingCertificates.length > 0 ? (
                <div className="space-y-4">
                  {pendingCertificates.map((course) => (
                    <div
                      key={course.id}
                      className="flex items-center justify-between rounded-lg border border-border p-4"
                    >
                      <div className="flex items-center gap-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-warning/10">
                          <Award className="h-6 w-6 text-warning" />
                        </div>
                        <div>
                          <p className="font-medium text-foreground">{course.name}</p>
                          <p className="text-sm text-muted-foreground">{course.instructor}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold text-primary">{course.progress}%</p>
                        <p className="text-xs text-muted-foreground">completado</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="py-8 text-center text-muted-foreground">
                  <p>No tienes cursos en progreso</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Verification Info */}
          <Card>
            <CardContent className="p-6">
              <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-accent/10">
                  <ExternalLink className="h-7 w-7 text-accent" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-foreground">Verificación de Certificados</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Los empleadores y terceros pueden verificar la autenticidad de tus certificados
                    usando el ID de credencial único que aparece en cada certificado.
                  </p>
                </div>
                <Button variant="outline" asChild>
                  <a href="https://academiadigital.com/verificar" target="_blank" rel="noopener noreferrer">
                    Más información
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  )
}
