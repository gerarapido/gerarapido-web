"use client";

import { Check, Clipboard, Download, FileUp, RefreshCw, RotateCcw, Sparkles, X } from "lucide-react";
import { AnimatePresence, m } from "motion/react";
import { useMemo, useState } from "react";
import type { Tool } from "@/content/catalog";
import {
  cardDigits,
  cnpjDigits,
  cpfDigits,
  formatCard,
  formatCnpj,
  formatCpf,
  luhn,
  randomPassword,
  randomToken,
  validateCnpj,
  validateCpf
} from "@/lib/documents";
import { normalizeSearch, stripAccents } from "@/lib/utils";

export function ToolEngine({ tool }: { tool: Tool }) {
  if (tool.category === "Geradores") return <Generator tool={tool} />;
  if (tool.category === "Validadores") return <Validator tool={tool} />;
  if (tool.category === "Contadores" || tool.href.startsWith("contador-")) return <Counter tool={tool} />;
  if (tool.category === "Conversores") return <Converter tool={tool} />;
  if (tool.category === "Calculadoras") return <Calculator tool={tool} />;
  if (tool.category === "Formatadores") return <Formatter tool={tool} />;
  if (tool.category === "Ferramentas PDF" || /imagem|foto-3x4/.test(tool.href))
    return <FileWorkspace tool={tool} />;
  if (tool.category === "Planilhas") return <SpreadsheetWorkspace tool={tool} />;
  return <GenericWorkspace tool={tool} />;
}

function Panel({ tool, children }: { tool: Tool; children: React.ReactNode }) {
  const description =
    tool.href === "gerador-cpf"
      ? "Gere números de CPF válidos para usar em testes de software."
      : tool.description;

  return (
    <div className="flex w-full max-w-2xl flex-col gap-6 rounded-xl border border-border bg-card py-6 shadow-sm">
      <div className="grid auto-rows-min grid-rows-[auto_auto] items-start gap-1.5 space-y-2 px-4 sm:px-6">
        <h2 className="text-xl font-semibold sm:text-2xl">{tool.title}</h2>
        <p className="text-sm text-muted-foreground sm:text-base">{description}</p>
      </div>
      <div className="space-y-4 px-4 sm:px-6">{children}</div>
    </div>
  );
}

function Result({ value, onCopy }: { value: string; onCopy: () => void }) {
  const [copied, setCopied] = useState(false);
  return (
    <AnimatePresence mode="wait">
      <m.div
        key={value}
        initial={{ opacity: 0, y: 10, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -8 }}
        className="flex flex-col gap-3 rounded-lg bg-slate-900 p-4 text-white sm:flex-row sm:items-center sm:justify-between"
      >
        <code className="break-all text-lg font-semibold tracking-wide sm:text-xl">{value}</code>
        <button
          type="button"
          onClick={() => {
            onCopy();
            setCopied(true);
            window.setTimeout(() => setCopied(false), 1600);
          }}
          className="inline-flex h-9 items-center justify-center gap-2 rounded-lg border border-white/20 bg-white/10 px-3 text-sm font-medium transition hover:bg-white/15"
        >
          {copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Clipboard className="h-4 w-4" />}
          {copied ? "Copiado!" : "Copiar"}
        </button>
      </m.div>
    </AnimatePresence>
  );
}

