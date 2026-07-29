"use client";

import { useState } from "react";
import { banks, validateBankAccount, type BankCode } from "@/lib/validators";
import { Field, SelectInput, TextInput } from "@/modules/shared/ConverterControls";
import { PrimaryButton } from "@/modules/shared/PrimaryButton";
import { ValidationResult } from "@/modules/shared/SimpleValidator";
import { ToolPanel } from "@/modules/shared/ToolPanel";
import type { ToolModuleProps, ToolModuleStatus } from "@/modules/types";

export const toolSlug = "validador-conta-bancaria";
export const moduleStatus: ToolModuleStatus = "pending";

export default function ValidadorContaBancaria({ tool }: ToolModuleProps) {
  const [bank, setBank] = useState<BankCode>("001");
  const [agency, setAgency] = useState("");
  const [account, setAccount] = useState("");
  const [digit, setDigit] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const valid = validateBankAccount(bank, agency, account, digit);
  const change = (setter: (value: string) => void) => (event: React.ChangeEvent<HTMLInputElement>) => {
    setter(event.target.value);
    setSubmitted(false);
  };
  return (
    <ToolPanel tool={tool}>
      <Field label="Banco">
        <SelectInput
          value={bank}
          onChange={(event) => {
            setBank(event.target.value as BankCode);
            setSubmitted(false);
          }}
        >
          {banks.map((item) => (
            <option key={item.code} value={item.code}>
              {item.label}
            </option>
          ))}
        </SelectInput>
      </Field>
      <div className="grid gap-4 sm:grid-cols-3">
        <Field label="Agência">
          <TextInput value={agency} onChange={change(setAgency)} inputMode="numeric" placeholder="0001" />
        </Field>
        <Field label="Conta">
          <TextInput
            value={account}
            onChange={change(setAccount)}
            inputMode="numeric"
            placeholder="0000000"
          />
        </Field>
        <Field label="Dígito Verificador (opcional)">
          <TextInput value={digit} onChange={change(setDigit)} placeholder="0" />
        </Field>
      </div>
      {submitted ? (
        <ValidationResult
          valid={valid}
          validText="Dados bancários válidos para o banco selecionado"
          invalidText="Agência, conta ou dígito verificador inválido"
        />
      ) : null}
      <PrimaryButton disabled={!agency || !account} onClick={() => setSubmitted(true)}>
        Validar Conta
      </PrimaryButton>
    </ToolPanel>
  );
}
