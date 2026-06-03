"use client"

import { useState } from "react"
import { MessageSquare, Cpu, Shield, Zap, Search } from "lucide-react"

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-border/40 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/20">
            <MessageSquare className="h-5 w-5 text-primary" />
          </div>
          <span className="text-xl font-semibold tracking-tight">SupportAI</span>
        </div>

        <nav className="hidden items-center gap-8 md:flex">
          <a href="#features" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
            Funcionalidades
          </a>
          <a href="#how-it-works" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
            {"C\u00f3mo Funciona"}
          </a>
          <a href="#tech-stack" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
            Tecnologias
          </a>
        </nav>



        <button
          className="md:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <div className="flex flex-col gap-1.5">
            <span className={`block h-0.5 w-6 bg-foreground transition-transform ${mobileMenuOpen ? "translate-y-2 rotate-45" : ""}`} />
            <span className={`block h-0.5 w-6 bg-foreground transition-opacity ${mobileMenuOpen ? "opacity-0" : ""}`} />
            <span className={`block h-0.5 w-6 bg-foreground transition-transform ${mobileMenuOpen ? "-translate-y-2 -rotate-45" : ""}`} />
          </div>
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-border bg-background px-6 py-4 md:hidden">
          <nav className="flex flex-col gap-4">
            <a href="#features" className="text-sm text-muted-foreground">Funcionalidades</a>
            <a href="#how-it-works" className="text-sm text-muted-foreground">{"C\u00f3mo Funciona"}</a>
            <a href="#tech-stack" className="text-sm text-muted-foreground">Tecnologias</a>
          </nav>
        </div>
      )}
    </header>
  )
}

