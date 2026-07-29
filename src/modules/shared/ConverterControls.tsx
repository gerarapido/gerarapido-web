"use client";

import { Check, Clipboard, RotateCcw } from "lucide-react";
import {
  useState,
  type InputHTMLAttributes,
  type ReactNode,
  type SelectHTMLAttributes,
  type TextareaHTMLAttributes
} from "react";

export const fieldClass =
  "mt-2 w-full rounded-lg border border-input bg-white px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100";

export function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block text-sm font-medium text-slate-800">
      {label}
      {children}
    </label>
  );
}

export function TextInput(props: InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={fieldClass + (props.className ? " " + props.className : "")} />;
}

export function TextArea(props: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      {...props}
      className={fieldClass + " min-h-44 resize-y font-mono" + (props.className ? " " + props.className : "")}
    />
  );
}

export function SelectInput(props: SelectHTMLAttributes<HTMLSelectElement>) {
  return <select {...props} className={fieldClass + (props.className ? " " + props.className : "")} />;
}

export function SegmentedControl<T extends string>({
  value,
  options,
  onChange,
  ariaLabel
}: {
  value: T;
  options: ReadonlyArray<{ value: T; label: string }>;
  onChange: (value: T) => void;
  ariaLabel: string;
}) {
  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className="grid overflow-hidden rounded-lg border border-slate-200 bg-slate-100 p-1"
      style={{ gridTemplateColumns: "repeat(" + options.length + ", minmax(0, 1fr))" }}
    >
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={value === option.value}
          onClick={() => onChange(option.value)}
          className={
            "rounded-md px-3 py-2 text-sm font-medium transition " +
            (value === option.value
              ? "bg-white text-blue-700 shadow-sm"
              : "text-slate-600 hover:text-slate-900")
          }
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

export function ResultArea({
  label,
  value,
  error,
  minHeight = "min-h-36"
}: {
  label: string;
  value: string;
  error?: string;
  minHeight?: string;
}) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    if (!value) return;
    await navigator.clipboard.writeText(value);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1400);
  };

  return (
    <div>
      <div className="mb-2 flex items-center justify-between gap-3">
        <p className="text-sm font-medium text-slate-800">{label}</p>
        <button
          type="button"
          onClick={copy}
          disabled={!value}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 disabled:opacity-40"
        >
          {copied ? <Check className="h-4 w-4" /> : <Clipboard className="h-4 w-4" />}
          {copied ? "Copiado!" : "Copiar"}
        </button>
      </div>
      <pre
        aria-live="polite"
        className={
          minHeight +
          " whitespace-pre-wrap break-words rounded-lg border p-4 text-sm " +
          (error ? "border-red-200 bg-red-50 text-red-700" : "border-slate-200 bg-slate-50 text-slate-800")
        }
      >
        {error || value || "O resultado aparecerá aqui..."}
      </pre>
    </div>
  );
}

export function ClearButton({ onClick, label = "Limpar" }: { onClick: () => void; label?: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-md border border-slate-200 bg-white px-5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 sm:h-14"
    >
      <RotateCcw className="h-4 w-4" />
      {label}
    </button>
  );
}
