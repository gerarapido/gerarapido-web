import catalogData from "@/content/catalog.generated.json";

export type Tool = {
  title: string;
  href: string;
  description: string;
  category: string;
  categorySlug: string;
};

export type Category = {
  title: string;
  slug: string;
  items: Tool[];
};

export const categorySlugs: Record<string, string> = {
  Geradores: "geradores",
  Validadores: "validadores",
  Contadores: "contadores",
  Conversores: "conversores",
  Calculadoras: "calculadoras",
  Formatadores: "formatadores",
  "Ferramentas PDF": "ferramentas-pdf",
  Utilidades: "utilidades",
  Planilhas: "planilhas"
};

export const categories: Category[] = catalogData.map((category) => {
  const slug = categorySlugs[category.title];
  return {
    title: category.title,
    slug,
    items: category.items.map((item) => ({ ...item, category: category.title, categorySlug: slug }))
  };
});

export const tools = categories.flatMap((category) => category.items);
export const toolsByHref = new Map(tools.map((tool) => [tool.href, tool]));
export const categoriesBySlug = new Map(categories.map((category) => [category.slug, category]));

export const popularToolHrefs = [
  "gerador-cpf",
  "gerador-cnpj",
  "validador-cpf",
  "validador-cnpj",
  "gerador-qrcode",
  "gerador-senha",
  "calculadora-imc",
  "conversor-base64",
  "validador-email"
] as const;

export const popularTools = popularToolHrefs
  .map((href) => toolsByHref.get(href))
  .filter((tool): tool is Tool => Boolean(tool));

export function normalizeHref(parts: string[]) {
  return parts.map((part) => decodeURIComponent(part)).join("/");
}

export function getTool(href: string) {
  return toolsByHref.get(href);
}

export function getCategory(slug: string) {
  return categoriesBySlug.get(slug);
}

export function relatedTools(tool: Tool, count = 6) {
  return (
    categoriesBySlug
      .get(tool.categorySlug)
      ?.items.filter((item) => item.href !== tool.href)
      .slice(0, count) ?? []
  );
}