export function HeroSection() {
  return (
    <section className="relative overflow-hidden pt-32 pb-20">
      {/* Gradient orb background */}
      <div className="pointer-events-none absolute top-0 right-0 h-[600px] w-[600px] -translate-y-1/4 translate-x-1/4 rounded-full bg-primary/30 blur-[120px]" />
      
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-secondary/50 px-4 py-1.5 text-sm">
            <span className="h-2 w-2 rounded-full bg-green-500" />
            <span className="text-muted-foreground">Prueba Tecnica - ML Engineer</span>
          </div>

          <h1 className="mb-6 text-balance text-5xl font-bold tracking-tight md:text-6xl lg:text-7xl">
            Asistente de Soporte
            <span className="block text-primary">Inteligente</span>
          </h1>

          <p className="mx-auto mb-10 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground md:text-xl">
            {"Asistente automatizado que responde preguntas de soporte t\u00e9cnico usando tu documentaci\u00f3n interna. Construido con flujos de n8n, procesamiento en Python y b\u00fasqueda sem\u00e1ntica."}
          </p>

        </div>

        {/* Demo chat preview */}
        <div className="mx-auto mt-16 max-w-2xl">
          <div className="overflow-hidden rounded-xl border border-border bg-card shadow-2xl">
            <div className="flex items-center gap-2 border-b border-border bg-secondary/30 px-4 py-3">
              <div className="h-3 w-3 rounded-full bg-red-500/60" />
              <div className="h-3 w-3 rounded-full bg-yellow-500/60" />
              <div className="h-3 w-3 rounded-full bg-green-500/60" />
              <span className="ml-2 text-sm text-muted-foreground">Asistente SupportAI</span>
            </div>
            <div className="space-y-4 p-6">
              <div className="flex gap-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary">
                  <span className="text-sm">U</span>
                </div>
                <div className="rounded-lg bg-secondary px-4 py-2">
                  <p className="text-sm">{"\"¿Por qué no se guardan los cambios de un material?\""}</p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/20">
                  <Cpu className="h-4 w-4 text-primary" />
                </div>
                <div className="rounded-lg bg-primary/10 px-4 py-2">
                  <p className="text-sm text-foreground">
                    No se guardan los cambios de un material por las siguientes posibles causas:
                  </p>
                  <ul className="mt-2 list-disc pl-4 text-sm text-foreground">
                    <li>{"Sesión expirada."}</li>
                    <li>{"Campos obligatorios vacíos."}</li>
                    <li>{"Error de conexión."}</li>
                    <li>{"Falta de permisos."}</li>
                    <li>{"Registro bloqueado por otro usuario."}</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

const features = [
  {
    icon: Search,
    title: "B\u00fasqueda Sem\u00e1ntica",
    description: "Encuentra informaci\u00f3n relevante usando embeddings y similitud vectorial, no solo coincidencia de palabras clave."
  },
  {
    icon: Cpu,
    title: "Soporte Multi-formato",
    description: "Procesa documentaci\u00f3n en formatos TXT, MD, PDF y JSON con extracci\u00f3n inteligente de texto."
  },
  {
    icon: Cpu,
    title: "Pipeline RAG",
    description: "La Generaci\u00f3n Aumentada por Recuperaci\u00f3n asegura que las respuestas est\u00e9n basadas en tu documentaci\u00f3n real."
  },
  {
    icon: Shield,
    title: "Manejo de Errores",
    description: "Manejo elegante de errores de API, timeouts y preguntas fuera del alcance de la documentaci\u00f3n."
  },
  {
    icon: Zap,
    title: "Respuestas en Tiempo Real",
    description: "Arquitectura basada en webhooks que entrega respuestas instant\u00e1neas a trav\u00e9s de la automatizaci\u00f3n de flujos n8n."
  },
  {
    icon: MessageSquare,
    title: "Respuestas Contextuales",
    description: "La IA genera respuestas usando solo documentaci\u00f3n verificada - sin alucinaciones ni datos inventados."
  }
]

export function FeaturesSection() {
  return (
    <section id="features" className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">
            {"Dise\u00f1ado para Soporte T\u00e9cnico"}
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            {"Una soluci\u00f3n completa para automatizar preguntas de soporte repetitivas usando tu documentaci\u00f3n existente."}
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group rounded-xl border border-border bg-card p-6 transition-colors hover:border-primary/50 hover:bg-card/80"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 transition-colors group-hover:bg-primary/20">
                <feature.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mb-2 text-lg font-semibold">{feature.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

const steps = [
  {
    number: "01",
    title: "Ingesta de Documentos",
    description: "Python procesa tus archivos de documentaci\u00f3n - extrayendo texto, limpiando contenido y dividi\u00e9ndolo en chunks \u00f3ptimos para la recuperaci\u00f3n."
  },
  {
    number: "02",
    title: "Embedding e Indexaci\u00f3n",
    description: "Cada chunk se convierte en embeddings vectoriales y se indexa para una b\u00fasqueda r\u00e1pida por similitud sem\u00e1ntica."
  },
  {
    number: "03",
    title: "Procesamiento de Consultas",
    description: "Las preguntas de usuarios llegan via webhook de n8n, activando el pipeline de recuperaci\u00f3n para encontrar documentaci\u00f3n relevante."
  },
  {
    number: "04",
    title: "Generaci\u00f3n de Respuesta IA",
    description: "OpenAI genera respuestas contextuales usando solo la documentaci\u00f3n recuperada, asegurando precisi\u00f3n y relevancia."
  }
]

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="border-t border-border bg-secondary/20 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">
            {"C\u00f3mo Funciona"}
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            Un pipeline RAG optimizado que transforma tu documentaci\u00f3n en un asistente de soporte inteligente.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <div className="mb-4 text-5xl font-bold text-primary/20">{step.number}</div>
              <h3 className="mb-2 text-lg font-semibold">{step.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{step.description}</p>
              {index < steps.length - 1 && (
                <div className="absolute top-8 right-0 hidden h-0.5 w-8 translate-x-full bg-border lg:block" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

const techStack = [
  { name: "n8n", description: "Automatizaci\u00f3n de flujos" },
  { name: "Python", description: "Procesamiento de docs" },
  { name: "OpenAI API", description: "Respuestas LLM" },
  { name: "Embeddings", description: "B\u00fasqueda sem\u00e1ntica" },
  { name: "REST API", description: "Webhooks HTTP" },
  { name: "Next.js", description: "Interfaz frontend" }
]

export function TechStackSection() {
  return (
    <section id="tech-stack" className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">
            {"Stack Tecnol\u00f3gico"}
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            Construido con herramientas modernas optimizadas para automatizaci\u00f3n impulsada por IA.
          </p>
        </div>

        <div className="mx-auto grid max-w-3xl grid-cols-2 gap-4 md:grid-cols-3">
          {techStack.map((tech, index) => (
            <div
              key={index}
              className="rounded-lg border border-border bg-card p-4 text-center transition-colors hover:border-primary/50"
            >
              <div className="mb-1 font-semibold">{tech.name}</div>
              <div className="text-xs text-muted-foreground">{tech.description}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="border-t border-border py-12">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/20">
              <MessageSquare className="h-4 w-4 text-primary" />
            </div>
            <span className="font-semibold">SupportAI</span>
          </div>
          <p className="text-sm text-muted-foreground">
            Prueba Tecnica - Machine Learning Engineer @ Unilink
          </p>
        </div>
      </div>
    </footer>
  )
}
