import Link from "next/link";
import { categories, type Tool } from "@/content/catalog";
import { getToolIcon } from "@/lib/tool-icons";
import { formatPath } from "@/lib/utils";

export function ToolSidebar({ activeTool }: { activeTool: Tool }) {
  return (
    <aside className="hidden w-80 shrink-0 lg:block">
      <nav
        aria-label="Todas as ferramentas"
        className="sticky top-16 h-[calc(100vh-4rem)] space-y-5 overflow-y-auto border-r border-border bg-white p-4"
      >
        {categories.map((category) => (
          <section key={category.slug}>
            <Link
              href={`/${category.slug}`}
              className="block rounded-lg bg-blue-50 px-3 py-2 text-sm font-semibold text-blue-600"
            >
              {category.title}
            </Link>
            <div className="mt-2 space-y-1">
              {category.items.map((tool) => {
                const Icon = getToolIcon(tool.href, tool.category);
                const active = tool.href === activeTool.href;
                return (
                  <Link
                    key={tool.href}
                    href={formatPath(tool.href)}
                    className={`relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${active ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md" : "text-slate-700 hover:bg-slate-50 hover:text-blue-600"}`}
                  >
                    {active ? <span className="absolute -left-4 h-8 w-1 rounded-r-full bg-blue-600" /> : null}
                    <Icon className={`h-4 w-4 shrink-0 ${active ? "text-white" : "text-slate-400"}`} />
                    <span className="truncate">{tool.title}</span>
                  </Link>
                );
              })}
            </div>
          </section>
        ))}
      </nav>
    </aside>
  );
}
