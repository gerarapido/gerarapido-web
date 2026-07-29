"use client";

import { useMemo, useState } from "react";
import { dateTimeToTimestamp, timestampToDate } from "@/lib/converters";
import { Field, ResultArea, SegmentedControl, TextInput } from "@/modules/shared/ConverterControls";
import { ToolPanel } from "@/modules/shared/ToolPanel";
import type { ToolModuleProps, ToolModuleStatus } from "@/modules/types";

export const toolSlug = "conversor-data";
export const moduleStatus: ToolModuleStatus = "verified";
type Mode = "date-to-timestamp" | "timestamp-to-date";

function localDateTimeValue(date: Date) {
  const offset = date.getTimezoneOffset() * 60_000;
  return new Date(date.getTime() - offset).toISOString().slice(0, 16);
}

export default function ConversorData({ tool }: ToolModuleProps) {
  const [mode, setMode] = useState<Mode>("date-to-timestamp");
  const [value, setValue] = useState(() => localDateTimeValue(new Date()));
  const result = useMemo(() => {
    try {
      if (mode === "date-to-timestamp") {
        const seconds = dateTimeToTimestamp(value);
        return { value: "Segundos: " + seconds + "\nMilissegundos: " + seconds * 1000, error: "" };
      }
      const date = timestampToDate(value);
      return { value: "Local: " + date.toLocaleString("pt-BR") + "\nUTC: " + date.toISOString(), error: "" };
    } catch (error) {
      return { value: "", error: error instanceof Error ? error.message : "Valor inválido." };
    }
  }, [mode, value]);

  const changeMode = (next: Mode) => {
    setMode(next);
    setValue(
      next === "date-to-timestamp" ? localDateTimeValue(new Date()) : String(Math.floor(Date.now() / 1000))
    );
  };

  return (
    <ToolPanel tool={tool}>
      <Field label="Tipo de Conversão">
        <div className="mt-2">
          <SegmentedControl
            value={mode}
            options={[
              { value: "date-to-timestamp", label: "Data → Timestamp" },
              { value: "timestamp-to-date", label: "Timestamp → Data" }
            ]}
            onChange={changeMode}
            ariaLabel="Tipo de Conversão"
          />
        </div>
      </Field>
      <Field label="Data de Entrada">
        <TextInput
          type={mode === "date-to-timestamp" ? "datetime-local" : "text"}
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder={mode === "date-to-timestamp" ? "YYYY-MM-DD HH:mm:ss" : "Ex.: 1735689600"}
        />
      </Field>
      <button
        type="button"
        onClick={() =>
          setValue(
            mode === "date-to-timestamp"
              ? localDateTimeValue(new Date())
              : String(Math.floor(Date.now() / 1000))
          )
        }
        className="text-sm font-semibold text-blue-600"
      >
        Agora
      </button>
      <ResultArea label="Resultado" value={result.value} error={result.error} />
      <div>
        <p className="mb-2 text-sm font-semibold">Timestamps Úteis</p>
        <div className="flex flex-wrap gap-2">
          {[
            ["1º Jan 2024", "1704067200"],
            ["1º Jan 2025", "1735689600"],
            ["1º Jan 2030", "1893456000"]
          ].map(([label, timestamp]) => (
            <button
              key={timestamp}
              type="button"
              onClick={() => {
                setMode("timestamp-to-date");
                setValue(timestamp);
              }}
              className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700"
            >
              {label} {timestamp}
            </button>
          ))}
        </div>
      </div>
    </ToolPanel>
  );
}
