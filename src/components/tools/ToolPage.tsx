import { Check, CheckCircle2, HelpCircle, Info, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { ToolCard } from "@/components/ui/ToolCard";
import { ToolSidebar } from "@/components/tools/ToolSidebar";
import { relatedTools, type Tool } from "@/content/catalog";
import { ToolModuleRenderer } from "@/modules/ToolModuleRenderer";

export function ToolPage({ tool }: { tool: Tool }) {
  const cpf = tool.href === "gerador-cpf";
  const title = cpf
    ? "Gerador de CPF Válido Online para Testes e Desenvolvimento"
    : `${tool.title} Online Grátis`;
  const subtitle = cpf
    ? "Gere CPF válido, fictício ou aleatório com validação matemática completa"
    : tool.description;

  return (
    <main>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50">
        <div className="flex">
          <ToolSidebar activeTool={tool} />
          <div className="min-w-0 flex-1 space-y-4 p-2">
            <div className="p-2 text-center lg:p-3">
              <h1 className="text-3xl font-bold">{title}</h1>
              <h2 className="mt-1 text-base font-normal text-muted-foreground sm:text-lg">{subtitle}</h2>
            </div>

            <section className="mx-auto max-w-4xl px-4">
              <p className="leading-relaxed text-muted-foreground">
                {cpf
                  ? "O Gerador de CPF é uma ferramenta essencial para desenvolvedores, testadores e estudantes que precisam de números de CPF válidos para testes, simulações e desenvolvimento de software."
                  : `${tool.description}. Utilize esta ferramenta gratuitamente para agilizar testes, estudos e tarefas do dia a dia.`}
              </p>
            </section>

            <div className="flex justify-center">
              <div className="flex w-full flex-col items-center gap-6 px-4 sm:gap-8 sm:px-6 lg:px-8">
                <ToolModuleRenderer tool={tool} />
              </div>
            </div>

            <a
              href="https://fabramoney.com.br"
              target="_blank"
              rel="noreferrer sponsored"
              className="mx-auto flex h-[42px] w-full max-w-4xl items-center justify-center rounded-lg border border-emerald-200 bg-emerald-50/40 px-4 text-sm font-medium text-emerald-700 transition hover:bg-emerald-50"
            >
              Organize suas finanças com o FabraMoney&nbsp; <strong>Conhecer →</strong>
            </a>

            <div className="space-y-16 rounded-3xl bg-slate-50 p-8 lg:p-12">
              <section>
                <SectionTitle
                  icon={CheckCircle2}
                  title="Como Usar"
                  description="Siga estes passos simples para usar a ferramenta"
                />
                <div className="mt-10 grid gap-4 md:grid-cols-4">
                  {[
                    [
                      "1",
                      cpf ? "Escolha a quantidade" : "Informe os dados",
                      "Preencha os campos necessários para iniciar."
                    ],
                    ["2", "Configure", "Ajuste as opções de acordo com o resultado desejado."],
                    ["3", "Execute", "Clique no botão principal e aguarde o resultado instantâneo."],
                    ["4", "Copie ou baixe", "Use o resultado no seu projeto, teste ou atividade."]
                  ].map(([number, heading, description]) => (
                    <article
                      key={number}
                      className="rounded-xl border border-blue-100 bg-gradient-to-b from-blue-50 to-white p-6 text-center shadow-card"
                    >
                      <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 text-lg font-bold text-white shadow-lg shadow-blue-200">
                        {number}
                      </span>
                      <h3 className="mt-5 font-semibold">{heading}</h3>
                      <p className="mt-2 text-sm leading-6 text-muted-foreground">{description}</p>
                    </article>
                  ))}
                </div>
              </section>
            </div>

            <div className="space-y-16 rounded-3xl bg-slate-50 p-8 lg:p-12">
              <section>
                <SectionTitle icon={Info} title={`Sobre ${tool.title}`} description={tool.description} />
                <div className="mt-8 rounded-xl border border-border bg-white p-6 leading-7 text-muted-foreground shadow-card sm:p-8">
                  <p>
                    O {tool.title} foi criado para oferecer resultados rápidos e confiáveis em uma interface
                    simples. A ferramenta funciona diretamente no navegador e não exige criação de conta.
                  </p>
                  <p className="mt-4">
                    Os resultados devem ser utilizados de forma responsável, especialmente quando envolverem
                    dados fictícios, simulações financeiras ou documentos gerados para desenvolvimento e
                    testes.
                  </p>
                  <h3 className="mt-7 font-semibold text-foreground">Principais recursos:</h3>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    {[
                      "Processamento rápido",
                      "Interface moderna e responsiva",
                      "Uso gratuito e sem cadastro",
                      "Privacidade e processamento local",
                      "Cópia fácil dos resultados",
                      "Compatível com celulares e computadores"
                    ].map((resource) => (
                      <span key={resource} className="flex items-center gap-2 text-sm">
                        <Check className="h-4 w-4 text-emerald-500" /> {resource}
                      </span>
                    ))}
                  </div>
                </div>
              </section>
            </div>

            <section className="space-y-10 rounded-3xl border border-blue-100 bg-white p-8 lg:p-12">
              <SectionTitle
                icon={HelpCircle}
                title="Perguntas Frequentes"
                description="Encontre respostas para as dúvidas mais comuns"
              />
              <div className="space-y-3">
                {[
                  [
                    `O que é ${tool.title}?`,
                    `${tool.title} é uma ferramenta online gratuita que ${tool.description.toLowerCase()}.`
                  ],
                  [
                    "A ferramenta é gratuita?",
                    "Sim. Você pode utilizar a ferramenta quantas vezes quiser, sem cadastro e sem pagamento."
                  ],
                  [
                    "Meus dados ficam salvos?",
                    "Não. Os dados são processados localmente sempre que possível e não são armazenados pelo Gera Rápido."
                  ],
                  [
                    "Posso usar no celular?",
                    "Sim. Todo o projeto é responsivo e funciona em celulares, tablets e computadores."
                  ],
                  [
                    "Os resultados são confiáveis?",
                    "Os cálculos e validações seguem os algoritmos correspondentes, mas resultados fictícios devem ser usados apenas para testes."
                  ]
                ].map(([question, answer]) => (
                  <details
                    key={question}
                    className="group rounded-xl border border-border bg-white px-5 py-4 shadow-sm open:border-blue-200"
                  >
                    <summary className="cursor-pointer list-none font-semibold marker:hidden">
                      {question}
                    </summary>
                    <p className="mt-3 border-t border-border pt-3 text-sm leading-6 text-muted-foreground">
                      {answer}
                    </p>
                  </details>
                ))}
              </div>
            </section>

            <section className="mx-auto max-w-6xl space-y-8 px-4 py-12">
              <SectionTitle
                icon={ShieldCheck}
                title="Ferramentas Relacionadas"
                description={`Outras ferramentas úteis, a começar pela categoria ${tool.category}`}
              />
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {relatedTools(tool).map((related) => (
                  <ToolCard key={related.href} tool={related} />
                ))}
              </div>
              <div className="text-center">
                <Link
                  href={`/${tool.categorySlug}`}
                  className="font-semibold text-blue-600 hover:text-blue-700"
                >
                  Ver todas as ferramentas de {tool.category} →
                </Link>
              </div>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}

function SectionTitle({
  icon: Icon,
  title,
  description
}: {
  icon: typeof CheckCircle2;
  title: string;
  description: string;
}) {
  return (
    <div className="text-center">
      <h2 className="inline-flex items-center gap-3 text-2xl font-bold sm:text-3xl">
        <Icon className="h-7 w-7 text-blue-600" /> {title}
      </h2>
      <p className="mt-3 text-muted-foreground">{description}</p>
    </div>
  );
}
