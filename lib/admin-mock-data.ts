export interface AdminCourse {
  id: string
  name: string
  description: string
  instructor: string
  instructorId: string
  startDate: string
  endDate: string
  status: "draft" | "active" | "finished"
  studentsCount: number
}

export interface Instructor {
  id: string
  name: string
  email: string
  assignedCourses: string[]
  status: "active" | "inactive"
}

export interface Student {
  id: string
  name: string
  email: string
  enrolledCourses: string[]
  status: "active" | "blocked" | "pending"
  joinDate: string
}

export interface Certificate {
  id: string
  studentName: string
  studentEmail: string
  courseName: string
  courseId: string
  completionDate: string
  certificateUrl: string
}

export interface AdminAlert {
  id: string
  type: "warning" | "error" | "info"
  title: string
  description: string
  link?: string
}

export const adminCourses: AdminCourse[] = [
  {
    id: "1",
    name: "Google Ads Avanzado",
    description: "Domina las estrategias avanzadas de Google Ads para maximizar el ROI de tus campañas publicitarias.",
    instructor: "Carlos Mendoza",
    instructorId: "1",
    startDate: "2025-01-15",
    endDate: "2025-03-15",
    status: "active",
    studentsCount: 24,
  },
  {
    id: "2",
    name: "SEO y Posicionamiento Web",
    description: "Aprende técnicas de SEO on-page y off-page para posicionar sitios web en los primeros resultados.",
    instructor: "Ana García",
    instructorId: "2",
    startDate: "2025-02-01",
    endDate: "2025-04-30",
    status: "active",
    studentsCount: 32,
  },
  {
    id: "3",
    name: "Marketing de Contenidos",
    description: "Crea estrategias de contenido efectivas que generen engagement y conviertan visitantes en clientes.",
    instructor: "María López",
    instructorId: "3",
    startDate: "2025-03-01",
    endDate: "2025-05-31",
    status: "draft",
    studentsCount: 0,
  },
  {
    id: "4",
    name: "Email Marketing Profesional",
    description: "Diseña campañas de email marketing que aumenten las conversiones y fidelicen a tus clientes.",
    instructor: "Carlos Mendoza",
    instructorId: "1",
    startDate: "2024-10-01",
    endDate: "2024-12-15",
    status: "finished",
    studentsCount: 28,
  },
  {
    id: "5",
    name: "Social Media Management",
    description: "Gestiona redes sociales de forma profesional con herramientas y estrategias probadas.",
    instructor: "",
    instructorId: "",
    startDate: "2025-04-01",
    endDate: "2025-06-30",
    status: "draft",
    studentsCount: 0,
  },
  {
    id: "6",
    name: "Analytics y Métricas Digitales",
    description: "Aprende a interpretar datos y tomar decisiones basadas en métricas de marketing digital.",
    instructor: "Ana García",
    instructorId: "2",
    startDate: "2025-02-15",
    endDate: "2025-04-15",
    status: "active",
    studentsCount: 18,
  },
]

export const instructors: Instructor[] = [
  {
    id: "1",
    name: "Carlos Mendoza",
    email: "carlos.mendoza@academia.com",
    assignedCourses: ["Google Ads Avanzado", "Email Marketing Profesional"],
    status: "active",
  },
  {
    id: "2",
    name: "Ana García",
    email: "ana.garcia@academia.com",
    assignedCourses: ["SEO y Posicionamiento Web", "Analytics y Métricas Digitales"],
    status: "active",
  },
  {
    id: "3",
    name: "María López",
    email: "maria.lopez@academia.com",
    assignedCourses: ["Marketing de Contenidos"],
    status: "active",
  },
  {
    id: "4",
    name: "Roberto Sánchez",
    email: "roberto.sanchez@academia.com",
    assignedCourses: [],
    status: "inactive",
  },
]

