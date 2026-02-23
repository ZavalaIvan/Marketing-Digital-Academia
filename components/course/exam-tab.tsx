"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import {
  ClipboardCheck,
  Clock,
  Award,
  CheckCircle2,
  XCircle,
  Download,
  ArrowRight,
  ArrowLeft,
  AlertCircle,
} from "lucide-react"
import { exam } from "@/lib/mock-data"
import { cn } from "@/lib/utils"

type ExamState = "not_started" | "in_progress" | "completed"

interface ExamResults {
  score: number
  passed: boolean
  answers: number[]
}

export function ExamTab() {
  const [examState, setExamState] = useState<ExamState>("not_started")
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswers, setSelectedAnswers] = useState<(number | null)[]>(
    new Array(exam.questions.length).fill(null)
  )
  const [results, setResults] = useState<ExamResults | null>(null)

  const startExam = () => {
    setExamState("in_progress")
    setCurrentQuestion(0)
    setSelectedAnswers(new Array(exam.questions.length).fill(null))
  }

  const selectAnswer = (answerIndex: number) => {
    const newAnswers = [...selectedAnswers]
    newAnswers[currentQuestion] = answerIndex
    setSelectedAnswers(newAnswers)
  }

  const goToNextQuestion = () => {
    if (currentQuestion < exam.questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    }
  }

  const goToPrevQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
    }
  }

  const finishExam = () => {
    let correctCount = 0
    for (let i = 0; i < exam.questions.length; i++) {
      if (selectedAnswers[i] === exam.questions[i].correctAnswer) {
        correctCount++
      }
    }
    const score = Math.round((correctCount / exam.questions.length) * 100)
    setResults({
      score,
      passed: score >= exam.minimumScore,
      answers: selectedAnswers as number[],
    })
    setExamState("completed")
  }

  const retakeExam = () => {
    setExamState("not_started")
    setResults(null)
    setSelectedAnswers(new Array(exam.questions.length).fill(null))
  }

  // Not Started View
  if (examState === "not_started") {
    return (
      <div className="space-y-6">
        <h2 className="text-lg font-semibold text-foreground">Examen del curso</h2>

        <Card>
          <CardContent className="p-6">
            <div className="flex flex-col items-center text-center">
              <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
                <ClipboardCheck className="h-10 w-10 text-primary" />
              </div>

              <h3 className="mb-2 text-xl font-semibold text-foreground">
                {exam.title}
              </h3>

              <p className="mb-6 max-w-md text-sm text-muted-foreground">
                Demuestra lo que has aprendido en este curso completando el examen final.
              </p>

              <div className="mb-8 grid w-full max-w-sm gap-4 rounded-lg bg-secondary p-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Preguntas</span>
                  <span className="font-medium text-foreground">
                    {exam.totalQuestions}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">
                    Calificación mínima
                  </span>
                  <span className="font-medium text-foreground">
                    {exam.minimumScore}%
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Tiempo límite</span>
                  <span className="font-medium text-foreground">
                    {exam.timeLimit} minutos
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-2 rounded-lg border border-warning/20 bg-warning/5 p-4 text-left">
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-warning" />
                <p className="text-sm text-muted-foreground">
                  Una vez iniciado el examen, no podrás pausarlo. Asegúrate de tener
                  tiempo suficiente para completarlo.
                </p>
              </div>

              <Button onClick={startExam} size="lg" className="mt-6">
                Comenzar examen
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  // In Progress View
  if (examState === "in_progress") {
    const question = exam.questions[currentQuestion]
    const progress = ((currentQuestion + 1) / exam.questions.length) * 100
    const answeredCount = selectedAnswers.filter((a) => a !== null).length

    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-foreground">Examen en curso</h2>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Clock className="h-4 w-4" />
            <span>{exam.timeLimit} min</span>
          </div>
        </div>

        <Card>
          <CardContent className="p-6">
            {/* Progress */}
            <div className="mb-6">
              <div className="mb-2 flex items-center justify-between text-sm">
                <span className="text-muted-foreground">
                  Pregunta {currentQuestion + 1} de {exam.questions.length}
                </span>
                <span className="font-medium text-foreground">{Math.round(progress)}%</span>
              </div>
              <Progress value={progress} className="h-2" />
            </div>

            {/* Question */}
            <div className="mb-8">
              <h3 className="mb-6 text-lg font-medium text-foreground">
                {question.question}
              </h3>

              <div className="space-y-3">
                {question.options.map((option, index) => (
                  <button
                    key={option}
                    onClick={() => selectAnswer(index)}
                    className={cn(
                      "w-full rounded-lg border p-4 text-left transition-all",
                      selectedAnswers[currentQuestion] === index
                        ? "border-primary bg-primary/5 ring-2 ring-primary"
                        : "border-border hover:border-primary/50 hover:bg-secondary/50"
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={cn(
                          "flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 text-xs font-medium",
                          selectedAnswers[currentQuestion] === index
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-muted-foreground text-muted-foreground"
                        )}
                      >
                        {String.fromCharCode(65 + index)}
                      </div>
                      <span className="text-sm text-foreground">{option}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-between border-t border-border pt-6">
              <Button
                variant="outline"
                onClick={goToPrevQuestion}
                disabled={currentQuestion === 0}
              >
                <ArrowLeft className="mr-2 h-4 w-4" />
                Anterior
              </Button>

              <span className="text-sm text-muted-foreground">
                {answeredCount} de {exam.questions.length} respondidas
              </span>

              {currentQuestion === exam.questions.length - 1 ? (
                <Button
                  onClick={finishExam}
                  disabled={answeredCount < exam.questions.length}
                >
                  Finalizar examen
                </Button>
              ) : (
                <Button onClick={goToNextQuestion}>
                  Siguiente
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Question Navigation Dots */}
        <div className="flex flex-wrap justify-center gap-2">
          {exam.questions.map((_, index) => (
            <button
              key={`question-nav-${exam.questions[index].id}`}
              onClick={() => setCurrentQuestion(index)}
              className={cn(
                "h-3 w-3 rounded-full transition-all",
                currentQuestion === index
                  ? "bg-primary"
                  : selectedAnswers[index] !== null
                    ? "bg-primary/40"
                    : "bg-muted"
              )}
            />
          ))}
        </div>
      </div>
    )
  }

  // Completed View
  if (examState === "completed" && results) {
    return (
      <div className="space-y-6">
        <h2 className="text-lg font-semibold text-foreground">Resultado del examen</h2>

        <Card>
          <CardContent className="p-6">
            <div className="flex flex-col items-center text-center">
              <div
                className={cn(
                  "mb-6 flex h-24 w-24 items-center justify-center rounded-full",
                  results.passed ? "bg-success/10" : "bg-destructive/10"
                )}
              >
                {results.passed ? (
                  <CheckCircle2 className="h-12 w-12 text-success" />
                ) : (
                  <XCircle className="h-12 w-12 text-destructive" />
                )}
              </div>

              <h3
                className={cn(
                  "mb-2 text-2xl font-bold",
                  results.passed ? "text-success" : "text-destructive"
                )}
              >
                {results.passed ? "¡Aprobado!" : "No aprobado"}
              </h3>

              <p className="mb-6 text-muted-foreground">
                {results.passed
                  ? "¡Felicitaciones! Has completado exitosamente el examen."
                  : "No alcanzaste la calificación mínima. Puedes volver a intentarlo."}
              </p>

              <div className="mb-8 w-full max-w-xs">
                <div className="mb-4 rounded-xl bg-secondary p-6">
                  <p className="text-5xl font-bold text-foreground">{results.score}%</p>
                  <p className="text-sm text-muted-foreground">Tu calificación</p>
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="rounded-lg bg-secondary p-3">
                    <p className="font-medium text-foreground">
                      {results.answers.filter(
                        (a, i) => a === exam.questions[i].correctAnswer
                      ).length}
                    </p>
                    <p className="text-muted-foreground">Correctas</p>
                  </div>
                  <div className="rounded-lg bg-secondary p-3">
                    <p className="font-medium text-foreground">
                      {results.answers.filter(
                        (a, i) => a !== exam.questions[i].correctAnswer
                      ).length}
                    </p>
                    <p className="text-muted-foreground">Incorrectas</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap justify-center gap-3">
                {results.passed ? (
                  <Button asChild>
                    <a
                      href="https://drive.google.com"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Award className="mr-2 h-4 w-4" />
                      Ver certificado
                    </a>
                  </Button>
                ) : (
                  <Button onClick={retakeExam}>Volver a intentar</Button>
                )}

                {results.passed && (
                  <Button variant="outline" asChild>
                    <a
                      href="https://drive.google.com"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Download className="mr-2 h-4 w-4" />
                      Descargar certificado
                    </a>
                  </Button>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return null
}
