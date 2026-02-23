"use client"

import { useState } from "react"
import { AdminLayout } from "@/components/admin/admin-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Separator } from "@/components/ui/separator"
import { Upload, Building2, Mail, FileText, Save, ExternalLink } from "lucide-react"
import { academySettings } from "@/lib/admin-mock-data"

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState(academySettings)

  return (
    <AdminLayout>
      <div className="p-6 lg:p-8 space-y-6">
        {/* Page Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Configuración</h1>
            <p className="text-muted-foreground mt-1">Configuración general de la academia</p>
          </div>
          <Button className="gap-2">
            <Save className="h-4 w-4" />
            Guardar Cambios
          </Button>
        </div>

        {/* Academy Info */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Building2 className="h-5 w-5 text-primary" />
              <CardTitle>Información de la Academia</CardTitle>
            </div>
            <CardDescription>Datos principales de tu academia</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="academy-name">Nombre de la Academia</Label>
              <Input 
                id="academy-name" 
                value={settings.name}
                onChange={(e) => setSettings({...settings, name: e.target.value})}
              />
            </div>

            <div className="space-y-2">
              <Label>Logo de la Academia</Label>
              <div className="flex items-center gap-4">
                <div className="h-20 w-20 rounded-xl bg-primary flex items-center justify-center text-primary-foreground font-bold text-2xl">
                  AD
                </div>
                <div className="space-y-2">
                  <Button variant="outline" className="gap-2 bg-transparent">
                    <Upload className="h-4 w-4" />
                    Subir Logo
                  </Button>
                  <p className="text-xs text-muted-foreground">
                    PNG, JPG o SVG. Máximo 2MB.
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Contact Info */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Mail className="h-5 w-5 text-primary" />
              <CardTitle>Información de Contacto</CardTitle>
            </div>
            <CardDescription>Datos de contacto para soporte</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="support-email">Correo de Soporte</Label>
              <Input 
                id="support-email" 
                type="email"
                value={settings.supportEmail}
                onChange={(e) => setSettings({...settings, supportEmail: e.target.value})}
              />
              <p className="text-xs text-muted-foreground">
                Este correo recibirá las consultas de estudiantes e instructores.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Legal Text */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-primary" />
              <CardTitle>Textos Legales</CardTitle>
            </div>
            <CardDescription>Términos y condiciones de la plataforma</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="legal-text">Texto Legal / Términos de Uso</Label>
              <Textarea 
                id="legal-text" 
                rows={6}
                value={settings.legalText}
                onChange={(e) => setSettings({...settings, legalText: e.target.value})}
              />
              <p className="text-xs text-muted-foreground">
                Este texto se mostrará en el pie de página y en la página de términos.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Google Workspace Integration */}
        <Card>
          <CardHeader>
            <CardTitle>Integración con Google Workspace</CardTitle>
            <CardDescription>Configuración de servicios de Google</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-4 border border-border rounded-lg">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-lg bg-red-100 flex items-center justify-center">
                  <svg className="h-6 w-6" viewBox="0 0 24 24">
                    <path fill="#EA4335" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
                  </svg>
                </div>
                <div>
                  <h4 className="font-medium">Google Meet</h4>
                  <p className="text-sm text-muted-foreground">Para clases en vivo</p>
                </div>
              </div>
              <Button variant="outline" size="sm" asChild>
                <a href="https://meet.google.com" target="_blank" rel="noopener noreferrer" className="gap-2">
                  <ExternalLink className="h-4 w-4" />
                  Abrir
                </a>
              </Button>
            </div>

            <div className="flex items-center justify-between p-4 border border-border rounded-lg">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-lg bg-green-100 flex items-center justify-center">
                  <svg className="h-6 w-6" viewBox="0 0 24 24">
                    <path fill="#34A853" d="M7.71 3.5L1.15 15l3.43 5.96 6.56-11.38L7.71 3.5zm13.14 0L14.29 15l3.43 5.96 6.56-11.38-3.43-6.08zM12 8.77L5.44 20.15h13.12L12 8.77z"/>
                  </svg>
                </div>
                <div>
                  <h4 className="font-medium">Google Drive</h4>
                  <p className="text-sm text-muted-foreground">Para materiales y recursos</p>
                </div>
              </div>
              <Button variant="outline" size="sm" asChild>
                <a href="https://drive.google.com" target="_blank" rel="noopener noreferrer" className="gap-2">
                  <ExternalLink className="h-4 w-4" />
                  Abrir
                </a>
              </Button>
            </div>

            <div className="flex items-center justify-between p-4 border border-border rounded-lg">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-lg bg-blue-100 flex items-center justify-center">
                  <svg className="h-6 w-6" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM9 10H7v2h2v-2zm4 0h-2v2h2v-2zm4 0h-2v2h2v-2zm-8 4H7v2h2v-2zm4 0h-2v2h2v-2zm4 0h-2v2h2v-2z"/>
                  </svg>
                </div>
                <div>
                  <h4 className="font-medium">Google Calendar</h4>
                  <p className="text-sm text-muted-foreground">Para programar clases</p>
                </div>
              </div>
              <Button variant="outline" size="sm" asChild>
                <a href="https://calendar.google.com" target="_blank" rel="noopener noreferrer" className="gap-2">
                  <ExternalLink className="h-4 w-4" />
                  Abrir
                </a>
              </Button>
            </div>

            <div className="flex items-center justify-between p-4 border border-border rounded-lg">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-lg bg-yellow-100 flex items-center justify-center">
                  <svg className="h-6 w-6" viewBox="0 0 24 24">
                    <path fill="#FBBC04" d="M20 2H4c-1.1 0-1.99.9-1.99 2L2 22l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-2 12H6v-2h12v2zm0-3H6V9h12v2zm0-3H6V6h12v2z"/>
                  </svg>
                </div>
                <div>
                  <h4 className="font-medium">Google Chat</h4>
                  <p className="text-sm text-muted-foreground">Para comunicación interna</p>
                </div>
              </div>
              <Button variant="outline" size="sm" asChild>
                <a href="https://chat.google.com" target="_blank" rel="noopener noreferrer" className="gap-2">
                  <ExternalLink className="h-4 w-4" />
                  Abrir
                </a>
              </Button>
            </div>

            <Separator />

            <div className="flex items-center justify-between p-4 border border-border rounded-lg bg-muted/50">
              <div>
                <h4 className="font-medium">Consola de Administración de Google</h4>
                <p className="text-sm text-muted-foreground">Gestiona usuarios y configuración de Workspace</p>
              </div>
              <Button variant="default" size="sm" asChild>
                <a href="https://admin.google.com" target="_blank" rel="noopener noreferrer" className="gap-2">
                  <ExternalLink className="h-4 w-4" />
                  Abrir Admin
                </a>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  )
}
