"use client";

import { useState } from "react";
import { validateWebUrl } from "@/lib/validators";
import {
  ClearButton,
  Field,
  SegmentedControl,
  TextArea,
  TextInput
} from "@/modules/shared/ConverterControls";
import { PrimaryButton } from "@/modules/shared/PrimaryButton";
import { ValidationResult } from "@/modules/shared/SimpleValidator";
import { ToolPanel } from "@/modules/shared/ToolPanel";
import type { ToolModuleProps, ToolModuleStatus } from "@/modules/types";

export const toolSlug = "validador-url";
export const moduleStatus: ToolModuleStatus = "pending";
type Mode = "single" | "multiple";

export default function ValidadorUrl({ tool }: ToolModuleProps) {
  const [mode, setMode] = useState<Mode>("single");
  const [value, setValue] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const urls =
    mode === "single"
      ? [value.trim()]
      : value
          .split(/\r?\n/)
          .map((url) => url.trim())
          .filter(Boolean);
  const validCount = urls.filter(validateWebUrl).length;
  const valid = urls.length > 0 && validCount === urls.length;
  const clear = () => {
    setValue("");
    setSubmitted(false);
  };
  return (
    <ToolPanel tool={tool}>
      <Field label="Modo de Validação">
        <div className="mt-2">
          <SegmentedControl
            value={mode}
            options={[
              { value: "single", label: "URL Única" },
              { value: "multiple", label: "Múltiplas URLs" }
            ]}
            onChange={(next) => {
              setMode(next);
              clear();
            }}
            ariaLabel="Modo de Validação"
          />
        </div>
      </Field>
      <Field label={mode === "single" ? "URL para Validar" : "URLs para Validar"}>
        {mode === "single" ? (
          <TextInput
            value={value}
            onChange={(event) => {
              setValue(event.target.value);
              setSubmitted(false);
            }}
            placeholder="https://www.exemplo.com.br"
          />
        ) : (
          <TextArea
            value={value}
            onChange={(event) => {
              setValue(event.target.value);
              setSubmitted(false);
            }}
            placeholder="Cole uma URL por linha..."
          />
        )}
      </Field>
      <button
        type="button"
        onClick={() =>
          setValue(
            mode === "single"
              ? "https://www.exemplo.com.br"
              : "https://exemplo.com\nhttps://gerarapido.com.br"
          )
        }
        className="text-left text-sm font-semibold text-blue-600"
      >
        Exemplos
      </button>
      {submitted ? (
        <ValidationResult
          valid={valid}
          validText={mode === "single" ? "URL válida" : "Todas as URLs são válidas"}
          invalidText={
            mode === "single" ? "URL inválida" : validCount + " de " + urls.length + " URLs são válidas"
          }
        />
      ) : null}
      <div className="grid gap-3 sm:grid-cols-2">
        <PrimaryButton disabled={!value.trim()} onClick={() => setSubmitted(true)}>
          Validar URL
        </PrimaryButton>
        <ClearButton onClick={clear} />
      </div>
    </ToolPanel>
  );
}
