"use client";

import {
  ArrowRight,
  Clock3,
  Code2,
  Globe2,
  Search,
  Shield,
  Sparkles,
  Star,
  Users,
  WandSparkles,
  Zap
} from "lucide-react";
import Link from "next/link";
import { useSearch } from "@/components/layout/SearchPalette";
import { ToolCard } from "@/components/ui/ToolCard";
import { categories, popularTools, toolsByHref } from "@/content/catalog";
import { formatPath } from "@/lib/utils";

const stats = [
  [Code2, "+100", "Ferramentas"],
  [Users, "+15k", "Usuários Felizes"],
  [Clock3, "99.9%", "Uptime"],
  [Globe2, "100%", "Seguro"]
] as const;

const benefits = [
  [Code2, "text-blue-600", "Gratuito para Todos", "Todas as ferramentas são 100% gratuitas, sem pegadinhas."],
  [Zap, "text-yellow-600", "Rápido e Eficiente", "Execute tarefas complexas em segundos, não em horas."],
  [
    Shield,
    "text-green-600",
    "Seguro e Privado",
    "Nenhum dado é salvo. Processamento local no seu navegador."
  ],
  [
    Sparkles,
    "text-purple-600",
    "Interface Intuitiva",
    "Design limpo e direto ao ponto para focar no que importa."
  ]
] as const;

const guides = [
  [
    "Como Gerar CPF Válido",
    "Aprenda a gerar CPFs válidos para testes e desenvolvimento",
    "/guia/como-gerar-cpf-valido"
  ],
  [
    "Como Gerar CNPJ Válido",
    "Guia completo para gerar CNPJs válidos de forma rápida",
    "/guia/como-gerar-cnpj-valido"
  ],
  [
    "Cartões de Crédito para Teste",
    "Como gerar e usar cartões de teste em desenvolvimento",
    "/guia/como-gerar-cartao-credito-teste"
  ],
  [
    "Como Gerar QR Code",
    "Usos do QR Code no Dia a Dia (Pix, Cardápio, Negócios)",
    "/guia/usos-do-qr-code-no-dia-a-dia"
  ],
  ["Como Criar Senha Forte", "Dicas e ferramentas para criar senhas seguras", "/guia/como-criar-senha-forte"]
] as const;