export const students: Student[] = [
  {
    id: "1",
    name: "Elena Soto",
    email: "elena.soto@ejemplo.com",
    enrolledCourses: ["Google Ads Avanzado", "SEO y Posicionamiento Web"],
    status: "active",
    joinDate: "2024-11-15",
  },
  {
    id: "2",
    name: "Diego Ramírez",
    email: "diego.ramirez@ejemplo.com",
    enrolledCourses: ["Google Ads Avanzado"],
    status: "active",
    joinDate: "2025-01-02",
  },
  {
    id: "3",
    name: "Camila Torres",
    email: "camila.torres@ejemplo.com",
    enrolledCourses: ["SEO y Posicionamiento Web", "Analytics y Métricas Digitales"],
    status: "active",
    joinDate: "2024-12-10",
  },
  {
    id: "4",
    name: "Andrés Vargas",
    email: "andres.vargas@ejemplo.com",
    enrolledCourses: ["Email Marketing Profesional"],
    status: "blocked",
    joinDate: "2024-09-05",
  },
  {
    id: "5",
    name: "Lucía Fernández",
    email: "lucia.fernandez@ejemplo.com",
    enrolledCourses: [],
    status: "pending",
    joinDate: "2025-02-01",
  },
  {
    id: "6",
    name: "Martín Herrera",
    email: "martin.herrera@ejemplo.com",
    enrolledCourses: ["Google Ads Avanzado", "Analytics y Métricas Digitales"],
    status: "active",
    joinDate: "2025-01-10",
  },
  {
    id: "7",
    name: "Valentina Rojas",
    email: "valentina.rojas@ejemplo.com",
    enrolledCourses: ["SEO y Posicionamiento Web"],
    status: "active",
    joinDate: "2025-01-20",
  },
  {
    id: "8",
    name: "Felipe Castro",
    email: "felipe.castro@ejemplo.com",
    enrolledCourses: ["Email Marketing Profesional"],
    status: "active",
    joinDate: "2024-10-25",
  },
]

export const certificates: Certificate[] = [
  {
    id: "1",
    studentName: "Elena Soto",
    studentEmail: "elena.soto@ejemplo.com",
    courseName: "Email Marketing Profesional",
    courseId: "4",
    completionDate: "2024-12-15",
    certificateUrl: "#",
  },
  {
    id: "2",
    studentName: "Felipe Castro",
    studentEmail: "felipe.castro@ejemplo.com",
    courseName: "Email Marketing Profesional",
    courseId: "4",
    completionDate: "2024-12-14",
    certificateUrl: "#",
  },
  {
    id: "3",
    studentName: "Andrés Vargas",
    studentEmail: "andres.vargas@ejemplo.com",
    courseName: "Email Marketing Profesional",
    courseId: "4",
    completionDate: "2024-12-10",
    certificateUrl: "#",
  },
]

export const adminAlerts: AdminAlert[] = [
  {
    id: "1",
    type: "error",
    title: "Curso sin instructor asignado",
    description: "El curso 'Social Media Management' no tiene instructor asignado.",
    link: "/admin/cursos",
  },
  {
    id: "2",
    type: "warning",
    title: "Examen no configurado",
    description: "El curso 'Marketing de Contenidos' no tiene examen final configurado.",
    link: "/admin/cursos",
  },
  {
    id: "3",
    type: "warning",
    title: "Tareas pendientes de revisión",
    description: "Hay 12 tareas pendientes de calificación en múltiples cursos.",
    link: "/admin/cursos",
  },
  {
    id: "4",
    type: "info",
    title: "Clase sin enlace de Meet",
    description: "La próxima clase de 'Analytics y Métricas' no tiene enlace de Google Meet.",
    link: "/admin/cursos",
  },
]

export const academySettings = {
  name: "Academia Digital Marketing Pro",
  supportEmail: "soporte@academiadigital.com",
  legalText: "Todos los derechos reservados. Academia Digital Marketing Pro es una marca registrada. Los contenidos de los cursos están protegidos por derechos de autor.",
}
