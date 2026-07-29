"use client";

import { useMemo, useState } from "react";
import { formatInTimeZone, timeZones, zonedDateTimeToDate } from "@/lib/converters";
import { Field, ResultArea, SelectInput, TextInput } from "@/modules/shared/ConverterControls";
import { ToolPanel } from "@/modules/shared/ToolPanel";
import type { ToolModuleProps, ToolModuleStatus } from "@/modules/types";

export const toolSlug = "conversor-fuso-horario";
export const moduleStatus: ToolModuleStatus = "verified";

function today() {
  const now = new Date();
  const offset = now.getTimezoneOffset() * 60_000;
  return new Date(now.getTime() - offset).toISOString();
}

export default function ConversorFusoHorario({ tool }: ToolModuleProps) {
  const initial = today();
  const [date, setDate] = useState(initial.slice(0, 10));
  const [time, setTime] = useState(initial.slice(11, 16));
  const [from, setFrom] = useState("America/Sao_Paulo");
  const [to, setTo] = useState("Europe/London");
  const result = useMemo(() => {
    try {
      const instant = zonedDateTimeToDate(date, time, from);
      return { value: formatInTimeZone(instant, to), error: "" };
    } catch (error) {
      return { value: "", error: error instanceof Error ? error.message : "Horário inválido." };
    }
  }, [date, from, time, to]);
  return (
    <ToolPanel tool={tool}>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Data">
          <TextInput type="date" value={date} onChange={(event) => setDate(event.target.value)} />
        </Field>
        <Field label="Hora">
          <TextInput type="time" value={time} onChange={(event) => setTime(event.target.value)} />
        </Field>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Fuso de Origem">
          <SelectInput value={from} onChange={(event) => setFrom(event.target.value)}>
            {timeZones.map(([id, label]) => (
              <option key={id} value={id}>
                {label}
              </option>
            ))}
          </SelectInput>
        </Field>
        <Field label="Fuso de Destino">
          <SelectInput value={to} onChange={(event) => setTo(event.target.value)}>
            {timeZones.map(([id, label]) => (
              <option key={id} value={id}>
                {label}
              </option>
            ))}
          </SelectInput>
        </Field>
      </div>
      <ResultArea label="Horário convertido" value={result.value} error={result.error} />
    </ToolPanel>
  );
}
