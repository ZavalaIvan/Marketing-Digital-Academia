"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { chatMessages } from "@/lib/mock-data"
import {
  Search,
  Send,
  ExternalLink,
  MoreVertical,
  Phone,
  Video,
  Paperclip,
} from "lucide-react"
import { useState } from "react"

interface Conversation {
  id: string
  name: string
  avatar: string
  lastMessage: string
  time: string
  unread: number
  isInstructor: boolean
}

const conversations: Conversation[] = [
  {
    id: "1",
    name: "María García López",
    avatar: "MG",
    lastMessage: "Las diapositivas están en Google Drive...",
    time: "10:38",
    unread: 2,
    isInstructor: true,
  },
  {
    id: "2",
    name: "Carlos Rodríguez",
    avatar: "CR",
    lastMessage: "Nos vemos en la próxima clase",
    time: "Ayer",
    unread: 0,
    isInstructor: true,
  },
  {
    id: "3",
    name: "Marketing Digital Avanzado",
    avatar: "MD",
    lastMessage: "Carlos: ¿Alguien puede compartir sus notas?",
    time: "11:15",
    unread: 5,
    isInstructor: false,
  },
  {
    id: "4",
    name: "Ana Martínez",
    avatar: "AM",
    lastMessage: "Excelente trabajo en la tarea",
    time: "Hace 2 días",
    unread: 0,
    isInstructor: true,
  },
]

export default function MessagesPage() {
  const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(
    conversations[0]
  )
  const [message, setMessage] = useState("")

  return (
    <DashboardLayout>
      <div className="flex h-[calc(100vh-4rem)] flex-col p-6 lg:p-8">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground sm:text-3xl">
              Mensajes
            </h1>
            <p className="mt-1 text-muted-foreground">
              Comunícate con instructores y compañeros
            </p>
          </div>
          <Button asChild>
            <a href="https://chat.google.com" target="_blank" rel="noopener noreferrer">
              <ExternalLink className="mr-2 h-4 w-4" />
              Abrir Google Chat
            </a>
          </Button>
        </div>

        <Card className="flex flex-1 overflow-hidden">
          {/* Conversations List */}
          <div className="w-full border-r border-border sm:w-80 lg:w-96">
            <div className="border-b border-border p-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Buscar conversaciones..."
                  className="pl-9"
                />
              </div>
            </div>
            <ScrollArea className="h-[calc(100%-5rem)]">
              <div className="p-2">
                {conversations.map((conv) => (
                  <button
                    key={conv.id}
                    type="button"
                    onClick={() => setSelectedConversation(conv)}
                    className={`flex w-full items-center gap-3 rounded-lg p-3 text-left transition-colors ${
                      selectedConversation?.id === conv.id
                        ? "bg-primary/10"
                        : "hover:bg-secondary/50"
                    }`}
                  >
                    <Avatar className="h-12 w-12">
                      <AvatarFallback
                        className={`${
                          conv.isInstructor ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground"
                        }`}
                      >
                        {conv.avatar}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-medium text-foreground truncate">
                          {conv.name}
                        </p>
                        <span className="text-xs text-muted-foreground shrink-0">
                          {conv.time}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-sm text-muted-foreground truncate">
                          {conv.lastMessage}
                        </p>
                        {conv.unread > 0 && (
                          <Badge className="h-5 min-w-5 justify-center rounded-full bg-primary text-[10px] text-primary-foreground">
                            {conv.unread}
                          </Badge>
                        )}
                      </div>
                      {conv.isInstructor && (
                        <Badge variant="outline" className="mt-1 text-xs">
                          Instructor
                        </Badge>
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </ScrollArea>
          </div>

          {/* Chat Area */}
          {selectedConversation ? (
            <div className="hidden flex-1 flex-col sm:flex">
              {/* Chat Header */}
              <div className="flex items-center justify-between border-b border-border p-4">
                <div className="flex items-center gap-3">
                  <Avatar className="h-10 w-10">
                    <AvatarFallback className="bg-primary text-primary-foreground">
                      {selectedConversation.avatar}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium text-foreground">
                      {selectedConversation.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {selectedConversation.isInstructor ? "Instructor" : "Grupo de curso"}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="icon" asChild>
                    <a href="https://meet.google.com" target="_blank" rel="noopener noreferrer">
                      <Video className="h-5 w-5" />
                    </a>
                  </Button>
                  <Button variant="ghost" size="icon">
                    <Phone className="h-5 w-5" />
                  </Button>
                  <Button variant="ghost" size="icon">
                    <MoreVertical className="h-5 w-5" />
                  </Button>
                </div>
              </div>

              {/* Messages */}
              <ScrollArea className="flex-1 p-4">
                <div className="space-y-4">
                  {chatMessages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex items-start gap-3 ${
                        msg.role === "student" && msg.author === "Elena Soto"
                          ? "flex-row-reverse"
                          : ""
                      }`}
                    >
                      <Avatar className="h-8 w-8">
                        <AvatarFallback
                          className={`text-xs ${
                            msg.role === "instructor"
                              ? "bg-primary text-primary-foreground"
                              : "bg-secondary text-secondary-foreground"
                          }`}
                        >
                          {msg.avatar}
                        </AvatarFallback>
                      </Avatar>
                      <div
                        className={`max-w-[70%] rounded-lg p-3 ${
                          msg.role === "student" && msg.author === "Elena Soto"
                            ? "bg-primary text-primary-foreground"
                            : "bg-secondary"
                        }`}
                      >
                        <div className="flex items-center gap-2 mb-1">
                          <p className={`text-xs font-medium ${
                            msg.role === "student" && msg.author === "Elena Soto"
                              ? "text-primary-foreground/80"
                              : "text-muted-foreground"
                          }`}>
                            {msg.author}
                          </p>
                          <span className={`text-xs ${
                            msg.role === "student" && msg.author === "Elena Soto"
                              ? "text-primary-foreground/60"
                              : "text-muted-foreground"
                          }`}>
                            {msg.timestamp}
                          </span>
                        </div>
                        <p className={`text-sm ${
                          msg.role === "student" && msg.author === "Elena Soto"
                            ? "text-primary-foreground"
                            : "text-foreground"
                        }`}>
                          {msg.message}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>

              {/* Message Input */}
              <div className="border-t border-border p-4">
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="icon">
                    <Paperclip className="h-5 w-5" />
                  </Button>
                  <Input
                    placeholder="Escribe un mensaje..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="flex-1"
                  />
                  <Button size="icon">
                    <Send className="h-5 w-5" />
                  </Button>
                </div>
              </div>
            </div>
          ) : (
            <div className="hidden flex-1 items-center justify-center sm:flex">
              <div className="text-center text-muted-foreground">
                <p>Selecciona una conversación para comenzar</p>
              </div>
            </div>
          )}
        </Card>
      </div>
    </DashboardLayout>
  )
}
