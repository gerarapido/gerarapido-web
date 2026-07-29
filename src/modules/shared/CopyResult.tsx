"use client";

import { Check, Clipboard } from "lucide-react";
import { m } from "motion/react";
import { useState } from "react";

export function CopyResult({ value }: { value: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    await navigator.clipboard.writeText(value);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <m.div
      key={value}
      initial={{ opacity: 0, y: 8, scale: 0.99 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      className="relative rounded-lg bg-slate-800 p-4 text-white sm:p-5"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
        <span className="break-all text-xl font-semibold tracking-wider sm:text-2xl">{value}</span>
        <button
          type="button"
          onClick={copy}
          className="inline-flex h-8 w-full shrink-0 items-center justify-center rounded-md border border-slate-600 bg-slate-700 px-3 text-sm font-medium text-white transition hover:bg-slate-600 sm:w-28"
        >
          {copied ? (
            <Check className="mr-2 h-4 w-4 text-emerald-300" />
          ) : (
            <Clipboard className="mr-2 h-4 w-4" />
          )}
          {copied ? "Copiado!" : "Copiar"}
        </button>
      </div>
    </m.div>
  );
}
