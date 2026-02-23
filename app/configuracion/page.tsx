"use client"

import { Badge } from "@/components/ui/badge"

import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Separator } from "@/components/ui/separator"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Bell,
  Globe,
  Shield,
  Palette,
  Mail,
  Smartphone,
  ExternalLink,
} from "lucide-react"

export default function SettingsPage() {
  return (
    <DashboardLayout>
      <div className="p-6 lg:p-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-foreground sm:text-3xl">
            Configuración
          </h1>
          <p className="mt-1 text-muted-foreground">
            Personaliza tu experiencia en la plataforma
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Main Settings */}
          <div className="space-y-6 lg:col-span-2">
            {/* Notifications */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Bell className="h-5 w-5" />
                  Notificaciones
                </CardTitle>
                <CardDescription>
                  Configura cómo y cuándo recibir notificaciones
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Notificaciones por correo</Label>
                    <p className="text-sm text-muted-foreground">
                      Recibe actualizaciones importantes en tu correo
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Recordatorios de clases</Label>
                    <p className="text-sm text-muted-foreground">
                      Notificaciones 15 minutos antes de cada clase
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Recordatorios de tareas</Label>
                    <p className="text-sm text-muted-foreground">
                      Alertas de fechas límite próximas
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Mensajes de instructores</Label>
                    <p className="text-sm text-muted-foreground">
                      Notificaciones de nuevos mensajes
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Resumen semanal</Label>
                    <p className="text-sm text-muted-foreground">
                      Recibe un resumen de tu progreso cada semana
                    </p>
                  </div>
                  <Switch />
                </div>
              </CardContent>
            </Card>

            {/* Preferences */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Palette className="h-5 w-5" />
                  Preferencias
                </CardTitle>
                <CardDescription>
                  Personaliza la apariencia y el idioma
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label>Idioma</Label>
                    <Select defaultValue="es-mx">
                      <SelectTrigger>
                        <SelectValue placeholder="Selecciona idioma" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="es-mx">Español (México)</SelectItem>
                        <SelectItem value="es-es">Español (España)</SelectItem>
                        <SelectItem value="en">English</SelectItem>
                        <SelectItem value="pt-br">Português (Brasil)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Zona horaria</Label>
                    <Select defaultValue="america-mexico">
                      <SelectTrigger>
                        <SelectValue placeholder="Selecciona zona horaria" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="america-mexico">Ciudad de México (GMT-6)</SelectItem>
                        <SelectItem value="america-bogota">Bogotá (GMT-5)</SelectItem>
                        <SelectItem value="america-buenos-aires">Buenos Aires (GMT-3)</SelectItem>
                        <SelectItem value="america-lima">Lima (GMT-5)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Modo oscuro</Label>
                    <p className="text-sm text-muted-foreground">
                      Cambia entre tema claro y oscuro
                    </p>
                  </div>
                  <Switch />
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Reproducción automática</Label>
                    <p className="text-sm text-muted-foreground">
                      Reproducir videos automáticamente
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
              </CardContent>
            </Card>

            {/* Privacy */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Shield className="h-5 w-5" />
                  Privacidad y Seguridad
                </CardTitle>
                <CardDescription>
                  Controla tu información y acceso a la cuenta
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Mostrar progreso a compañeros</Label>
                    <p className="text-sm text-muted-foreground">
                      Permite que otros vean tu avance en los cursos
                    </p>
                  </div>
                  <Switch />
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Mostrar perfil público</Label>
                    <p className="text-sm text-muted-foreground">
                      Tu perfil es visible para otros estudiantes
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <Separator />
                <div className="space-y-2">
                  <Label>Administrar cuenta de Google</Label>
                  <p className="text-sm text-muted-foreground">
                    Cambia tu contraseña y configuración de seguridad
                  </p>
                  <Button variant="outline" className="mt-2 bg-transparent" asChild>
                    <a href="https://myaccount.google.com/security" target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="mr-2 h-4 w-4" />
                      Ir a configuración de Google
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Connected Accounts */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Globe className="h-5 w-5" />
                  Cuentas Conectadas
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between rounded-lg border border-border p-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                      <svg className="h-5 w-5" viewBox="0 0 24 24">
                        <path
                          fill="#4285F4"
                          d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                        />
                        <path
                          fill="#34A853"
                          d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                        />
                        <path
                          fill="#FBBC05"
                          d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                        />
                        <path
                          fill="#EA4335"
                          d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                        />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">Google</p>
                      <p className="text-xs text-muted-foreground">Conectado</p>
                    </div>
                  </div>
                  <Badge className="bg-success/10 text-success hover:bg-success/10">
                    Activo
                  </Badge>
                </div>
              </CardContent>
            </Card>

            {/* Contact Preferences */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Mail className="h-5 w-5" />
                  Contacto
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Correo de contacto</Label>
                  <Input
                    id="email"
                    type="email"
                    defaultValue="elena@ejemplo.com"
                    disabled
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Teléfono</Label>
                  <Input
                    id="phone"
                    type="tel"
                    defaultValue="+52 55 1234 5678"
                    disabled
                  />
                </div>
                <Button variant="outline" className="w-full bg-transparent" asChild>
                  <a href="https://myaccount.google.com/personal-info" target="_blank" rel="noopener noreferrer">
                    Actualizar información
                  </a>
                </Button>
              </CardContent>
            </Card>

            {/* Mobile App */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Smartphone className="h-5 w-5" />
                  Aplicación Móvil
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Accede a tus cursos desde cualquier lugar con Google Classroom
                </p>
                <div className="mt-4 flex flex-col gap-2">
                  <Button variant="outline" className="w-full bg-transparent" asChild>
                    <a href="https://apps.apple.com/app/google-classroom" target="_blank" rel="noopener noreferrer">
                      App Store
                    </a>
                  </Button>
                  <Button variant="outline" className="w-full bg-transparent" asChild>
                    <a href="https://play.google.com/store/apps/details?id=com.google.android.apps.classroom" target="_blank" rel="noopener noreferrer">
                      Google Play
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
