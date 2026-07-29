export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function stripAccents(value: string) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

export function normalizeSearch(value: string) {
  return stripAccents(value).toLowerCase().trim();
}

export function formatPath(href: string) {
  return href.startsWith("/") ? href : `/${href}`;
}
