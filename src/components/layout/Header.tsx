"use client";

import { ChevronDown, Menu, Search, X } from "lucide-react";
import { AnimatePresence, m } from "motion/react";
import Link from "next/link";
import { useState } from "react";
import { Brand } from "@/components/layout/Brand";
import { useSearch } from "@/components/layout/SearchPalette";
import { categories, type Category } from "@/content/catalog";
import { getToolIcon } from "@/lib/tool-icons";
import { formatPath } from "@/lib/utils";

const primaryNavigation = categories.slice(0, 5);
const moreNavigation = categories.slice(5);

function Dropdown({ category }: { category: Category }) {
  return (
    <div className="w-[300px] overflow-hidden rounded-xl border border-border bg-card p-2 shadow-xl">
      <div className="mb-1 flex items-center justify-between border-b border-border px-2 pb-2 pt-1">
        <span className="text-sm font-semibold">{category.title}</span>
        <span className="rounded-full bg-muted px-2 py-0.5 text-xs text-muted-foreground">
          {category.items.length}
        </span>
      </div>
      <div className="max-h-[58vh] overflow-y-auto py-1">
        {category.items.slice(0, 12).map((tool) => {
          const Icon = getToolIcon(tool.href, category.title);
          return (
            <Link
              key={tool.href}
              href={formatPath(tool.href)}
              className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm transition hover:bg-blue-50 hover:text-blue-700"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-md bg-slate-100 text-slate-600">
                <Icon className="h-4 w-4" />
              </span>
              <span className="truncate font-medium">{tool.title}</span>
            </Link>
          );
        })}
      </div>
      <Link
        href={`/${category.slug}`}
        className="mt-1 block rounded-lg border-t border-border px-3 py-2.5 text-center text-sm font-semibold text-blue-600 transition hover:bg-blue-50"
      >
        Ver todos os {category.title}
      </Link>
    </div>
  );
}

export function Header() {
  const { openSearch } = useSearch();
  const [active, setActive] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-white/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-[1840px] items-center px-5 lg:px-10">
        <Brand />

        <nav aria-label="Navegacao principal" className="mx-auto hidden items-center gap-1 lg:flex">
          {primaryNavigation.map((category) => (
            <div
              key={category.slug}
              className="relative"
              onMouseEnter={() => setActive(category.slug)}
              onMouseLeave={() => setActive(null)}
            >
              <button
                type="button"
                onClick={() => setActive((value) => (value === category.slug ? null : category.slug))}
                className="inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 hover:text-blue-600"
              >
                {category.title}
                <ChevronDown
                  className={`h-3.5 w-3.5 transition ${active === category.slug ? "rotate-180" : ""}`}
                />
              </button>
              <AnimatePresence>
                {active === category.slug ? (
                  <m.div
                    className="absolute left-1/2 top-full z-20 -translate-x-1/2 pt-2"
                    initial={{ opacity: 0, y: -6, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -4, scale: 0.98 }}
                    transition={{ duration: 0.16 }}
                  >
                    <Dropdown category={category} />
                  </m.div>
                ) : null}
              </AnimatePresence>
            </div>
          ))}
          <div
            className="relative"
            onMouseEnter={() => setActive("more")}
            onMouseLeave={() => setActive(null)}
          >
            <button
              type="button"
              onClick={() => setActive((value) => (value === "more" ? null : "more"))}
              className="inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 hover:text-blue-600"
            >
              Mais{" "}
              <ChevronDown className={`h-3.5 w-3.5 transition ${active === "more" ? "rotate-180" : ""}`} />
            </button>
            <AnimatePresence>
              {active === "more" ? (
                <m.div
                  className="absolute right-0 top-full z-20 pt-2"
                  initial={{ opacity: 0, y: -6, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -4, scale: 0.98 }}
                >
                  <div className="w-64 rounded-xl border border-border bg-card p-2 shadow-xl">
                    {moreNavigation.map((category) => (
                      <Link
                        key={category.slug}
                        href={`/${category.slug}`}
                        className="flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition hover:bg-blue-50 hover:text-blue-700"
                      >
                        {category.title}
                        <span className="text-xs text-muted-foreground">{category.items.length}</span>
                      </Link>
                    ))}
                  </div>
                </m.div>
              ) : null}
            </AnimatePresence>
          </div>
        </nav>

        <div className="ml-auto flex items-center gap-1 lg:ml-0">
          <button
            type="button"
            onClick={openSearch}
            aria-label="Buscar ferramentas (Ctrl+K)"
            className="rounded-lg p-2.5 text-slate-700 transition hover:bg-slate-100 hover:text-blue-600"
          >
            <Search className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((value) => !value)}
            aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
            className="rounded-lg p-2.5 text-slate-700 transition hover:bg-slate-100 lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen ? (
          <m.nav
            className="max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-border bg-white px-5 py-4 lg:hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
          >
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                openSearch();
              }}
              className="mb-3 flex w-full items-center gap-2 rounded-lg bg-slate-50 px-3 py-3 text-left text-sm text-muted-foreground"
            >
              <Search className="h-4 w-4" /> Buscar ferramentas...
            </button>
            <div className="grid gap-1 sm:grid-cols-2">
              {categories.map((category) => (
                <Link
                  key={category.slug}
                  href={`/${category.slug}`}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between rounded-lg px-3 py-2.5 font-medium hover:bg-blue-50 hover:text-blue-700"
                >
                  {category.title}
                  <span className="text-xs text-muted-foreground">{category.items.length}</span>
                </Link>
              ))}
            </div>
          </m.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
