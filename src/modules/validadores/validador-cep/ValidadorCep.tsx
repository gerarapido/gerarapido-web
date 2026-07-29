"use client";

import { useState } from "react";
import { digitsOnly, validateCep } from "@/lib/validators";
import { ClearButton, Field, TextInput } from "@/modules/shared/ConverterControls";
import { PrimaryButton } from "@/modules/shared/PrimaryButton";
import { ValidationResult } from "@/modules/shared/SimpleValidator";
import { ToolPanel } from "@/modules/shared/ToolPanel";
import type { ToolModuleProps, ToolModuleStatus } from "@/modules/types";

export const toolSlug = "validador-cep";
export const moduleStatus: ToolModuleStatus = "pending";

type Address = {
  cep: string;
  logradouro: string;
  complemento: string;
  bairro: string;
  localidade: string;
  uf: string;
  erro?: boolean;
};

export default function ValidadorCep({ tool }: ToolModuleProps) {
  const [value, setValue] = useState("");
  const [address, setAddress] = useState<Address | null>(null);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const validate = async () => {
    setSubmitted(true);
    setAddress(null);
    if (!validateCep(value)) {
      setError("CEP inválido. Informe exatamente 8 dígitos.");
      return;
    }
    setLoading(true);
    try {
      const response = await fetch("https://viacep.com.br/ws/" + digitsOnly(value) + "/json/");
      if (!response.ok) throw new Error();
      const data = (await response.json()) as Address;
      if (data.erro) {
        setError("CEP não encontrado.");
        return;
      }
      setAddress(data);
      setError("");
    } catch {
      setError("Não foi possível consultar o CEP. Verifique sua conexão.");
    } finally {
      setLoading(false);
    }
  };
  const clear = () => {
    setValue("");
    setAddress(null);
    setError("");
    setSubmitted(false);
  };
  return (
    <ToolPanel tool={tool}>
      <Field label="CEP (Código de Endereçamento Postal)">
        <TextInput
          value={value}
          onChange={(event) => {
            setValue(event.target.value);
            setSubmitted(false);
          }}
          inputMode="numeric"
          placeholder="00000-000"
        />
      </Field>
      <button
        type="button"
        onClick={() => setValue("01001-000")}
        className="text-left text-sm font-semibold text-blue-600"
      >
        Exemplo
      </button>
      {submitted ? (
        <ValidationResult
          valid={Boolean(address)}
          validText="CEP válido e encontrado"
          invalidText={loading ? "Consultando CEP..." : error || "CEP inválido"}
          details={
            address ? (
              <dl className="grid gap-1">
                <div>
                  <dt className="inline font-semibold">Endereço: </dt>
                  <dd className="inline">{address.logradouro}</dd>
                </div>
                <div>
                  <dt className="inline font-semibold">Bairro: </dt>
                  <dd className="inline">{address.bairro}</dd>
                </div>
                <div>
                  <dt className="inline font-semibold">Cidade/UF: </dt>
                  <dd className="inline">
                    {address.localidade}/{address.uf}
                  </dd>
                </div>
              </dl>
            ) : null
          }
        />
      ) : null}
      <div className="grid gap-3 sm:grid-cols-2">
        <PrimaryButton disabled={!value.trim() || loading} onClick={() => void validate()}>
          {loading ? "Consultando..." : "Validar CEP"}
        </PrimaryButton>
        <ClearButton onClick={clear} />
      </div>
    </ToolPanel>
  );
}
