import { AtSign, Code2, Globe, Mail, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { Brand } from "@/components/layout/Brand";
import { categories } from "@/content/catalog";
import { AUTHOR, AUTHOR_CREDIT, COPYRIGHT, LICENSE_LABEL } from "@/lib/author";
import { CONTACT_EMAIL } from "@/lib/site";
import { formatPath } from "@/lib/utils";

const helpLinks = [
  ["Guias e Tutoriais", "/guia"],
  ["Como Usar", "/como-usar"],
  ["Perguntas Frequentes", "/faq"],
  ["Contato", "/contato"],
  ["Sobre Nós", "/sobre"]
] as const;

const socialLinks: Array<{ icon: LucideIcon; href: string; label: string }> = [
  { icon: Code2, href: AUTHOR.repository, label: "GitHub" },
  { icon: Globe, href: AUTHOR.site, label: `Site de ${AUTHOR.name}` },
  { icon: AtSign, href: "https://twitter.com/gerarapido", label: "Twitter" },
  { icon: Mail, href: `mailto:${CONTACT_EMAIL}`, label: "Email" }
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-slate-50/80">
      <div className="mx-auto max-w-[1440px] px-5 py-14 lg:px-8">
        <div className="grid gap-10 border-b border-border pb-12 md:grid-cols-2 xl:grid-cols-[1.4fr_repeat(5,1fr)]">
          <div>
            <Brand />
            <p className="mt-5 max-w-sm text-sm leading-6 text-muted-foreground">
              Ferramentas online gratuitas e práticas. Gere, valide e converta dados de forma rápida, segura e
              sem cadastro.
            </p>
            <p className="mt-4 text-sm text-muted-foreground">
              {AUTHOR_CREDIT}{" "}
              <a
                href={AUTHOR.site}
                target="_blank"
                rel="noreferrer"
                className="font-medium text-blue-600 transition hover:text-blue-700"
              >
                {AUTHOR.siteLabel}
              </a>
            </p>
            <div className="mt-5 flex gap-2">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-white text-slate-600 transition hover:border-blue-200 hover:text-blue-600"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {categories.slice(0, 5).map((category) => (
            <div key={category.slug}>
              <h3 className="text-sm font-semibold">{category.title}</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
                {category.items.slice(0, 4).map((tool) => (
                  <li key={tool.href}>
                    <Link href={formatPath(tool.href)} className="transition hover:text-blue-600">
                      {tool.title}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href={`/${category.slug}`} className="font-medium text-blue-600 hover:text-blue-700">
                    Ver todas →
                  </Link>
                </li>
              </ul>
            </div>
          ))}
        </div>

        <div className="grid gap-8 border-b border-border py-10 sm:grid-cols-2 lg:grid-cols-4">
          {categories.slice(5).map((category) => (
            <div key={category.slug}>
              <h3 className="text-sm font-semibold">{category.title}</h3>
              <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                {category.items.slice(0, 4).map((tool) => (
                  <li key={tool.href}>
                    <Link href={formatPath(tool.href)} className="transition hover:text-blue-600">
                      {tool.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <h3 className="text-sm font-semibold">Ajuda</h3>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              {helpLinks.map(([label, href]) => (
                <li key={href}>
                  <Link href={href} className="transition hover:text-blue-600">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-3 pt-7 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            {COPYRIGHT}{" "}
            <a
              href={AUTHOR.github}
              target="_blank"
              rel="noreferrer"
              className="font-medium text-blue-600 transition hover:text-blue-700"
            >
              @{AUTHOR.handle}
            </a>
          </p>
          <div className="flex gap-5">
            <a href={AUTHOR.license} target="_blank" rel="noreferrer" className="hover:text-blue-600">
              {LICENSE_LABEL}
            </a>
            <Link href="/privacidade" className="hover:text-blue-600">
              Política de Privacidade
            </Link>
            <Link href="/termos" className="hover:text-blue-600">
              Termos de Uso
            </Link>
            <Link href="/cookies" className="hover:text-blue-600">
              Cookies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
