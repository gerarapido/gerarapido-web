export const AUTHOR = {
  name: "Lucas Lima",
  handle: "opZywl",
  site: "https://lucas-lima.xyz",
  siteLabel: "lucas-lima.xyz",
  github: "https://github.com/opZywl",
  organization: "https://github.com/gerarapido",
  repository: "https://github.com/gerarapido/gerarapido-web",
  license: "https://github.com/gerarapido/gerarapido-web/blob/main/LICENSE"
} as const;

export const AUTHOR_FULL = `${AUTHOR.name} (${AUTHOR.handle})`;

export const AUTHOR_CREDIT = `Desenvolvido por ${AUTHOR_FULL}`;

export const COPYRIGHT_YEAR = 2026;

export const COPYRIGHT = `© ${COPYRIGHT_YEAR} Gera Rápido · ${AUTHOR_FULL}. Todos os direitos reservados.`;

export const RIGHTS_NOTICE = `Copyright © ${COPYRIGHT_YEAR} ${AUTHOR_FULL} (${AUTHOR.site}). Todos os direitos reservados. Software proprietário: nenhuma licença de uso, cópia, modificação ou redistribuição é concedida.`;

export const LICENSE_LABEL = "Licença proprietária";
