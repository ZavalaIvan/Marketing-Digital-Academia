// Datos mock para el portal de estudiantes

export interface Course {
  id: string
  name: string
  instructor: string
  status: 'proxima' | 'en_curso' | 'finalizado'
  description: string
  image: string
  progress: number
}

export interface LiveClass {
  id: string
  title: string
  date: string
  time: string
  status: 'proxima' | 'en_vivo' | 'finalizada'
  meetLink: string
}

export interface ChatMessage {
  id: string
  author: string
  role: 'instructor' | 'student'
  message: string
  timestamp: string
  avatar: string
}

export interface Task {
  id: string
  title: string
  description: string
  dueDate: string
  status: 'pendiente' | 'entregada' | 'revisada'
  grade?: number
  feedback?: string
}

export interface ExamQuestion {
  id: string
  question: string
  options: string[]
  correctAnswer: number
}

export interface Exam {
  id: string
  title: string
  totalQuestions: number
  minimumScore: number
  timeLimit: number
  questions: ExamQuestion[]
}

export const courses: Course[] = [
  {
    id: '1',
    name: 'Marketing Digital Avanzado',
    instructor: 'María García López',
    status: 'en_curso',
    description: 'Aprende las estrategias más efectivas de marketing digital para hacer crecer tu negocio.',
    image: '/courses/marketing.jpg',
    progress: 65,
  },
  {
    id: '2',
    name: 'SEO y Posicionamiento Web',
    instructor: 'Carlos Rodríguez',
    status: 'proxima',
    description: 'Domina las técnicas de SEO para posicionar tu sitio web en los primeros resultados.',
    image: '/courses/seo.jpg',
    progress: 0,
  },
  {
    id: '3',
    name: 'Publicidad en Redes Sociales',
    instructor: 'Ana Martínez',
    status: 'finalizado',
    description: 'Crea campañas publicitarias efectivas en Facebook, Instagram y LinkedIn.',
    image: '/courses/social.jpg',
    progress: 100,
  },
]

export const liveClasses: LiveClass[] = [
  {
    id: '1',
    title: 'Introducción a Google Ads',
    date: '2026-02-10',
    time: '19:00',
    status: 'finalizada',
    meetLink: 'https://meet.google.com/abc-defg-hij',
  },
  {
    id: '2',
    title: 'Estrategias de Remarketing',
    date: '2026-02-15',
    time: '19:00',
    status: 'en_vivo',
    meetLink: 'https://meet.google.com/klm-nopq-rst',
  },
  {
    id: '3',
    title: 'Análisis de Métricas y KPIs',
    date: '2026-02-20',
    time: '19:00',
    status: 'proxima',
    meetLink: 'https://meet.google.com/uvw-xyz-123',
  },
  {
    id: '4',
    title: 'Optimización de Campañas',
    date: '2026-02-25',
    time: '19:00',
    status: 'proxima',
    meetLink: 'https://meet.google.com/456-789-abc',
  },
]

export const chatMessages: ChatMessage[] = [
  {
    id: '1',
    author: 'María García López',
    role: 'instructor',
    message: '¡Bienvenidos a todos! Recuerden revisar el material antes de la próxima clase.',
    timestamp: '10:30',
    avatar: 'MG',
  },
  {
    id: '2',
    author: 'Juan Pérez',
    role: 'student',
    message: 'Gracias profesora. ¿Dónde podemos encontrar las diapositivas?',
    timestamp: '10:35',
    avatar: 'JP',
  },
  {
    id: '3',
    author: 'María García López',
    role: 'instructor',
    message: 'Las diapositivas están en Google Drive. Les envié el enlace por correo.',
    timestamp: '10:38',
    avatar: 'MG',
  },
  {
    id: '4',
    author: 'Laura Sánchez',
    role: 'student',
    message: '¡Excelente clase de hoy! Me quedó muy claro el tema de segmentación.',
    timestamp: '11:00',
    avatar: 'LS',
  },
  {
    id: '5',
    author: 'Carlos Mendoza',
    role: 'student',
    message: '¿Alguien puede compartir sus notas de la sesión anterior?',
    timestamp: '11:15',
    avatar: 'CM',
  },
]