export function HomePage() {
  const { openSearch } = useSearch();
  const quickTools = ["gerador-cpf", "gerador-cnpj", "gerador-cartao", "gerador-senha"]
    .map((href) => toolsByHref.get(href))
    .filter((tool) => Boolean(tool));

  return (
    <main>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50">
        <div className="container mx-auto px-4 pt-8 sm:px-6 lg:px-8">
          <section className="relative overflow-hidden py-8 text-center sm:py-10 lg:py-12">
            <div className="relative mx-auto max-w-4xl">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1.5 text-xs font-medium text-blue-700 sm:text-sm">
                <Star className="h-3 w-3 sm:h-4 sm:w-4" /> Tudo o que você precisa, em um só lugar
              </div>
              <h1 className="mb-6 bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 bg-clip-text text-3xl font-bold tracking-tight text-transparent sm:text-4xl lg:text-6xl">
                Ferramentas Inteligentes
                <br className="hidden sm:inline" /> para{" "}
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Seu Dia a Dia
                </span>
              </h1>
              <p className="mx-auto mb-6 max-w-2xl text-base leading-[1.625] text-gray-600 sm:text-lg">
                Um conjunto de utilitários online para gerar, validar e converter dados instantaneamente.
                <span className="font-semibold text-gray-800"> Acelere seu fluxo de trabalho agora.</span>
              </p>
              <div className="mx-auto mb-6 max-w-2xl">
                <div className="group rounded-2xl border-2 border-gray-200 bg-white p-1.5 shadow-lg transition-all hover:border-blue-400 hover:shadow-2xl">
                  <button
                    type="button"
                    onClick={openSearch}
                    className="flex w-full items-center gap-3 rounded-xl bg-gradient-to-r from-gray-50 to-white px-5 py-3 text-left transition-all hover:from-blue-50 hover:to-purple-50"
                  >
                    <Search className="h-4 w-4 text-gray-400 transition-colors group-hover:text-blue-600 sm:h-5 sm:w-5" />
                    <span className="flex-1 text-base text-gray-500 transition-colors group-hover:text-gray-700 sm:text-lg">
                      Buscar ferramentas...
                    </span>
                    <span className="flex items-center gap-1.5">
                      <kbd className="hidden rounded-lg border border-gray-300 bg-white px-2 py-1 text-xs font-medium text-gray-600 shadow-sm sm:inline-block">
                        Ctrl
                      </kbd>
                      <kbd className="hidden rounded-lg border border-gray-300 bg-white px-2 py-1 text-xs font-medium text-gray-600 shadow-sm sm:inline-block">
                        K
                      </kbd>
                    </span>
                  </button>
                </div>
                <div className="mt-4 flex items-center justify-center gap-1.5">
                  {quickTools.map((tool) =>
                    tool ? (
                      <Link
                        key={tool.href}
                        href={formatPath(tool.href)}
                        className="group inline-flex items-center gap-0.5 rounded-full border border-gray-200 bg-white px-2 py-0.5 text-[10px] font-medium text-gray-700 shadow-sm transition-all hover:border-blue-500 hover:bg-blue-50 hover:text-blue-700 hover:shadow-md sm:gap-1 sm:px-2.5 sm:py-1 sm:text-xs"
                      >
                        <span>{tool.title.replace(" de Crédito", "")}</span>
                        <ArrowRight className="h-2 w-2 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100" />
                      </Link>
                    ) : null
                  )}
                </div>
              </div>
              <div className="flex flex-col items-center justify-center gap-3 pt-8 sm:flex-row">
                <Link
                  href="#ferramentas-populares"
                  className="group inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-3 text-base font-semibold text-white shadow-lg transition-all hover:scale-105 hover:shadow-xl"
                >
                  Explorar Ferramentas
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  href="/sobre"
                  className="inline-flex items-center justify-center rounded-lg border border-gray-200 bg-white px-6 py-3 text-base font-semibold text-gray-800 shadow-sm transition-all hover:border-gray-300 hover:bg-gray-50 hover:shadow-md"
                >
                  Saiba Mais
                </Link>
              </div>
            </div>
          </section>

          <section id="ferramentas-populares" className="py-16">
            <div className="mb-12 text-center">
              <h2 className="mb-4 text-4xl font-bold text-gray-900">Ferramentas Mais Populares</h2>
              <p className="text-xl text-gray-600">As ferramentas mais utilizadas pelos nossos usuários</p>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {popularTools.map((tool) => (
                <ToolCard key={tool.href} tool={tool} />
              ))}
            </div>
            <div className="mt-12 text-center">
              <Link
                href="#ferramentas"
                className="group inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-3 font-semibold text-white shadow-lg transition-all hover:scale-105 hover:shadow-xl"
              >
                Ver Todas as Ferramentas <ArrowRight className="h-4 w-4 group-hover:translate-x-1" />
              </Link>
            </div>
          </section>

          <section className="py-16">
            <div className="rounded-3xl border border-purple-100 bg-gradient-to-br from-purple-50 via-white to-blue-50 p-8 md:p-12">
              <div className="mb-8 text-center">
                <h2 className="mb-3 text-3xl font-bold text-gray-900">Guias e Tutoriais Completos</h2>
                <p className="text-lg text-gray-600">
                  Aprenda tudo sobre nossas ferramentas com guias detalhados e práticos
                </p>
              </div>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {guides.map(([title, description, href]) => (
                  <Link
                    key={href}
                    href={href}
                    className="group rounded-xl border border-gray-200 bg-white p-6 transition-all hover:border-purple-300 hover:shadow-lg"
                  >
                    <h3 className="mb-2 text-lg font-bold text-gray-900 group-hover:text-purple-600">
                      {title}
                    </h3>
                    <p className="mb-4 text-sm leading-relaxed text-gray-600">{description}</p>
                    <span className="inline-flex items-center gap-1 text-sm font-semibold text-purple-600">
                      Ler guia{" "}
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </Link>
                ))}
                <Link
                  href="/guia"
                  className="group flex items-center justify-center rounded-xl border-2 border-dashed border-purple-300 bg-purple-50 p-6 transition-all hover:border-purple-400 hover:bg-purple-100"
                >
                  <div className="text-center">
                    <WandSparkles className="mx-auto mb-3 h-8 w-8 text-purple-600" />
                    <h3 className="font-bold text-purple-700">Ver Todos os Guias</h3>
                  </div>
                </Link>
              </div>
            </div>
          </section>

          <section className="py-16">
            <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
              {stats.map(([Icon, value, label]) => (
                <div key={label} className="text-center">
                  <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-blue-100">
                    <Icon className="h-6 w-6 text-blue-600" />
                  </div>
                  <div className="text-3xl font-bold text-gray-900">{value}</div>
                  <div className="text-sm text-gray-600">{label}</div>
                </div>
              ))}
            </div>
          </section>

          <section id="ferramentas" className="py-16">
            <div className="mb-16 text-center">
              <h2 className="mb-4 text-4xl font-bold text-gray-900">Todas as Ferramentas</h2>
              <p className="mx-auto max-w-2xl text-xl text-gray-600">
                Explore nossa coleção completa organizada por categoria
              </p>
            </div>
            <div className="space-y-16">
              {categories.map((category) => (
                <div key={category.slug} id={category.slug}>
                  <Link href={`/${category.slug}`} className="group mb-8 flex items-center gap-2">
                    <h3 className="text-3xl font-bold text-gray-800">{category.title}</h3>
                    <ArrowRight className="h-6 w-6 text-gray-400 transition-transform group-hover:translate-x-2 group-hover:text-blue-600" />
                  </Link>
                  <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {category.items.map((tool) => (
                      <ToolCard key={tool.href} tool={tool} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="my-20 rounded-3xl border border-blue-100 bg-gradient-to-r from-blue-50 via-white to-purple-50 py-20">
            <div className="mx-auto mb-16 max-w-5xl px-6 text-center">
              <h2 className="mb-6 text-4xl font-bold text-gray-900">Por que usar o Gera Rápido?</h2>
              <p className="mx-auto max-w-3xl text-xl text-gray-600">
                Foco na velocidade, segurança e simplicidade.
              </p>
            </div>
            <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-6 md:grid-cols-2 lg:grid-cols-4">
              {benefits.map(([Icon, color, title, description]) => (
                <div key={title} className="group text-center">
                  <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-white shadow-lg transition-shadow duration-200 group-hover:shadow-xl">
                    <Icon className={`h-8 w-8 ${color}`} />
                  </div>
                  <h3 className="mb-3 text-lg font-bold text-gray-900">{title}</h3>
                  <p className="leading-relaxed text-gray-600">{description}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
