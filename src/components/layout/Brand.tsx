import { Zap } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function Brand({ compact = false, className }: { compact?: boolean; className?: string }) {
  return (
    <Link
      href="/"
      aria-label="Gera Rápido - Página inicial"
      className={cn("group inline-flex items-center gap-3 font-bold text-foreground", className)}
    >
      <span className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-[13px] bg-gradient-to-br from-blue-600 via-indigo-600 to-fuchsia-600 text-white shadow-glow transition-transform duration-300 group-hover:-rotate-3 group-hover:scale-105">
        <span className="absolute inset-0 -translate-x-[120%] bg-gradient-to-r from-transparent via-white/35 to-transparent group-hover:animate-shimmer" />
        <Zap className="relative h-5 w-5" fill="currentColor" />
      </span>
      {compact ? null : (
        <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-fuchsia-600 bg-clip-text text-xl text-transparent">
          Gera Rápido
        </span>
      )}
    </Link>
  );
}
