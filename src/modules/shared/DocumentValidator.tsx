"use client";

import { CheckCircle2, ListChecks, ShieldCheck, XCircle } from "lucide-react";
import { useMemo, useState } from "react";
import type { Tool } from "@/content/catalog";
import { PrimaryButton } from "@/modules/shared/PrimaryButton";
import { ToolPanel } from "@/modules/shared/ToolPanel";

type DocumentValidatorProps = {
  tool: Tool;
  label: string;
  placeholder: string;
  validate: (value: string) => boolean;
  individualTab: string;
  batchTab: string;
  buttonLabel?: string;
  batchLabel?: string;
  inputType?: "text" | "email";
};

export function DocumentValidator({
  tool,
  label,
  placeholder,
  validate,
  individualTab,
  batchTab,
  buttonLabel,
  batchLabel,
  inputType = "text"
}: DocumentValidatorProps) {
  const [mode, setMode] = useState<"individual" | "batch">("individual");
  const [value, setValue] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const batchValues = useMemo(
    () =>
      value
        .split(/[\n,;]+/)
        .map((item) => item.trim())
        .filter(Boolean),
    [value]
  );
  const valid =
    mode === "individual" ? validate(value) : batchValues.length > 0 && batchValues.every(validate);

  const changeMode = (nextMode: "individual" | "batch") => {
    setMode(nextMode);
    setValue("");
    setSubmitted(false);
  };

  return (
    <ToolPanel tool={tool}>
      <div className="grid grid-cols-2 rounded-lg bg-slate-100 p-1">
        {[
          { tabMode: "individual", text: individualTab, Icon: ShieldCheck },
          { tabMode: "batch", text: batchTab, Icon: ListChecks }
        ].map(({ tabMode, text, Icon }) => (
          <button
            key={String(tabMode)}
            type="button"
            onClick={() => changeMode(tabMode as "individual" | "batch")}
            className={`inline-flex h-10 items-center justify-center gap-2 rounded-md text-sm font-semibold transition ${mode === tabMode ? "bg-white text-blue-600 shadow-sm" : "text-slate-600 hover:text-slate-900"}`}
          >
            <Icon className="h-4 w-4" /> {text}
          </button>
        ))}
      </div>

      <label className="block text-sm font-medium">
        {mode === "individual" ? label : (batchLabel ?? `${label}s, um por linha`)}
        {mode === "individual" ? (
          <input
            type={inputType}
            value={value}
            onChange={(event) => {
              setValue(event.target.value);
              setSubmitted(false);
            }}
            placeholder={placeholder}
            className="mt-2 h-12 w-full rounded-lg border border-input bg-white px-4 font-mono outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
          />
        ) : (
          <textarea
            value={value}
            onChange={(event) => {
              setValue(event.target.value);
              setSubmitted(false);
            }}
            placeholder={`Cole vários ${label}s, um por linha...`}
            className="mt-2 min-h-40 w-full resize-y rounded-lg border border-input bg-white px-4 py-3 font-mono outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
          />
        )}
      </label>

      {submitted ? (
        <div
          role="status"
          className={`flex items-center gap-3 rounded-lg border p-4 ${valid ? "border-emerald-200 bg-emerald-50 text-emerald-700" : "border-red-200 bg-red-50 text-red-700"}`}
        >
          {valid ? <CheckCircle2 className="h-5 w-5" /> : <XCircle className="h-5 w-5" />}
          <span className="font-semibold">
            {mode === "individual"
              ? `${label} ${valid ? "válido" : "inválido"}`
              : valid
                ? `Todos os ${batchValues.length} ${label}s são válidos`
                : `O lote contém ${label} inválido`}
          </span>
        </div>
      ) : null}

      <PrimaryButton disabled={!value.trim()} onClick={() => setSubmitted(true)}>
        {buttonLabel ?? `Validar ${label}`}
      </PrimaryButton>
    </ToolPanel>
  );
}
