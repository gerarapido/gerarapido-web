import { BookOpen, CheckCircle2, ShieldCheck, Zap } from "lucide-react";
import Link from "next/link";
import { popularTools } from "@/content/catalog";
import { AUTHOR, AUTHOR_FULL, RIGHTS_NOTICE } from "@/lib/author";
import { CONTACT_EMAIL } from "@/lib/site";
import { formatPath } from "@/lib/utils";

const titles: Record<string, [string, string]> = {
  sobre: ["Sobre o Gera Rápido", "Ferramentas online gratuitas, rápidas e seguras para todos."],
  "como-usar": ["Como Usar", "Encontre uma ferramenta, informe os dados e obtenha o resultado em segundos."],
  faq: ["Perguntas Frequentes", "Respostas para as principais dúvidas sobre o Gera Rápido."],
  contato: ["Entre em Contato", "Fale com a equipe do Gera Rápido."],
  privacidade: ["Política de Privacidade", "Transparência sobre como protegemos sua privacidade."],
  termos: ["Termos de Uso", "Regras para utilização responsável das ferramentas."],
  cookies: ["Política de Cookies", "Informações sobre cookies e tecnologias semelhantes."],
  guia: ["Guias e Tutoriais", "Conteúdo prático para aproveitar melhor cada ferramenta."]
};

export function ContentPage({ slug, guideTitle }: { slug: string; guideTitle?: string }) {
  const [title, description] = guideTitle
    ? [guideTitle, "Guia completo, prático e atualizado do Gera Rápido."]
    : (titles[slug] ?? ["Gera Rápido", "Ferramentas online gratuitas."]);
  return (
    <main>
      <section className="border-b border-border bg-slate-50 px-5 py-20 text-center">
        <BookOpen className="mx-auto h-10 w-10 text-blue-600" />
        <h1 className="mt-5 text-4xl font-bold tracking-tight sm:text-5xl">{title}</h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">{description}</p>
      </section>
      <article className="mx-auto max-w-4xl px-5 py-14 leading-8 text-slate-700">
        <h2 className="text-2xl font-bold text-slate-950">Tudo o que você precisa em um só lugar</h2>
        <p className="mt-5">
          O Gera Rápido reúne utilitários para gerar, validar, calcular, converter e formatar informações. As
          ferramentas foram desenvolvidas para funcionar de forma simples em celulares e computadores.
        </p>
        <div className="my-10 grid gap-4 sm:grid-cols-3">
          {[
            [Zap, "Rápido", "Resultados instantâneos."],
            [ShieldCheck, "Seguro", "Privacidade por padrão."],
            [CheckCircle2, "Gratuito", "Sem cadastro ou cobrança."]
          ].map(([Icon, heading, text]) => (
            <div key={String(heading)} className="rounded-xl border border-border bg-white p-5 shadow-card">
              <Icon className="h-6 w-6 text-blue-600" />
              <h3 className="mt-3 font-semibold text-slate-950">{String(heading)}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{String(text)}</p>
            </div>
          ))}
        </div>
        <h2 className="text-2xl font-bold text-slate-950">Como funciona</h2>
        <p className="mt-5">
          Escolha a ferramenta desejada, preencha os campos apresentados e clique no botão principal. O
          resultado é exibido imediatamente e pode ser copiado ou baixado quando aplicável.
        </p>
        <h2 className="mt-10 text-2xl font-bold text-slate-950">Ferramentas recomendadas</h2>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
          {popularTools.slice(0, 6).map((tool) => (
            <li key={tool.href}>
              <Link
                href={formatPath(tool.href)}
                className="block rounded-lg border border-border bg-slate-50 px-4 py-3 font-medium text-blue-600 hover:border-blue-300 hover:bg-blue-50"
              >
                {tool.title}
              </Link>
            </li>
          ))}
        </ul>
        {slug === "contato" ? (
          <p className="mt-10 rounded-xl bg-blue-50 p-6 text-center font-medium text-blue-700">
            {CONTACT_EMAIL}
          </p>
        ) : null}
        <section className="mt-12 rounded-xl border border-border bg-slate-50 p-6">
          <h2 className="text-xl font-bold text-slate-950">Quem desenvolve</h2>
          <p className="mt-3 text-slate-700">
            O Gera Rápido é projetado e desenvolvido por {AUTHOR_FULL}, desenvolvedor de software responsável
            pela arquitetura, pelas mais de 200 ferramentas do catálogo e pela manutenção contínua do projeto.
          </p>
          <div className="mt-5 flex flex-wrap gap-3 text-sm font-medium">
            <a
              href={AUTHOR.site}
              target="_blank"
              rel="noreferrer"
              className="rounded-lg border border-border bg-white px-4 py-2 text-blue-600 transition hover:border-blue-300 hover:bg-blue-50"
            >
              {AUTHOR.siteLabel}
            </a>
            <a
              href={AUTHOR.github}
              target="_blank"
              rel="noreferrer"
              className="rounded-lg border border-border bg-white px-4 py-2 text-blue-600 transition hover:border-blue-300 hover:bg-blue-50"
            >
              GitHub @{AUTHOR.handle}
            </a>
            <a
              href={AUTHOR.repository}
              target="_blank"
              rel="noreferrer"
              className="rounded-lg border border-border bg-white px-4 py-2 text-blue-600 transition hover:border-blue-300 hover:bg-blue-50"
            >
              Código-fonte
            </a>
          </div>
          <p className="mt-5 border-t border-border pt-4 text-sm text-muted-foreground">
            {RIGHTS_NOTICE}{" "}
            <a
              href={AUTHOR.license}
              target="_blank"
              rel="noreferrer"
              className="font-medium text-blue-600 transition hover:text-blue-700"
            >
              Ver licença
            </a>
          </p>
        </section>
      </article>
    </main>
  );
}
