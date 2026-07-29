"use client";

import { CalendarPlus, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { PrimaryButton } from "@/modules/shared/PrimaryButton";
import { ToolPanel } from "@/modules/shared/ToolPanel";
import type { ToolModuleProps, ToolModuleStatus } from "@/modules/types";

export const toolSlug = "contador-dias";
export const moduleStatus: ToolModuleStatus = "verified";

type CountdownEvent = {
  id: string;
  title: string;
  date: string;
  icon: string;
  color: string;
};

const storageKey = "gera-rapido:contador-dias:eventos";
const colorClasses: Record<string, string> = {
  Azul: "border-blue-200 bg-blue-50 text-blue-700",
  Roxo: "border-purple-200 bg-purple-50 text-purple-700",
  Verde: "border-emerald-200 bg-emerald-50 text-emerald-700",
  Vermelho: "border-red-200 bg-red-50 text-red-700",
  Amarelo: "border-amber-200 bg-amber-50 text-amber-700"
};

export default function ContadorDias({ tool }: ToolModuleProps) {
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [icon, setIcon] = useState("📅");
  const [color, setColor] = useState("Azul");
  const [events, setEvents] = useState<CountdownEvent[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      try {
        const stored = window.localStorage.getItem(storageKey);
        setEvents(stored ? (JSON.parse(stored) as CountdownEvent[]) : []);
      } catch {
        setEvents([]);
      }
      setLoaded(true);
    }, 0);
    return () => window.clearTimeout(timeout);
  }, []);

  useEffect(() => {
    if (loaded) window.localStorage.setItem(storageKey, JSON.stringify(events));
  }, [events, loaded]);

  const addEvent = () => {
    if (!title.trim() || !date) return;
    setEvents((current) => [...current, { id: crypto.randomUUID(), title: title.trim(), date, icon, color }]);
    setTitle("");
    setDate("");
  };

  return (
    <ToolPanel tool={tool}>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-medium">
          Título do Evento
          <input
            type="text"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Ex: Meu Casamento, Viagem para Paris..."
            className="mt-2 h-12 w-full rounded-lg border border-input px-4 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
          />
        </label>
        <label className="text-sm font-medium">
          Data do Evento
          <input
            type="date"
            value={date}
            onChange={(event) => setDate(event.target.value)}
            className="mt-2 h-12 w-full rounded-lg border border-input px-4 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
          />
        </label>
        <label className="text-sm font-medium">
          Ícone
          <select
            value={icon}
            onChange={(event) => setIcon(event.target.value)}
            className="mt-2 h-12 w-full rounded-lg border border-input bg-white px-4 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
          >
            {["📅", "🎉", "💍", "✈️", "🎂", "🏆"].map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </label>
        <label className="text-sm font-medium">
          Cor
          <select
            value={color}
            onChange={(event) => setColor(event.target.value)}
            className="mt-2 h-12 w-full rounded-lg border border-input bg-white px-4 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
          >
            {Object.keys(colorClasses).map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </label>
      </div>

      <PrimaryButton disabled={!title.trim() || !date} onClick={addEvent}>
        <CalendarPlus className="h-5 w-5" /> Adicionar Evento
      </PrimaryButton>

      {events.length ? (
        <div className="space-y-3" aria-label="Eventos salvos">
          {events.map((event) => {
            const days = daysUntil(event.date);
            return (
              <article
                key={event.id}
                className={`flex items-center gap-4 rounded-xl border p-4 ${colorClasses[event.color] ?? colorClasses.Azul}`}
              >
                <span className="text-3xl" aria-hidden="true">
                  {event.icon}
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="truncate font-semibold">{event.title}</h3>
                  <p className="text-sm opacity-80">
                    {days === 0
                      ? "É hoje!"
                      : days > 0
                        ? `Faltam ${days} dia${days === 1 ? "" : "s"}`
                        : `Há ${Math.abs(days)} dia${days === -1 ? "" : "s"}`}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setEvents((current) => current.filter((item) => item.id !== event.id))}
                  aria-label={`Remover ${event.title}`}
                  className="rounded-lg p-2 transition hover:bg-white/60"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </article>
            );
          })}
        </div>
      ) : null}
    </ToolPanel>
  );
}

export function daysUntil(date: string, now = new Date()) {
  const target = new Date(`${date}T00:00:00`);
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.ceil((target.getTime() - today.getTime()) / 86_400_000);
}
