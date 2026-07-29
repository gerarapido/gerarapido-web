"use client";

import { ArrowDown, ArrowUp, CornerDownLeft, Search, X } from "lucide-react";
import { AnimatePresence, m } from "motion/react";
import { useRouter } from "next/navigation";
import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState
} from "react";
import { popularTools, tools } from "@/content/catalog";
import { getToolIcon } from "@/lib/tool-icons";
import { formatPath, normalizeSearch } from "@/lib/utils";

type SearchContextValue = {
  openSearch: () => void;
  closeSearch: () => void;
};

const SearchContext = createContext<SearchContextValue | null>(null);

export function useSearch() {
  const value = useContext(SearchContext);
  if (!value) throw new Error("useSearch must be used inside SearchProvider");
  return value;
}

export function SearchProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const openSearch = useCallback(() => setOpen(true), []);
  const closeSearch = useCallback(() => setOpen(false), []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen(true);
      }
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <SearchContext.Provider value={{ openSearch, closeSearch }}>
      {children}
      <SearchPalette open={open} onClose={closeSearch} />
    </SearchContext.Provider>
  );
}

function SearchPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);

  const results = useMemo(() => {
    const normalized = normalizeSearch(query);
    if (!normalized) return popularTools.slice(0, 8);
    return tools
      .filter((tool) =>
        normalizeSearch(`${tool.title} ${tool.description} ${tool.category}`).includes(normalized)
      )
      .slice(0, 10);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const frame = window.requestAnimationFrame(() => inputRef.current?.focus());
    return () => window.cancelAnimationFrame(frame);
  }, [open]);

  const navigate = useCallback(
    (href: string) => {
      onClose();
      router.push(formatPath(href));
    },
    [onClose, router]
  );

  const onInputKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setSelected((value) => (value + 1) % Math.max(results.length, 1));
    }
    if (event.key === "ArrowUp") {
      event.preventDefault();
      setSelected((value) => (value - 1 + Math.max(results.length, 1)) % Math.max(results.length, 1));
    }
    if (event.key === "Enter" && results[selected]) {
      event.preventDefault();
      navigate(results[selected].href);
    }
  };

  return (
    <AnimatePresence>
      {open ? (
        <m.div
          className="fixed inset-0 z-[100] flex items-start justify-center bg-slate-950/55 px-4 pt-[10vh] backdrop-blur-[3px]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
        >
          <m.div
            role="dialog"
            aria-modal="true"
            aria-label="Buscar ferramentas"
            className="w-full max-w-[670px] overflow-hidden rounded-xl border border-border bg-card shadow-2xl"
            initial={{ opacity: 0, y: -18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.2, 0.75, 0.25, 1] }}
          >
            <div className="flex h-14 items-center gap-3 border-b border-border px-4">
              <Search className="h-5 w-5 text-muted-foreground" />
              <input
                ref={inputRef}
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setSelected(0);
                }}
                onKeyDown={onInputKeyDown}
                placeholder="Buscar ferramentas..."
                aria-label="Buscar ferramentas..."
                className="h-full flex-1 bg-transparent text-[16px] outline-none placeholder:text-muted-foreground"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Fechar busca"
                className="rounded-md p-1.5 text-muted-foreground transition hover:bg-muted hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-[390px] overflow-y-auto px-2 py-3">
              <p className="px-2 pb-2 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                {query ? `${results.length} resultados` : "Ferramentas populares"}
              </p>
              {results.length ? (
                <div className="space-y-1">
                  {results.map((tool, index) => {
                    const Icon = getToolIcon(tool.href, tool.category);
                    return (
                      <button
                        type="button"
                        key={tool.href}
                        onClick={() => navigate(tool.href)}
                        onMouseEnter={() => setSelected(index)}
                        className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition ${
                          selected === index ? "bg-blue-50 text-blue-700" : "hover:bg-muted"
                        }`}
                      >
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-slate-100 text-slate-600">
                          <Icon className="h-4 w-4" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-sm font-semibold">{tool.title}</span>
                          <span className="block truncate text-xs text-muted-foreground">
                            {tool.description}
                          </span>
                        </span>
                        <span className="hidden text-xs text-muted-foreground sm:block">{tool.category}</span>
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div className="px-4 py-12 text-center text-sm text-muted-foreground">
                  Nenhuma ferramenta encontrada.
                </div>
              )}
            </div>

            <div className="flex items-center gap-4 border-t border-border bg-slate-50 px-4 py-2 text-[11px] text-muted-foreground">
              <span className="inline-flex items-center gap-1">
                <ArrowUp className="h-3 w-3" />
                <ArrowDown className="h-3 w-3" /> navegar
              </span>
              <span className="inline-flex items-center gap-1">
                <CornerDownLeft className="h-3 w-3" /> selecionar
              </span>
              <span className="ml-auto">esc fechar</span>
            </div>
          </m.div>
        </m.div>
      ) : null}
    </AnimatePresence>
  );
}
