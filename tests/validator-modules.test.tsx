import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { Tool } from "@/content/catalog";
import ValidadorCep from "@/modules/validadores/validador-cep/ValidadorCep";
import ValidadorContaBancaria from "@/modules/validadores/validador-conta-bancaria/ValidadorContaBancaria";
import ValidadorDatas from "@/modules/validadores/validador-datas/ValidadorDatas";
import ValidadorEmail from "@/modules/validadores/validador-email/ValidadorEmail";
import ValidadorIp from "@/modules/validadores/validador-ip/ValidadorIp";
import ValidadorJson from "@/modules/validadores/validador-json/ValidadorJson";
import ValidadorPlaca from "@/modules/validadores/validador-placa/ValidadorPlaca";
import ValidadorRegex from "@/modules/validadores/validador-regex/ValidadorRegex";
import ValidadorSenha from "@/modules/validadores/validador-senha/ValidadorSenha";

function validatorTool(href: string, title: string): Tool {
  return {
    href,
    title,
    category: "Validadores",
    categorySlug: "validadores",
    description: title + " online."
  };
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("módulos de validadores", () => {
  it("valida email individual e em lote", () => {
    render(<ValidadorEmail tool={validatorTool("validador-email", "Validador de Email")} />);
    fireEvent.change(screen.getByLabelText("Endereço de Email"), {
      target: { value: "teste@exemplo.com" }
    });
    fireEvent.click(screen.getByRole("button", { name: "Validar Email" }));
    expect(screen.getByRole("status").textContent).toContain("válido");
    fireEvent.click(screen.getByRole("button", { name: "Em Lote" }));
    fireEvent.change(screen.getByLabelText("Endereços de Email, um por linha"), {
      target: { value: "a@teste.com\ninválido" }
    });
    fireEvent.click(screen.getByRole("button", { name: "Validar Email" }));
    expect(screen.getByRole("status").textContent).toContain("inválido");
  });

  it("valida IP automaticamente sem botão artificial", () => {
    render(<ValidadorIp tool={validatorTool("validador-ip", "Validador de IP")} />);
    expect(screen.queryByRole("button", { name: "Validar IP" })).toBeNull();
    fireEvent.change(screen.getByLabelText("Endereço IP"), { target: { value: "2001:db8::1" } });
    expect(screen.getByRole("status").textContent).toContain("IPv6");
  });

  it("consulta um CEP válido e exibe o endereço", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({
          cep: "01001-000",
          logradouro: "Praça da Sé",
          complemento: "lado ímpar",
          bairro: "Sé",
          localidade: "São Paulo",
          uf: "SP"
        })
      })
    );
    render(<ValidadorCep tool={validatorTool("validador-cep", "Validador de CEP")} />);
    fireEvent.change(screen.getByLabelText("CEP (Código de Endereçamento Postal)"), {
      target: { value: "01001-000" }
    });
    fireEvent.click(screen.getByRole("button", { name: "Validar CEP" }));
    expect(await screen.findByText("Praça da Sé")).toBeTruthy();
    expect(fetch).toHaveBeenCalledWith("https://viacep.com.br/ws/01001000/json/");
  });

  it("valida JSON individual e mostra erro de sintaxe", () => {
    render(<ValidadorJson tool={validatorTool("validador-json", "Validador de JSON")} />);
    fireEvent.change(screen.getByLabelText("JSON para validar"), { target: { value: '{"ok":}' } });
    fireEvent.click(screen.getByRole("button", { name: "Validar JSON" }));
    expect(screen.getByRole("status").textContent).toContain("JSON inválido");
  });

  it("detecta data americana no modo automático", () => {
    render(<ValidadorDatas tool={validatorTool("validador-datas", "Validador de Datas")} />);
    fireEvent.click(screen.getByRole("button", { name: "12/25/2023" }));
    fireEvent.click(screen.getByRole("button", { name: "Validar Data" }));
    expect(screen.getByRole("status").textContent).toContain("mm/dd/yyyy");
  });

  it("identifica placa Mercosul", () => {
    render(<ValidadorPlaca tool={validatorTool("validador-placa", "Validador de Placa")} />);
    fireEvent.change(screen.getByLabelText("Placa do Veículo"), { target: { value: "BRA2E19" } });
    fireEvent.click(screen.getByRole("button", { name: "Validar Placa" }));
    expect(screen.getByRole("status").textContent).toContain("Mercosul");
  });

  it("testa regex com flags e posições", () => {
    render(<ValidadorRegex tool={validatorTool("validador-regex", "Validador de Regex")} />);
    fireEvent.change(screen.getByLabelText("Padrão Regex"), { target: { value: "\\d+" } });
    fireEvent.change(screen.getByLabelText("Texto de Teste"), { target: { value: "A12 B34" } });
    fireEvent.click(screen.getByRole("button", { name: "Testar Regex" }));
    expect(screen.getByRole("status").textContent).toContain("2 correspondência");
  });

  it("gera senha forte usando a API criptográfica", () => {
    render(<ValidadorSenha tool={validatorTool("validador-senha", "Validador de Senha")} />);
    fireEvent.click(screen.getByRole("button", { name: "Gerar Senha Forte" }));
    expect((screen.getByLabelText("Digite sua senha") as HTMLInputElement).value).toHaveLength(20);
  });

  it("lista exatamente os bancos do original", () => {
    render(
      <ValidadorContaBancaria
        tool={validatorTool("validador-conta-bancaria", "Validador de Conta Bancária")}
      />
    );
    expect(screen.getAllByRole("option").map((option) => option.textContent)).toEqual([
      "001 - Banco do Brasil",
      "033 - Santander",
      "104 - Caixa Econômica",
      "237 - Bradesco",
      "341 - Itaú Unibanco",
      "389 - Banco Mercantil",
      "422 - Banco Safra",
      "745 - Banco Citibank"
    ]);
  });
});
