"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { CourseCard } from "@/components/course-card"
import { courses } from "@/lib/mock-data"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Search } from "lucide-react"

export default function CoursesPage() {
  const inProgressCourses = courses.filter((c) => c.status === "en_curso")
  const completedCourses = courses.filter((c) => c.status === "finalizado")
  const upcomingCourses = courses.filter((c) => c.status === "proxima")

  return (
    <DashboardLayout>
      <div className="p-6 lg:p-8">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground sm:text-3xl">
              Mis Cursos
            </h1>
            <p className="mt-1 text-muted-foreground">
              Administra todos tus cursos en un solo lugar
            </p>
          </div>
          <div className="relative w-full sm:w-72">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Buscar cursos..."
              className="pl-9"
            />
          </div>
        </div>

        <Tabs defaultValue="todos" className="w-full">
          <TabsList className="mb-6">
            <TabsTrigger value="todos">
              Todos ({courses.length})
            </TabsTrigger>
            <TabsTrigger value="en_curso">
              En curso ({inProgressCourses.length})
            </TabsTrigger>
            <TabsTrigger value="proximos">
              Próximos ({upcomingCourses.length})
            </TabsTrigger>
            <TabsTrigger value="completados">
              Completados ({completedCourses.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="todos">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {courses.map((course) => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="en_curso">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {inProgressCourses.length > 0 ? (
                inProgressCourses.map((course) => (
                  <CourseCard key={course.id} course={course} />
                ))
              ) : (
                <div className="col-span-full py-12 text-center text-muted-foreground">
                  No tienes cursos en progreso actualmente
                </div>
              )}
            </div>
          </TabsContent>

          <TabsContent value="proximos">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {upcomingCourses.length > 0 ? (
                upcomingCourses.map((course) => (
                  <CourseCard key={course.id} course={course} />
                ))
              ) : (
                <div className="col-span-full py-12 text-center text-muted-foreground">
                  No tienes cursos próximos a iniciar
                </div>
              )}
            </div>
          </TabsContent>

          <TabsContent value="completados">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {completedCourses.length > 0 ? (
                completedCourses.map((course) => (
                  <CourseCard key={course.id} course={course} />
                ))
              ) : (
                <div className="col-span-full py-12 text-center text-muted-foreground">
                  No has completado ningún curso aún
                </div>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}
