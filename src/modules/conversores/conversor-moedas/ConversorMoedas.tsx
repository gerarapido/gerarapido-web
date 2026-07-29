"use client";

import { RefreshCw } from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { parseBrazilianDecimal } from "@/lib/converters";
import { Field, SelectInput, TextInput } from "@/modules/shared/ConverterControls";
import { ToolPanel } from "@/modules/shared/ToolPanel";
import type { ToolModuleProps, ToolModuleStatus } from "@/modules/types";

export const toolSlug = "conversor-moedas";
export const moduleStatus: ToolModuleStatus = "verified";

const currencies = [
  ["BRL", "Real Brasileiro"],
  ["USD", "Dólar Americano"],
  ["EUR", "Euro"],
  ["GBP", "Libra Esterlina"],
  ["ARS", "Peso Argentino"],
  ["CAD", "Dólar Canadense"],
  ["AUD", "Dólar Australiano"],
  ["JPY", "Iene Japonês"],
  ["CNY", "Yuan Chinês"],
  ["BTC", "Bitcoin"]
] as const;

type CurrencyCode = (typeof currencies)[number][0];

export default function ConversorMoedas({ tool }: ToolModuleProps) {
  const [amount, setAmount] = useState("1.000,00");
  const [from, setFrom] = useState<CurrencyCode>("USD");
  const [to, setTo] = useState<CurrencyCode>("BRL");
  const [rate, setRate] = useState<number | null>(null);
  const [rateDate, setRateDate] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const loadRate = useCallback(async () => {
    if (from === to) {
      setRate(1);
      setRateDate(new Date().toISOString().slice(0, 10));
      setError("");
      return;
    }
    setLoading(true);
    try {
      const response = await fetch("https://api.coinbase.com/v2/exchange-rates?currency=" + from);
      if (!response.ok) throw new Error("Falha ao buscar a cotação.");
      const data = (await response.json()) as { data: { rates: Record<string, string> } };
      const nextRate = Number(data.data.rates[to]);
      if (!Number.isFinite(nextRate)) throw new Error("Cotação indisponível.");
      setRate(nextRate);
      setRateDate(new Date().toLocaleString("pt-BR"));
      setError("");
    } catch {
      setRate(null);
      setError("Não foi possível atualizar as taxas. Verifique sua conexão e tente novamente.");
    } finally {
      setLoading(false);
    }
  }, [from, to]);

  useEffect(() => {
    const timer = window.setTimeout(() => void loadRate(), 0);
    return () => window.clearTimeout(timer);
  }, [loadRate]);

  const numericAmount = parseBrazilianDecimal(amount);
  const converted = useMemo(
    () => (rate == null || !Number.isFinite(numericAmount) ? null : numericAmount * rate),
    [numericAmount, rate]
  );
  const money = (value: number, currency: string) =>
    currency === "BTC"
      ? "₿ " + value.toLocaleString("pt-BR", { maximumFractionDigits: 8 })
      : new Intl.NumberFormat("pt-BR", { style: "currency", currency }).format(value);

  return (
    <ToolPanel tool={tool}>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Você envia">
          <TextInput
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
            inputMode="decimal"
            placeholder="0,00"
          />
          <SelectInput
            aria-label="Moeda enviada"
            value={from}
            onChange={(event) => setFrom(event.target.value as CurrencyCode)}
          >
            {currencies.map(([code, label]) => (
              <option key={code} value={code}>
                {code} — {label}
              </option>
            ))}
          </SelectInput>
        </Field>
        <Field label="Você recebe">
          <div className="mt-2 flex min-h-12 items-center rounded-lg border border-slate-200 bg-slate-50 px-4 text-lg font-bold text-slate-900">
            {converted == null ? "—" : money(converted, to)}
          </div>
          <SelectInput
            aria-label="Moeda recebida"
            value={to}
            onChange={(event) => setTo(event.target.value as CurrencyCode)}
          >
            {currencies.map(([code, label]) => (
              <option key={code} value={code}>
                {code} — {label}
              </option>
            ))}
          </SelectInput>
        </Field>
      </div>
      {rate != null ? (
        <p className="rounded-lg bg-blue-50 p-3 text-sm text-blue-800">
          1 {from} = {rate.toLocaleString("pt-BR", { maximumFractionDigits: 8 })} {to} · atualizada em{" "}
          {rateDate}
        </p>
      ) : null}
      {error ? (
        <p className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">{error}</p>
      ) : null}
      <button
        type="button"
        onClick={() => void loadRate()}
        disabled={loading}
        className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg border border-blue-200 bg-blue-50 font-semibold text-blue-700 disabled:opacity-50"
      >
        <RefreshCw className={"h-4 w-4 " + (loading ? "animate-spin" : "")} /> Atualizar Taxas
      </button>
    </ToolPanel>
  );
}
