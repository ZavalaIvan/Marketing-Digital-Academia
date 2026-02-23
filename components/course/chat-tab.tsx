"use client"

import React from "react"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Send, Users } from "lucide-react"
import { chatMessages, type ChatMessage } from "@/lib/mock-data"
import { cn } from "@/lib/utils"

interface MessageBubbleProps {
  message: ChatMessage
  isCurrentUser?: boolean
}

function MessageBubble({ message, isCurrentUser }: MessageBubbleProps) {
  const isInstructor = message.role === "instructor"

  return (
    <div
      className={cn(
        "flex items-start gap-3",
        isCurrentUser && "flex-row-reverse"
      )}
    >
      <div
        className={cn(
          "flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-medium",
          isInstructor
            ? "bg-primary text-primary-foreground"
            : "bg-secondary text-secondary-foreground"
        )}
      >
        {message.avatar}
      </div>
      <div
        className={cn(
          "max-w-[75%] space-y-1",
          isCurrentUser && "items-end text-right"
        )}
      >
        <div className="flex items-center gap-2">
          <span
            className={cn(
              "text-sm font-medium",
              isInstructor ? "text-primary" : "text-foreground"
            )}
          >
            {message.author}
          </span>
          {isInstructor && (
            <span className="rounded bg-primary/10 px-1.5 py-0.5 text-[10px] font-medium text-primary">
              Instructor
            </span>
          )}
        </div>
        <div
          className={cn(
            "rounded-2xl px-4 py-2.5 text-sm",
            isInstructor
              ? "bg-primary/10 text-foreground"
              : isCurrentUser
                ? "bg-primary text-primary-foreground"
                : "bg-secondary text-secondary-foreground"
          )}
        >
          {message.message}
        </div>
        <span className="text-xs text-muted-foreground">{message.timestamp}</span>
      </div>
    </div>
  )
}

export function ChatTab() {
  const [newMessage, setNewMessage] = useState("")

  const handleSend = () => {
    if (newMessage.trim()) {
      // En una app real, esto enviaría el mensaje
      setNewMessage("")
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className="flex flex-col space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-foreground">Chat del curso</h2>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Users className="h-4 w-4" />
          <span>24 participantes</span>
        </div>
      </div>

      <Card className="flex h-[500px] flex-col">
        <CardContent className="flex flex-1 flex-col p-4">
          {/* Messages */}
          <div className="flex-1 space-y-4 overflow-y-auto pr-2">
            {chatMessages.map((msg, index) => (
              <MessageBubble
                key={msg.id}
                message={msg}
                isCurrentUser={index === chatMessages.length - 1}
              />
            ))}
          </div>

          {/* Input */}
          <div className="mt-4 flex items-center gap-2 border-t border-border pt-4">
            <Input
              placeholder="Escribe un mensaje..."
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              onKeyDown={handleKeyPress}
              className="flex-1"
            />
            <Button onClick={handleSend} disabled={!newMessage.trim()}>
              <Send className="h-4 w-4" />
              <span className="ml-2 hidden sm:inline">Enviar</span>
            </Button>
          </div>
        </CardContent>
      </Card>

      <p className="text-center text-xs text-muted-foreground">
        Este chat está conectado con Google Chat. Todos los mensajes se sincronizan automáticamente.
      </p>
    </div>
  )
}
