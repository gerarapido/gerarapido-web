import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CategoryPage } from "@/components/tools/CategoryPage";
import { ContentPage } from "@/components/tools/ContentPage";
import { ToolPage } from "@/components/tools/ToolPage";
import { categories, getCategory, getTool, normalizeHref, tools } from "@/content/catalog";

const contentSlugs = ["sobre", "como-usar", "faq", "contato", "privacidade", "termos", "cookies", "guia"];
const guideTitles: Record<string, string> = {
  "como-gerar-cpf-valido": "Como Gerar CPF Válido",
  "como-gerar-cnpj-valido": "Como Gerar CNPJ Válido",
  "como-gerar-cartao-credito-teste": "Cartões de Crédito para Teste",
  "usos-do-qr-code-no-dia-a-dia": "Como Usar QR Code no Dia a Dia",
  "como-criar-senha-forte": "Como Criar uma Senha Forte"
};

export function generateStaticParams() {
  const toolPaths = tools.map((tool) => ({ slug: tool.href.split("/") }));
  const categoryPaths = categories.map((category) => ({ slug: [category.slug] }));
  const contentPaths = contentSlugs.map((slug) => ({ slug: [slug] }));
  const guidePaths = Object.keys(guideTitles).map((slug) => ({ slug: ["guia", slug] }));
  return [...toolPaths, ...categoryPaths, ...contentPaths, ...guidePaths];
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ slug: string[] }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const href = normalizeHref(slug);
  const tool = getTool(href);
  if (tool) return { title: tool.title, description: tool.description };
  const category = getCategory(href);
  if (category)
    return {
      title: category.title,
      description: `${category.items.length} ferramentas online gratuitas de ${category.title.toLowerCase()}.`
    };
  if (slug[0] === "guia" && slug[1]) return { title: guideTitles[slug[1]] ?? "Guia" };
  return { title: "Gera Rápido" };
}

export default async function DynamicPage({ params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params;
  const href = normalizeHref(slug);
  const tool = getTool(href);
  if (tool) return <ToolPage tool={tool} />;

  const category = getCategory(href);
  if (category) return <CategoryPage category={category} />;

  if (slug.length === 1 && contentSlugs.includes(slug[0])) return <ContentPage slug={slug[0]} />;
  if (slug[0] === "guia" && slug[1])
    return <ContentPage slug="guia" guideTitle={guideTitles[slug[1]] ?? slug[1].replace(/-/g, " ")} />;
  notFound();
}
