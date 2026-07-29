"use client";

import { CheckCircle2, XCircle } from "lucide-react";
import { useState, type HTMLInputTypeAttribute, type ReactNode } from "react";
import type { Tool } from "@/content/catalog";
import { Field, TextArea, TextInput } from "@/modules/shared/ConverterControls";
import { PrimaryButton } from "@/modules/shared/PrimaryButton";
import { ToolPanel } from "@/modules/shared/ToolPanel";

export function ValidationResult({
  valid,
  validText = "Valor válido",
  invalidText = "Valor inválido",
  details
}: {
  valid: boolean;
  validText?: string;
  invalidText?: string;
  details?: ReactNode;
}) {
  return (
    <div
      role="status"
      className={
        "rounded-lg border p-4 " +
        (valid
          ? "border-emerald-200 bg-emerald-50 text-emerald-800"
          : "border-red-200 bg-red-50 text-red-800")
      }
    >
      <div className="flex items-center gap-3 font-semibold">
        {valid ? <CheckCircle2 className="h-5 w-5" /> : <XCircle className="h-5 w-5" />}
        {valid ? validText : invalidText}
      </div>
      {details ? <div className="mt-3 text-sm">{details}</div> : null}
    </div>
  );
}

export function SimpleValidator({
  tool,
  label,
  placeholder,
  buttonLabel,
  validate,
  inputType = "text",
  multiline = false,
  validText,
  invalidText,
  renderDetails,
  beforeButton,
  instant = false
}: {
  tool: Tool;
  label: string;
  placeholder: string;
  buttonLabel: string;
  validate: (value: string) => boolean;
  inputType?: HTMLInputTypeAttribute;
  multiline?: boolean;
  validText?: string;
  invalidText?: string;
  renderDetails?: (value: string, valid: boolean) => ReactNode;
  beforeButton?: (setValue: (value: string) => void) => ReactNode;
  instant?: boolean;
}) {
  const [value, setValue] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const valid = validate(value);
  const changeValue = (next: string) => {
    setValue(next);
    setSubmitted(false);
  };

  return (
    <ToolPanel tool={tool}>
      <Field label={label}>
        {multiline ? (
          <TextArea
            value={value}
            onChange={(event) => changeValue(event.target.value)}
            placeholder={placeholder}
          />
        ) : (
          <TextInput
            type={inputType}
            value={value}
            onChange={(event) => changeValue(event.target.value)}
            placeholder={placeholder}
          />
        )}
      </Field>
      {beforeButton?.(changeValue)}
      {submitted || (instant && Boolean(value.trim())) ? (
        <ValidationResult
          valid={valid}
          validText={validText}
          invalidText={invalidText}
          details={renderDetails?.(value, valid)}
        />
      ) : null}
      {instant ? null : (
        <PrimaryButton disabled={!value.trim()} onClick={() => setSubmitted(true)}>
          {buttonLabel}
        </PrimaryButton>
      )}
    </ToolPanel>
  );
}
