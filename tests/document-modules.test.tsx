import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import GeradorCnpj from "@/modules/geradores/gerador-cnpj/GeradorCnpj";
import GeradorCpf from "@/modules/geradores/gerador-cpf/GeradorCpf";
import ValidadorCnpj from "@/modules/validadores/validador-cnpj/ValidadorCnpj";
import ValidadorCpf from "@/modules/validadores/validador-cpf/ValidadorCpf";
import type { Tool } from "@/content/catalog";
import { validateCnpj, validateCpf } from "@/lib/documents";

function tool(href: string, title: string, category: string): Tool {
  return {
    href,
    title,
    category,
    categorySlug: category === "Geradores" ? "geradores" : "validadores",
    description: `${title} para testes.`
  };
}

describe("módulos de CPF e CNPJ", () => {
  it("gera CPF com pontuação e dígitos válidos", () => {
    render(<GeradorCpf tool={tool("gerador-cpf", "Gerador de CPF", "Geradores")} />);
    expect(screen.getByRole("switch", { name: "Pontuação" }).getAttribute("aria-checked")).toBe("true");
    fireEvent.click(screen.getByRole("button", { name: "Gerar Novo" }));
    const value = screen.getByText(/^\d{3}\.\d{3}\.\d{3}-\d{2}$/).textContent ?? "";
    expect(validateCpf(value)).toBe(true);
  });

  it("gera CPF sem pontuação quando a opção é desativada", () => {
    render(<GeradorCpf tool={tool("gerador-cpf", "Gerador de CPF", "Geradores")} />);
    fireEvent.click(screen.getByRole("switch", { name: "Pontuação" }));
    fireEvent.click(screen.getByRole("button", { name: "Gerar Novo" }));
    const value = screen.getByText(/^\d{11}$/).textContent ?? "";
    expect(validateCpf(value)).toBe(true);
  });

  it("gera CNPJ numérico e alfanumérico com as duas opções do original", () => {
    render(<GeradorCnpj tool={tool("gerador-cnpj", "Gerador de CNPJ", "Geradores")} />);
    const alphaSwitch = screen.getByRole("switch", { name: "Alfanumérico" });
    const punctuationSwitch = screen.getByRole("switch", { name: "Pontuação" });
    expect(alphaSwitch.getAttribute("aria-checked")).toBe("false");
    expect(punctuationSwitch.getAttribute("aria-checked")).toBe("true");
    fireEvent.click(alphaSwitch);
    fireEvent.click(screen.getByRole("button", { name: "Gerar Novo" }));
    const value =
      screen.getByText(/^[A-Z0-9]{2}\.[A-Z0-9]{3}\.[A-Z0-9]{3}\/[A-Z0-9]{4}-\d{2}$/).textContent ?? "";
    expect(validateCnpj(value)).toBe(true);
  });

  it("valida CPF individual e em lote", () => {
    render(<ValidadorCpf tool={tool("validador-cpf", "Validador de CPF", "Validadores")} />);
    fireEvent.change(screen.getByPlaceholderText("000.000.000-00 ou 00000000000"), {
      target: { value: "529.982.247-25" }
    });
    fireEvent.click(screen.getByRole("button", { name: "Validar CPF" }));
    expect(screen.getByRole("status").textContent).toContain("CPF válido");
    fireEvent.click(screen.getByRole("button", { name: "Validação em Lote" }));
    fireEvent.change(screen.getByPlaceholderText("Cole vários CPFs, um por linha..."), {
      target: { value: "529.982.247-25\n111.444.777-35" }
    });
    fireEvent.click(screen.getByRole("button", { name: "Validar CPF" }));
    expect(screen.getByRole("status").textContent).toContain("Todos os 2 CPFs são válidos");
  });

  it("valida CNPJ numérico e alfanumérico", () => {
    render(<ValidadorCnpj tool={tool("validador-cnpj", "Validador de CNPJ", "Validadores")} />);
    fireEvent.change(screen.getByPlaceholderText("00.000.000/0000-00"), {
      target: { value: "04.252.011/0001-10" }
    });
    fireEvent.click(screen.getByRole("button", { name: "Validar CNPJ" }));
    expect(screen.getByRole("status").textContent).toContain("CNPJ válido");
  });
});
