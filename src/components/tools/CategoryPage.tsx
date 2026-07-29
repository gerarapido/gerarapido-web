import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { ToolCard } from "@/components/ui/ToolCard";
import type { Category } from "@/content/catalog";

export function CategoryPage({ category }: { category: Category }) {
  return (
    <main>
      <section className="relative overflow-hidden border-b border-border bg-slate-50 px-5 py-20 text-center">
        <div className="absolute left-1/2 top-0 h-72 w-[720px] -translate-x-1/2 rounded-full bg-gradient-to-r from-blue-200/35 via-violet-200/30 to-fuchsia-200/30 blur-3xl" />
        <div className="relative mx-auto max-w-3xl">
          <p className="text-sm font-semibold text-blue-600">Gera Rápido</p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">{category.title}</h1>
          <p className="mt-5 text-lg leading-8 text-muted-foreground">
            Explore {category.items.length} ferramentas gratuitas de {category.title.toLowerCase()}, prontas
            para usar.
          </p>
          <Link
            href="/#ferramentas"
            className="mt-7 inline-flex items-center gap-2 font-semibold text-blue-600"
          >
            Ver todas as categorias <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
      <section className="mx-auto max-w-[1500px] px-5 py-16 lg:px-8">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {category.items.map((tool) => (
            <ToolCard key={tool.href} tool={tool} />
          ))}
        </div>
      </section>
    </main>
  );
}
