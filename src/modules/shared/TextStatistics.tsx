"use client";

import { AlignLeft, BookOpen, FileText, Hash, type LucideIcon, Pilcrow, Rows3 } from "lucide-react";
import { useMemo, useState } from "react";
import type { Tool } from "@/content/catalog";
import { ToolPanel } from "@/modules/shared/ToolPanel";

export type TextStatisticsVariant = "words" | "characters" | "lines";

type TextStatisticsProps = {
  tool: Tool;
  variant: TextStatisticsVariant;
  label: string;
  placeholder: string;
  statisticsLabel: string;
};

export function TextStatistics({ tool, variant, label, placeholder, statisticsLabel }: TextStatisticsProps) {
  const [text, setText] = useState("");
  const stats = useMemo(() => calculateTextStatistics(text), [text]);

  const cards: Array<[LucideIcon, string, string | number]> =
    variant === "lines"
      ? [
          [Rows3, "Total de linhas", stats.lines],
          [AlignLeft, "Linhas com conteúdo", stats.nonEmptyLines],
          [Pilcrow, "Linhas em branco", stats.blankLines],
          [Hash, "Linhas únicas", stats.uniqueLines],
          [FileText, "Linhas duplicadas", stats.duplicateLines]
        ]
      : [
          [FileText, "Palavras", stats.words],
          [Hash, "Caracteres", stats.characters],
          [Hash, "Sem espaços", stats.charactersWithoutSpaces],
          [Pilcrow, "Sentenças", stats.sentences],
          [AlignLeft, "Parágrafos", stats.paragraphs],
          [BookOpen, "Tempo de leitura", `${stats.readingMinutes} min`]
        ];

  return (
    <ToolPanel tool={tool}>
      <label className="block text-sm font-medium">
        {label}
        <textarea
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder={placeholder}
          className="mt-2 min-h-64 w-full resize-y rounded-lg border border-input bg-white p-4 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
        />
      </label>
      <div>
        <p className="mb-3 text-sm font-semibold">{statisticsLabel}</p>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {cards.map(([Icon, cardLabel, value]) => (
            <div
              key={String(cardLabel)}
              className="rounded-lg border border-blue-100 bg-blue-50/60 p-4 text-center"
            >
              <Icon className="mx-auto h-5 w-5 text-blue-600" />
              <p className="mt-2 text-2xl font-bold text-slate-900">{value}</p>
              <p className="mt-1 text-xs text-muted-foreground">{cardLabel}</p>
            </div>
          ))}
        </div>
      </div>
    </ToolPanel>
  );
}

export function calculateTextStatistics(text: string) {
  const words = text.match(/[\p{L}\p{N}]+(?:[’'-][\p{L}\p{N}]+)*/gu) ?? [];
  const lines = text ? text.split(/\r?\n/) : [];
  const nonEmptyLines = lines.filter((line) => line.trim().length > 0);
  const normalizedLines = nonEmptyLines.map((line) => line.trim());
  const uniqueLines = new Set(normalizedLines);
  const sentences = text.trim()
    ? text
        .split(/[.!?]+(?:\s+|$)/)
        .map((sentence) => sentence.trim())
        .filter(Boolean).length
    : 0;
  const paragraphs = text.trim()
    ? text
        .split(/\n\s*\n/)
        .map((paragraph) => paragraph.trim())
        .filter(Boolean).length
    : 0;

  return {
    words: words.length,
    characters: text.length,
    charactersWithoutSpaces: text.replace(/\s/g, "").length,
    sentences,
    paragraphs,
    readingMinutes: words.length === 0 ? 0 : Math.max(1, Math.ceil(words.length / 200)),
    lines: lines.length,
    nonEmptyLines: nonEmptyLines.length,
    blankLines: lines.length - nonEmptyLines.length,
    uniqueLines: uniqueLines.size,
    duplicateLines: normalizedLines.length - uniqueLines.size
  };
}
