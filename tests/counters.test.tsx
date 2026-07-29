import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import ContadorDias, { daysUntil } from "@/modules/contadores/contador-dias/ContadorDias";
import ContadorLinhas from "@/modules/contadores/contador-linhas/ContadorLinhas";
import ContadorPalavras from "@/modules/contadores/contador-palavras/ContadorPalavras";
import { calculateTextStatistics } from "@/modules/shared/TextStatistics";
import type { Tool } from "@/content/catalog";

function counterTool(href: string, title: string): Tool {
  return {
    href,
    title,
    category: "Contadores",
    categorySlug: "contadores",
    description: `${title} online.`
  };
}

describe("contadores", () => {
  it("calcula todas as estatísticas detalhadas", () => {
    const stats = calculateTextStatistics("Olá mundo!\n\nOlá novamente.\nLinha final");
    expect(stats.words).toBe(6);
    expect(stats.characters).toBe(38);
    expect(stats.charactersWithoutSpaces).toBe(32);
    expect(stats.sentences).toBe(3);
    expect(stats.paragraphs).toBe(2);
    expect(stats.lines).toBe(4);
    expect(stats.nonEmptyLines).toBe(3);
    expect(stats.blankLines).toBe(1);
  });

  it("detecta linhas repetidas e vazias", () => {
    const stats = calculateTextStatistics("A\nB\nA\n\nB");
    expect(stats.lines).toBe(5);
    expect(stats.nonEmptyLines).toBe(4);
    expect(stats.uniqueLines).toBe(2);
    expect(stats.duplicateLines).toBe(2);
  });

  it("atualiza o contador de palavras ao digitar", () => {
    render(<ContadorPalavras tool={counterTool("contador-palavras", "Contador de Palavras")} />);
    fireEvent.change(screen.getByLabelText("Digite ou cole seu texto"), {
      target: { value: "um dois três" }
    });
    expect(screen.getByText("Palavras").parentElement?.textContent).toContain("3");
  });

  it("atualiza estatísticas de linhas", () => {
    render(<ContadorLinhas tool={counterTool("contador-linhas", "Contador de Linhas de Texto")} />);
    fireEvent.change(screen.getByLabelText("Cole sua lista ou texto"), {
      target: { value: "linha\n\nlinha" }
    });
    expect(screen.getByText("Total de linhas").parentElement?.textContent).toContain("3");
    expect(screen.getByText("Linhas duplicadas").parentElement?.textContent).toContain("1");
  });

  it("calcula dias sem depender do horário atual", () => {
    expect(daysUntil("2026-08-10", new Date("2026-08-01T23:59:00"))).toBe(9);
    expect(daysUntil("2026-08-01", new Date("2026-08-01T12:00:00"))).toBe(0);
    expect(daysUntil("2026-07-31", new Date("2026-08-01T00:01:00"))).toBe(-1);
  });

  it("adiciona um evento com os quatro campos do original", () => {
    render(<ContadorDias tool={counterTool("contador-dias", "Contador de Dias")} />);
    fireEvent.change(screen.getByLabelText("Título do Evento"), { target: { value: "Viagem" } });
    fireEvent.change(screen.getByLabelText("Data do Evento"), { target: { value: "2030-01-01" } });
    fireEvent.change(screen.getByLabelText("Ícone"), { target: { value: "✈️" } });
    fireEvent.change(screen.getByLabelText("Cor"), { target: { value: "Roxo" } });
    fireEvent.click(screen.getByRole("button", { name: "Adicionar Evento" }));
    expect(screen.getByRole("heading", { name: "Viagem" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Remover Viagem" })).toBeTruthy();
  });
});
