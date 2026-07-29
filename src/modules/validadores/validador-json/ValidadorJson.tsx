"use client";

import { useState } from "react";
import { validateJson } from "@/lib/validators";
import { Field, SegmentedControl, TextArea } from "@/modules/shared/ConverterControls";
import { PrimaryButton } from "@/modules/shared/PrimaryButton";
import { ValidationResult } from "@/modules/shared/SimpleValidator";
import { ToolPanel } from "@/modules/shared/ToolPanel";
import type { ToolModuleProps, ToolModuleStatus } from "@/modules/types";

export const toolSlug = "validador-json";
export const moduleStatus: ToolModuleStatus = "pending";
type Mode = "individual" | "batch";

export default function ValidadorJson({ tool }: ToolModuleProps) {
  const [mode, setMode] = useState<Mode>("individual");
  const [value, setValue] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const entries = mode === "individual" ? [value] : value.split(/\r?\n/).filter((line) => line.trim());
  const validCount = entries.filter(validateJson).length;
  const valid = entries.length > 0 && validCount === entries.length;
  let error = "";
  if (mode === "individual" && value.trim()) {
    try {
      JSON.parse(value);
    } catch (caught) {
      error = caught instanceof Error ? caught.message : "JSON inválido.";
    }
  }
  return (
    <ToolPanel tool={tool}>
      <SegmentedControl
        value={mode}
        options={[
          { value: "individual", label: "Individual" },
          { value: "batch", label: "Em Lote" }
        ]}
        onChange={(next) => {
          setMode(next);
          setValue("");
          setSubmitted(false);
        }}
        ariaLabel="Modo"
      />
      <Field label="JSON para validar">
        <TextArea
          value={value}
          onChange={(event) => {
            setValue(event.target.value);
            setSubmitted(false);
          }}
          placeholder="Cole ou digite seu JSON aqui..."
          className="min-h-64"
        />
      </Field>
      <button
        type="button"
        onClick={() => setValue(mode === "individual" ? '{"nome":"Ana","idade":28}' : '{"id":1}\n{"id":2}')}
        className="text-left text-sm font-semibold text-blue-600"
      >
        Exemplo
      </button>
      {submitted ? (
        <ValidationResult
          valid={valid}
          validText={mode === "individual" ? "JSON válido" : "Todos os JSONs são válidos"}
          invalidText={
            mode === "individual"
              ? "JSON inválido"
              : validCount + " de " + entries.length + " JSONs são válidos"
          }
          details={!valid && error ? <code>{error}</code> : null}
        />
      ) : null}
      <PrimaryButton disabled={!value.trim()} onClick={() => setSubmitted(true)}>
        Validar JSON
      </PrimaryButton>
    </ToolPanel>
  );
}
