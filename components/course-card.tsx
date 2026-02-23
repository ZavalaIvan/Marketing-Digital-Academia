"use client"

import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { BookOpen, User, ArrowRight } from "lucide-react"
import type { Course } from "@/lib/mock-data"
import Link from "next/link"

interface CourseCardProps {
  course: Course
}

const statusConfig = {
  proxima: {
    label: "Próxima clase",
    variant: "secondary" as const,
    className: "bg-warning text-warning-foreground",
  },
  en_curso: {
    label: "En curso",
    variant: "default" as const,
    className: "bg-primary text-primary-foreground",
  },
  finalizado: {
    label: "Finalizado",
    variant: "outline" as const,
    className: "bg-success text-success-foreground",
  },
}

export function CourseCard({ course }: CourseCardProps) {
  const status = statusConfig[course.status]

  return (
    <Card className="group flex h-full flex-col overflow-hidden transition-all hover:shadow-lg">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
            <BookOpen className="h-6 w-6 text-primary" />
          </div>
          <Badge className={status.className}>{status.label}</Badge>
        </div>
      </CardHeader>
      <CardContent className="flex-1 pb-3">
        <h3 className="mb-2 text-lg font-semibold text-foreground line-clamp-2">
          {course.name}
        </h3>
        <div className="mb-3 flex items-center gap-2 text-sm text-muted-foreground">
          <User className="h-4 w-4" />
          <span>{course.instructor}</span>
        </div>
        <p className="text-sm text-muted-foreground line-clamp-2">
          {course.description}
        </p>
        {course.status === "en_curso" && (
          <div className="mt-4">
            <div className="mb-1 flex items-center justify-between text-xs">
              <span className="text-muted-foreground">Progreso</span>
              <span className="font-medium text-foreground">{course.progress}%</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
              <div
                className="h-full rounded-full bg-primary transition-all"
                style={{ width: `${course.progress}%` }}
              />
            </div>
          </div>
        )}
      </CardContent>
      <CardFooter className="pt-0">
        <Button asChild className="w-full group-hover:bg-primary/90">
          <Link href={`/curso/${course.id}`}>
            Entrar al curso
            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  )
}
