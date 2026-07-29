"use client";

import { useState } from "react";
import { testRegex } from "@/lib/validators";
import { ClearButton, Field, TextArea, TextInput } from "@/modules/shared/ConverterControls";
import { PrimaryButton } from "@/modules/shared/PrimaryButton";
import { ValidationResult } from "@/modules/shared/SimpleValidator";
import { ToolPanel } from "@/modules/shared/ToolPanel";
import type { ToolModuleProps, ToolModuleStatus } from "@/modules/types";

export const toolSlug = "validador-regex";
export const moduleStatus: ToolModuleStatus = "pending";

const flagOptions = [
  ["g", "Global (g)"],
  ["i", "Ignore Case (i)"],
  ["m", "Multiline (m)"],
  ["s", "Dot All (s)"],
  ["u", "Unicode (u)"],
  ["y", "Sticky (y)"]
] as const;
const examples = [
  { label: "Email", pattern: "[\\w.+-]+@[\\w.-]+\\.[A-Za-z]{2,}", text: "contato@exemplo.com" },
  { label: "Telefone BR", pattern: "\\(?\\d{2}\\)?\\s?9?\\d{4}-?\\d{4}", text: "(11) 99999-9999" },
  { label: "CPF", pattern: "\\d{3}\\.\\d{3}\\.\\d{3}-\\d{2}", text: "123.456.789-09" },
  { label: "URL", pattern: "https?://[^\\s]+", text: "Acesse https://gerarapido.com.br" },
  { label: "Data BR", pattern: "\\d{2}/\\d{2}/\\d{4}", text: "28/07/2026" }
];

export default function ValidadorRegex({ tool }: ToolModuleProps) {
  const [pattern, setPattern] = useState("");
  const [flags, setFlags] = useState("g");
  const [sample, setSample] = useState("");
  const [result, setResult] = useState<{
    matches: Array<{ value: string; index: number }>;
    error: string;
  } | null>(null);
  const toggleFlag = (flag: string) =>
    setFlags((current) => (current.includes(flag) ? current.replace(flag, "") : current + flag));
  const test = () => {
    if (pattern.length > 500 || sample.length > 50_000) {
      setResult({ matches: [], error: "Regex ou texto acima do limite seguro." });
      return;
    }
    try {
      setResult({ matches: testRegex(pattern, flags, sample), error: "" });
    } catch (error) {
      setResult({ matches: [], error: error instanceof Error ? error.message : "Regex inválida." });
    }
  };
  const clear = () => {
    setPattern("");
    setSample("");
    setFlags("g");
    setResult(null);
  };
  return (
    <ToolPanel tool={tool}>
      <Field label="Padrão Regex">
        <TextInput
          value={pattern}
          onChange={(event) => {
            setPattern(event.target.value);
            setResult(null);
          }}
          placeholder="Digite sua expressão regular aqui..."
        />
      </Field>
      <fieldset>
        <legend className="text-sm font-medium">Flags ( {flags || "nenhuma"} )</legend>
        <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3">
          {flagOptions.map(([flag, label]) => (
            <label
              key={flag}
              className="flex items-center gap-2 rounded-lg border border-slate-200 p-3 text-sm"
            >
              <input type="checkbox" checked={flags.includes(flag)} onChange={() => toggleFlag(flag)} />
              {label}
            </label>
          ))}
        </div>
      </fieldset>
      <Field label="Texto de Teste">
        <TextArea
          value={sample}
          onChange={(event) => {
            setSample(event.target.value);
            setResult(null);
          }}
          placeholder="Digite o texto onde deseja testar a regex..."
        />
      </Field>
      <div>
        <p className="mb-2 text-sm font-medium">Exemplos Rápidos</p>
        <div className="flex flex-wrap gap-2">
          {examples.map((example) => (
            <button
              key={example.label}
              type="button"
              onClick={() => {
                setPattern(example.pattern);
                setSample(example.text);
                setResult(null);
              }}
              className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700"
            >
              {example.label}
            </button>
          ))}
        </div>
      </div>
      {result ? (
        <ValidationResult
          valid={!result.error && result.matches.length > 0}
          validText={result.matches.length + " correspondência(s) encontrada(s)"}
          invalidText={result.error || "Nenhuma correspondência encontrada"}
          details={
            result.matches.length ? (
              <ol className="space-y-1">
                {result.matches.slice(0, 100).map((match, index) => (
                  <li key={index}>
                    <code>{match.value || "(vazio)"}</code> — posição {match.index}
                  </li>
                ))}
              </ol>
            ) : null
          }
        />
      ) : null}
      <div className="grid gap-3 sm:grid-cols-2">
        <PrimaryButton disabled={!pattern} onClick={test}>
          Testar Regex
        </PrimaryButton>
        <ClearButton onClick={clear} />
      </div>
    </ToolPanel>
  );
}