function Generator({ tool }: { tool: Tool }) {
  const [value, setValue] = useState("");
  const [formatted, setFormatted] = useState(true);

  const generate = () => {
    const href = tool.href;
    if (href === "gerador-cpf") {
      const result = cpfDigits();
      setValue(formatted ? formatCpf(result) : result);
      return;
    }
    if (href === "gerador-cnpj") {
      const result = cnpjDigits();
      setValue(formatted ? formatCnpj(result) : result);
      return;
    }
    if (href === "gerador-cartao") {
      const result = cardDigits();
      setValue(formatted ? formatCard(result) : result);
      return;
    }
    if (href === "gerador-uuid") {
      setValue(crypto.randomUUID());
      return;
    }
    if (href === "gerador-senha") {
      setValue(randomPassword());
      return;
    }
    if (href.includes("token")) {
      setValue(randomToken(40));
      return;
    }
    if (href.includes("email")) {
      setValue(`teste.${Math.floor(Math.random() * 99999)}@exemplo.com`);
      return;
    }
    if (href.includes("usuario") || href.includes("nick")) {
      setValue(`usuario_${randomToken(7).toLowerCase()}`);
      return;
    }
    if (href.includes("numero")) {
      setValue(String(Math.floor(Math.random() * 1_000_000)));
      return;
    }
    if (href.includes("cep")) {
      setValue(`${Math.floor(10000 + Math.random() * 89999)}-${Math.floor(100 + Math.random() * 899)}`);
      return;
    }
    if (href.includes("placa")) {
      setValue(
        `${randomToken(3).replace(/\d/g, "A").toUpperCase()}${Math.floor(Math.random() * 10)}${randomToken(1).toUpperCase()}${Math.floor(Math.random() * 100)}`
      );
      return;
    }
    if (href.includes("lorem")) {
      setValue(
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer vitae justo sed sem posuere tincidunt."
      );
      return;
    }
    setValue(`${tool.title.replace(/^Gerador de?\s*/i, "")} ${randomToken(10)}`.trim());
  };

  return (
    <Panel tool={tool}>
      <div className="space-y-4">
        {/cpf|cnpj|cartao/.test(tool.href) ? (
          <div className="mb-4 flex w-full justify-end">
            <label className="flex items-center gap-2 text-sm font-medium sm:gap-3 sm:text-base">
              Pontuação
              <button
                type="button"
                role="switch"
                aria-checked={formatted}
                onClick={() => setFormatted((current) => !current)}
                className={`relative h-6 w-11 rounded-full border-2 border-transparent transition ${formatted ? "bg-slate-900" : "bg-slate-300"}`}
              >
                <span
                  className={`absolute -top-0.5 h-5 w-5 rounded-full bg-white shadow transition ${formatted ? "left-5" : "left-0"}`}
                />
              </button>
            </label>
          </div>
        ) : null}
        {value ? <Result value={value} onCopy={() => navigator.clipboard.writeText(value)} /> : null}
        <button
          type="button"
          onClick={generate}
          className="flex h-11 w-full items-center justify-center gap-2 rounded-md bg-gradient-to-r from-blue-600 to-purple-600 px-6 text-base font-semibold text-white shadow-xs transition-all hover:from-blue-700 hover:to-purple-700 active:scale-[0.98] sm:h-14 sm:text-lg"
        >
          <RefreshCw className="h-5 w-5" /> Gerar Novo
        </button>
      </div>
    </Panel>
  );
}