export const tasks: Task[] = [
  {
    id: '1',
    title: 'Análisis de Competencia',
    description: 'Realiza un análisis completo de la estrategia digital de 3 competidores de tu industria. Incluye: presencia en redes sociales, estrategia de contenido, palabras clave que utilizan, y recomendaciones de mejora.',
    dueDate: '2026-02-12',
    status: 'revisada',
    grade: 95,
    feedback: 'Excelente trabajo. Muy buen análisis de la estrategia de contenido.',
  },
  {
    id: '2',
    title: 'Plan de Marketing Digital',
    description: 'Desarrolla un plan de marketing digital completo para un negocio ficticio o real. Debe incluir: objetivos SMART, público objetivo, canales a utilizar, calendario de contenido y presupuesto estimado.',
    dueDate: '2026-02-18',
    status: 'entregada',
  },
  {
    id: '3',
    title: 'Configuración de Google Analytics',
    description: 'Configura Google Analytics 4 en un sitio web de prueba. Documenta el proceso con capturas de pantalla y explica las principales métricas que se pueden obtener.',
    dueDate: '2026-02-25',
    status: 'pendiente',
  },
]

export const exam: Exam = {
  id: '1',
  title: 'Examen Final - Marketing Digital Avanzado',
  totalQuestions: 8,
  minimumScore: 70,
  timeLimit: 30,
  questions: [
    {
      id: '1',
      question: '¿Cuál es el objetivo principal del remarketing?',
      options: [
        'Atraer nuevos clientes potenciales',
        'Volver a conectar con usuarios que ya interactuaron con tu marca',
        'Aumentar el número de seguidores en redes sociales',
        'Mejorar el posicionamiento SEO',
      ],
      correctAnswer: 1,
    },
    {
      id: '2',
      question: '¿Qué significa CTR en marketing digital?',
      options: [
        'Cost To Revenue',
        'Click Through Rate',
        'Customer Tracking Report',
        'Content Type Ratio',
      ],
      correctAnswer: 1,
    },
    {
      id: '3',
      question: '¿Cuál de las siguientes NO es una métrica de engagement?',
      options: [
        'Likes',
        'Comentarios',
        'Impresiones',
        'Compartidos',
      ],
      correctAnswer: 2,
    },
    {
      id: '4',
      question: '¿Qué es un buyer persona?',
      options: [
        'Un comprador frecuente de la marca',
        'Una representación semi-ficticia del cliente ideal',
        'El CEO de la empresa',
        'Un influencer que promociona productos',
      ],
      correctAnswer: 1,
    },
    {
      id: '5',
      question: '¿Cuál es la mejor práctica para el email marketing?',
      options: [
        'Enviar correos todos los días',
        'Usar asuntos largos y descriptivos',
        'Segmentar la lista de contactos',
        'Evitar incluir llamadas a la acción',
      ],
      correctAnswer: 2,
    },
    {
      id: '6',
      question: '¿Qué herramienta de Google permite analizar el tráfico web?',
      options: [
        'Google Ads',
        'Google Search Console',
        'Google Analytics',
        'Google Trends',
      ],
      correctAnswer: 2,
    },
    {
      id: '7',
      question: '¿Qué es el funnel de conversión?',
      options: [
        'Un tipo de anuncio de Google',
        'El proceso que sigue un usuario desde que conoce la marca hasta que compra',
        'Una técnica de diseño web',
        'Un algoritmo de redes sociales',
      ],
      correctAnswer: 1,
    },
    {
      id: '8',
      question: '¿Cuál es el formato de contenido más efectivo para engagement en redes sociales?',
      options: [
        'Texto largo',
        'Enlaces externos',
        'Video',
        'Publicaciones sin imagen',
      ],
      correctAnswer: 2,
    },
  ],
}
