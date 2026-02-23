"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import {
  Search,
  HelpCircle,
  BookOpen,
  Video,
  FileText,
  MessageSquare,
  Mail,
  ExternalLink,
  Phone,
} from "lucide-react"

const faqItems = [
  {
    question: "¿Cómo accedo a una clase en vivo?",
    answer: "Para unirte a una clase en vivo, ve a la sección 'Clases en Vivo' o al detalle de tu curso. Cuando la clase esté activa, verás un botón 'Unirse ahora' que te llevará directamente a Google Meet. Asegúrate de tener tu micrófono y cámara listos."
  },
  {
    question: "¿Dónde encuentro los materiales del curso?",
    answer: "Los materiales de cada curso están disponibles en la sección 'Recursos' o en el detalle de cada curso. También puedes acceder directamente a Google Drive donde se almacenan todos los archivos compartidos por los instructores."
  },
  {
    question: "¿Cómo entrego una tarea?",
    answer: "Ve al detalle del curso, selecciona la pestaña 'Tareas' y haz clic en la tarea que deseas entregar. Podrás subir archivos directamente o vincular documentos desde Google Drive. Recuerda verificar la fecha límite antes de entregar."
  },
  {
    question: "¿Puedo ver las grabaciones de clases pasadas?",
    answer: "Sí, todas las clases grabadas están disponibles en la sección 'Clases en Vivo' bajo 'Grabaciones'. También puedes encontrarlas en la carpeta compartida de Google Drive del curso."
  },
  {
    question: "¿Cómo obtengo mi certificado?",
    answer: "Una vez que completes todos los módulos del curso y apruebes el examen final, tu certificado estará disponible automáticamente en la sección 'Certificados'. Podrás descargarlo en PDF o compartirlo directamente en LinkedIn."
  },
  {
    question: "¿Qué hago si tengo problemas técnicos durante una clase?",
    answer: "Si tienes problemas con Google Meet, intenta refrescar la página o volver a unirte. Verifica tu conexión a internet y asegúrate de que tu navegador tenga permisos para acceder a cámara y micrófono. Si el problema persiste, contacta al soporte técnico."
  },
  {
    question: "¿Puedo cambiar mi horario de clases?",
    answer: "Las clases en vivo tienen horarios fijos establecidos por los instructores. Sin embargo, todas las clases son grabadas, por lo que puedes ver las grabaciones en cualquier momento si no puedes asistir en vivo."
  },
  {
    question: "¿Cómo me comunico con mi instructor?",
    answer: "Puedes comunicarte con tu instructor a través de la sección 'Mensajes' o el chat del curso. También puedes enviar correos electrónicos directamente desde Google Chat o durante las clases en vivo."
  },
]

const supportTopics = [
  {
    icon: BookOpen,
    title: "Cursos y Contenido",
    description: "Preguntas sobre materiales, módulos y progreso",
  },
  {
    icon: Video,
    title: "Clases en Vivo",
    description: "Problemas con Google Meet o grabaciones",
  },
  {
    icon: FileText,
    title: "Tareas y Exámenes",
    description: "Dudas sobre entregas y calificaciones",
  },
  {
    icon: MessageSquare,
    title: "Comunicación",
    description: "Problemas con mensajes o chat",
  },
]

export default function HelpPage() {
  return (
    <DashboardLayout>
      <div className="p-6 lg:p-8">
        <div className="mb-8 text-center">
          <h1 className="text-2xl font-bold text-foreground sm:text-3xl">
            Centro de Ayuda
          </h1>
          <p className="mt-2 text-muted-foreground">
            Encuentra respuestas a tus preguntas o contacta a nuestro equipo de soporte
          </p>
          <div className="mx-auto mt-6 max-w-md">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Buscar en el centro de ayuda..."
                className="h-12 pl-12 text-base"
              />
            </div>
          </div>
        </div>

        {/* Quick Topics */}
        <div className="mb-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {supportTopics.map((topic) => (
            <Card key={topic.title} className="cursor-pointer transition-colors hover:bg-secondary/50">
              <CardContent className="flex flex-col items-center p-6 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                  <topic.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mt-4 font-medium text-foreground">{topic.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{topic.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* FAQ */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <HelpCircle className="h-5 w-5" />
                Preguntas Frecuentes
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Accordion type="single" collapsible className="w-full">
                {faqItems.map((item, index) => (
                  <AccordionItem key={index} value={`item-${index}`}>
                    <AccordionTrigger className="text-left">
                      {item.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">
                      {item.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>

          {/* Contact Support */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Mail className="h-5 w-5" />
                  Contactar Soporte
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  ¿No encontraste lo que buscabas? Nuestro equipo está listo para ayudarte.
                </p>
                <div className="space-y-3">
                  <Button className="w-full" asChild>
                    <a href="mailto:soporte@academiadigital.com">
                      <Mail className="mr-2 h-4 w-4" />
                      Enviar correo
                    </a>
                  </Button>
                  <Button variant="outline" className="w-full bg-transparent" asChild>
                    <a href="https://chat.google.com" target="_blank" rel="noopener noreferrer">
                      <MessageSquare className="mr-2 h-4 w-4" />
                      Chat en vivo
                    </a>
                  </Button>
                </div>
                <div className="rounded-lg border border-border p-4">
                  <p className="text-sm font-medium text-foreground">Horario de atención</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Lunes a Viernes: 9:00 AM - 6:00 PM (GMT-6)
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Google Support Links */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Recursos de Google</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <a
                  href="https://support.google.com/meet"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-lg border border-border p-3 transition-colors hover:bg-secondary/50"
                >
                  <span className="text-sm font-medium text-foreground">Ayuda de Google Meet</span>
                  <ExternalLink className="h-4 w-4 text-muted-foreground" />
                </a>
                <a
                  href="https://support.google.com/drive"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-lg border border-border p-3 transition-colors hover:bg-secondary/50"
                >
                  <span className="text-sm font-medium text-foreground">Ayuda de Google Drive</span>
                  <ExternalLink className="h-4 w-4 text-muted-foreground" />
                </a>
                <a
                  href="https://support.google.com/calendar"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-lg border border-border p-3 transition-colors hover:bg-secondary/50"
                >
                  <span className="text-sm font-medium text-foreground">Ayuda de Google Calendar</span>
                  <ExternalLink className="h-4 w-4 text-muted-foreground" />
                </a>
                <a
                  href="https://support.google.com/chat"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-lg border border-border p-3 transition-colors hover:bg-secondary/50"
                >
                  <span className="text-sm font-medium text-foreground">Ayuda de Google Chat</span>
                  <ExternalLink className="h-4 w-4 text-muted-foreground" />
                </a>
              </CardContent>
            </Card>

            {/* Emergency Contact */}
            <Card className="border-primary/20 bg-primary/5">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <Phone className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-medium text-foreground">Soporte urgente</h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Para problemas técnicos urgentes durante clases en vivo
                    </p>
                    <p className="mt-2 font-medium text-primary">+52 55 1234 5678</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