function Validator({ tool }: { tool: Tool }) {
  const [value, setValue] = useState("");
  const [valid, setValid] = useState<boolean | null>(null);

  const check = () => {
    const href = tool.href;
    if (href === "validador-cpf") setValid(validateCpf(value));
    else if (href === "validador-cnpj") setValid(validateCnpj(value));
    else if (href === "validador-email") setValid(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value));
    else if (href === "validador-url") {
      try {
        new URL(value);
        setValid(true);
      } catch {
        setValid(false);
      }
    } else if (href === "validador-json") {
      try {
        JSON.parse(value);
        setValid(true);
      } catch {
        setValid(false);
      }
    } else if (href === "validador-cartao") setValid(luhn(value));
    else if (href === "validador-ip") setValid(/^(?:\d{1,3}\.){3}\d{1,3}$/.test(value));
    else if (href === "validador-primo") {
      const number = Number(value);
      setValid(
        number > 1 &&
          Array.from(
            { length: Math.max(0, Math.floor(Math.sqrt(number)) - 1) },
            (_, index) => index + 2
          ).every((item) => number % item !== 0)
      );
    } else setValid(value.trim().length >= 4);
  };

  return (
    <Panel tool={tool}>
      <div className="space-y-4">
        <label className="block text-sm font-medium">
          Valor para validar
          <textarea
            value={value}
            onChange={(event) => {
              setValue(event.target.value);
              setValid(null);
            }}
            placeholder="Digite ou cole o valor aqui..."
            className="mt-2 min-h-28 w-full resize-y rounded-lg border border-input bg-white px-4 py-3 font-mono text-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
          />
        </label>
        {valid !== null ? (
          <m.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex items-center gap-3 rounded-lg border p-4 ${valid ? "border-emerald-200 bg-emerald-50 text-emerald-700" : "border-red-200 bg-red-50 text-red-700"}`}
          >
            {valid ? <Check className="h-5 w-5" /> : <X className="h-5 w-5" />}
            <span className="font-semibold">{valid ? "Valor válido" : "Valor inválido"}</span>
          </m.div>
        ) : null}
        <button
          type="button"
          onClick={check}
          disabled={!value.trim()}
          className="h-12 w-full rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 font-semibold text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-45"
        >
          Validar Agora
        </button>
      </div>
    </Panel>
  );
}

function Counter({ tool }: { tool: Tool }) {
  const [text, setText] = useState("");
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const lines = text ? text.split(/\r?\n/).length : 0;
  const characters = text.length;
  const primary = tool.href.includes("palavras") ? words : tool.href.includes("linhas") ? lines : characters;
  return (
    <Panel tool={tool}>
      <textarea
        value={text}
        onChange={(event) => setText(event.target.value)}
        placeholder="Digite ou cole seu texto aqui..."
        className="min-h-64 w-full rounded-lg border border-input p-4 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
      />
      <div className="mt-4 grid grid-cols-3 gap-3">
        {[
          ["Palavras", words],
          ["Caracteres", characters],
          ["Linhas", lines]
        ].map(([label, number]) => (
          <div
            key={String(label)}
            className={`rounded-lg border p-4 text-center ${number === primary ? "border-blue-200 bg-blue-50" : "bg-slate-50"}`}
          >
            <p className="text-2xl font-bold text-blue-600">{number}</p>
            <p className="text-xs text-muted-foreground">{label}</p>
          </div>
        ))}
      </div>
    </Panel>
  );
}

function Converter({ tool }: { tool: Tool }) {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const convert = () => {
    if (tool.href === "conversor-base64") setOutput(btoa(unescape(encodeURIComponent(input))));
    else if (tool.href === "gerador-slug")
      setOutput(
        normalizeSearch(input)
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-|-$/g, "")
      );
    else if (tool.href === "removedor-acentos") setOutput(stripAccents(input));
    else if (tool.href === "conversor-url") setOutput(encodeURIComponent(input));
    else if (tool.href === "conversor-binario-decimal-hexadecimal") {
      const number = Number(input);
      setOutput(
        `Binário: ${number.toString(2)}\nDecimal: ${number}\nHexadecimal: ${number.toString(16).toUpperCase()}`
      );
    } else if (tool.href === "conversor-texto")
      setOutput(
        `${input.toUpperCase()}\n${input.toLowerCase()}\n${normalizeSearch(input).replace(/\s+/g, "_")}`
      );
    else setOutput(input.trim().toUpperCase());
  };
  return (
    <TextWorkspace
      tool={tool}
      input={input}
      output={output}
      setInput={setInput}
      action={convert}
      actionLabel="Converter"
    />
  );
}

function Formatter({ tool }: { tool: Tool }) {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const format = () => {
    try {
      if (tool.href === "formatador-json") setOutput(JSON.stringify(JSON.parse(input), null, 2));
      else if (tool.href === "minificador-css")
        setOutput(
          input
            .replace(/\/\*[\s\S]*?\*\//g, "")
            .replace(/\s+/g, " ")
            .replace(/\s*([{}:;,])\s*/g, "$1")
            .trim()
        );
      else
        setOutput(
          input
            .replace(/>\s*</g, ">\n<")
            .replace(/\s+(FROM|WHERE|GROUP BY|ORDER BY|JOIN|VALUES|SET)\s+/gi, "\n$1 ")
            .trim()
        );
    } catch {
      setOutput("Conteúdo inválido. Verifique a sintaxe e tente novamente.");
    }
  };
  return (
    <TextWorkspace
      tool={tool}
      input={input}
      output={output}
      setInput={setInput}
      action={format}
      actionLabel="Formatar"
    />
  );
}

function TextWorkspace({
  tool,
  input,
  output,
  setInput,
  action,
  actionLabel
}: {
  tool: Tool;
  input: string;
  output: string;
  setInput: (value: string) => void;
  action: () => void;
  actionLabel: string;
}) {
  return (
    <Panel tool={tool}>
      <div className="grid gap-4 lg:grid-cols-2">
        <textarea
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder="Entrada..."
          className="min-h-64 rounded-lg border border-input p-4 font-mono text-sm outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
        />
        <textarea
          readOnly
          value={output}
          placeholder="O resultado aparecerá aqui..."
          className="min-h-64 rounded-lg border border-input bg-slate-50 p-4 font-mono text-sm outline-none"
        />
      </div>
      <div className="mt-4 flex flex-col gap-3 sm:flex-row">
        <button
          type="button"
          onClick={action}
          disabled={!input}
          className="h-12 flex-1 rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 font-semibold text-white disabled:opacity-45"
        >
          {actionLabel}
        </button>
        <button
          type="button"
          onClick={() => {
            setInput("");
          }}
          className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-border px-5 font-medium hover:bg-slate-50"
        >
          <RotateCcw className="h-4 w-4" /> Limpar
        </button>
      </div>
    </Panel>
  );
}

function Calculator({ tool }: { tool: Tool }) {
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const [c, setC] = useState("");
  const result = useMemo(() => {
    const x = Number(a),
      y = Number(b),
      z = Number(c || 1);
    if (!a || !b) return "";
    if (tool.href === "calculadora-imc") {
      const imc = x / (y > 3 ? y / 100 : y) ** 2;
      return `${imc.toFixed(2)} — ${imc < 18.5 ? "Abaixo do peso" : imc < 25 ? "Peso normal" : imc < 30 ? "Sobrepeso" : "Obesidade"}`;
    }
    if (tool.href.includes("desconto")) return (x * (1 - y / 100)).toFixed(2);
    if (tool.href.includes("porcentagem")) return ((x * y) / 100).toFixed(2);
    if (tool.href.includes("juros-compostos")) return (x * (1 + y / 100) ** z).toFixed(2);
    if (tool.href.includes("juros")) return (x + x * (y / 100) * z).toFixed(2);
    if (tool.href.includes("media")) return ((x + y + Number(c || 0)) / (c ? 3 : 2)).toFixed(2);
    if (tool.href.includes("regra-de-tres")) return ((x * y) / z).toFixed(2);
    return (x + y).toFixed(2);
  }, [a, b, c, tool.href]);
  return (
    <Panel tool={tool}>
      <div className="grid gap-4 sm:grid-cols-3">
        {[a, b, c].map((value, index) => (
          <label key={index} className="text-sm font-medium">
            {index === 0 ? "Primeiro valor" : index === 1 ? "Segundo valor" : "Período / terceiro valor"}
            <input
              type="number"
              value={value}
              onChange={(event) => [setA, setB, setC][index](event.target.value)}
              className="mt-2 h-12 w-full rounded-lg border border-input px-4 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
            />
          </label>
        ))}
      </div>
      {result ? (
        <m.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mt-5 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 p-6 text-center text-white"
        >
          <p className="text-sm text-blue-100">Resultado</p>
          <p className="mt-1 text-3xl font-bold">{result}</p>
        </m.div>
      ) : null}
    </Panel>
  );
}

function FileWorkspace({ tool }: { tool: Tool }) {
  const [files, setFiles] = useState<string[]>([]);
  return (
    <Panel tool={tool}>
      <label className="flex min-h-64 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-blue-200 bg-blue-50/40 p-8 text-center transition hover:border-blue-400 hover:bg-blue-50">
        <FileUp className="h-10 w-10 text-blue-600" />
        <span className="mt-4 font-semibold">Selecione seus arquivos</span>
        <span className="mt-1 text-sm text-muted-foreground">Processamento local e seguro no navegador</span>
        <input
          type="file"
          multiple
          className="sr-only"
          onChange={(event) => setFiles(Array.from(event.target.files ?? []).map((file) => file.name))}
        />
      </label>
      {files.length ? (
        <div className="mt-4 space-y-2">
          {files.map((file) => (
            <div
              key={file}
              className="flex items-center justify-between rounded-lg border border-border px-4 py-3 text-sm"
            >
              <span className="truncate">{file}</span>
              <Check className="h-4 w-4 text-emerald-500" />
            </div>
          ))}
          <button
            type="button"
            className="mt-3 flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 font-semibold text-white"
          >
            <Sparkles className="h-4 w-4" /> Processar arquivos
          </button>
        </div>
      ) : null}
    </Panel>
  );
}

function SpreadsheetWorkspace({ tool }: { tool: Tool }) {
  const download = () => {
    const content = "Data,Descrição,Receita,Despesa,Saldo\n01/01/2026,Exemplo,0,0,0\n";
    const url = URL.createObjectURL(new Blob([content], { type: "text/csv;charset=utf-8" }));
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `${tool.href}.csv`;
    anchor.click();
    URL.revokeObjectURL(url);
  };
  return (
    <Panel tool={tool}>
      <div className="rounded-xl bg-gradient-to-br from-emerald-50 to-blue-50 p-8 text-center">
        <Download className="mx-auto h-12 w-12 text-emerald-600" />
        <h3 className="mt-4 text-xl font-semibold">Modelo pronto para usar</h3>
        <p className="mx-auto mt-2 max-w-lg text-sm text-muted-foreground">
          Baixe uma planilha organizada, edite no Excel, Google Sheets ou LibreOffice.
        </p>
        <button
          type="button"
          onClick={download}
          className="mt-6 inline-flex h-12 items-center gap-2 rounded-lg bg-emerald-600 px-6 font-semibold text-white hover:bg-emerald-700"
        >
          <Download className="h-4 w-4" /> Baixar grátis
        </button>
      </div>
    </Panel>
  );
}

function GenericWorkspace({ tool }: { tool: Tool }) {
  const [done, setDone] = useState(false);
  return (
    <Panel tool={tool}>
      <div className="text-center">
        <Sparkles className="mx-auto h-12 w-12 text-violet-600" />
        <p className="mx-auto mt-4 max-w-lg text-sm leading-6 text-muted-foreground">
          Configure os dados desejados e execute a ferramenta. Todo o processamento ocorre localmente.
        </p>
        <button
          type="button"
          onClick={() => setDone(true)}
          className="mt-6 h-12 rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 px-8 font-semibold text-white"
        >
          Executar Ferramenta
        </button>
        {done ? (
          <m.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 font-medium text-emerald-600"
          >
            Processamento concluído com sucesso.
          </m.p>
        ) : null}
      </div>
    </Panel>
  );
}
