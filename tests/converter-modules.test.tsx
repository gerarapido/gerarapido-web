import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { Tool } from "@/content/catalog";
import ConversorBase64 from "@/modules/conversores/conversor-base64/ConversorBase64";
import ConversorCsvJson from "@/modules/conversores/conversor-csv-json/ConversorCsvJson";
import ConversorJsonYaml from "@/modules/conversores/conversor-json-yaml/ConversorJsonYaml";
import ConversorTemperatura from "@/modules/conversores/conversor-temperatura/ConversorTemperatura";
import ConversorUnidades from "@/modules/conversores/conversor-unidades/ConversorUnidades";
import ConversorUrl from "@/modules/conversores/conversor-url/ConversorUrl";
import GeradorSlug from "@/modules/conversores/gerador-slug/GeradorSlug";
import NumeroPorExtenso from "@/modules/conversores/numero-por-extenso/NumeroPorExtenso";

function converterTool(href: string, title: string): Tool {
  return {
    href,
    title,
    category: "Conversores",
    categorySlug: "conversores",
    description: title + " online."
  };
}

describe("módulos de conversores", () => {
  it("gera slug enquanto o usuário digita", () => {
    render(<GeradorSlug tool={converterTool("gerador-slug", "Gerador de Slug")} />);
    fireEvent.change(screen.getByLabelText("Texto Original"), {
      target: { value: "Guia de Ação & React 19" }
    });
    expect(screen.getByText("guia-de-acao-react-19")).toBeTruthy();
  });

  it("exibe número por extenso com inicial maiúscula como o original", () => {
    render(<NumeroPorExtenso tool={converterTool("numero-por-extenso", "Número por Extenso")} />);
    fireEvent.change(screen.getByLabelText("Número"), { target: { value: "1234" } });
    expect(screen.getByText("Mil, duzentos e trinta e quatro")).toBeTruthy();
  });

  it("codifica Base64 UTF-8", () => {
    render(<ConversorBase64 tool={converterTool("conversor-base64", "Conversor de Base64")} />);
    fireEvent.change(screen.getByLabelText("Entrada (Original)"), { target: { value: "ação" } });
    fireEvent.click(screen.getByRole("button", { name: /^Codificar$/ }));
    expect(screen.getByText("YcOnw6Nv")).toBeTruthy();
  });

  it("alterna URL para Decode e atualiza a ação", () => {
    render(<ConversorUrl tool={converterTool("conversor-url", "Conversor URL")} />);
    fireEvent.click(screen.getByRole("button", { name: "Decode" }));
    fireEvent.change(screen.getByLabelText("Texto para decodificar"), {
      target: { value: "Ol%C3%A1%20mundo" }
    });
    fireEvent.click(screen.getByRole("button", { name: "Decodificar" }));
    expect(screen.getByText("Olá mundo")).toBeTruthy();
  });

  it("converte unidades e inverte origem e destino", () => {
    render(<ConversorUnidades tool={converterTool("conversor-unidades", "Conversor de Unidades")} />);
    expect((screen.getByLabelText("De") as HTMLSelectElement).value).toBe("Metro (m)");
    expect((screen.getByLabelText("Para") as HTMLSelectElement).value).toBe("Quilômetro (km)");
    fireEvent.change(screen.getByLabelText("Valor"), { target: { value: "1000" } });
    expect(screen.getByText("1 Quilômetro (km)")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Inverter unidades" }));
    expect((screen.getByLabelText("De") as HTMLSelectElement).value).toBe("Quilômetro (km)");
  });

  it("converte Celsius nos três formatos", () => {
    render(
      <ConversorTemperatura tool={converterTool("conversor-temperatura", "Conversor de Temperatura")} />
    );
    fireEvent.change(screen.getByLabelText("Valor"), { target: { value: "100" } });
    expect(screen.getByText("212 °F")).toBeTruthy();
    expect(screen.getByText("373,15 K")).toBeTruthy();
  });

  it("converte JSON e YAML nos dois sentidos", () => {
    render(<ConversorJsonYaml tool={converterTool("conversor-json-yaml", "JSON para YAML")} />);
    fireEvent.change(screen.getByLabelText("JSON de entrada"), {
      target: { value: '{"nome":"Ana","ativo":true}' }
    });
    expect(screen.getByText(/nome: Ana/)).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "YAML → JSON" }));
    fireEvent.change(screen.getByLabelText("YAML de entrada"), {
      target: { value: "nome: Ana\nativo: true" }
    });
    expect(screen.getByText(/"nome": "Ana"/)).toBeTruthy();
  });

  it("converte CSV e respeita ponto e vírgula", () => {
    render(<ConversorCsvJson tool={converterTool("conversor-csv-json", "CSV para JSON")} />);
    fireEvent.click(screen.getByRole("button", { name: "Ponto e vírgula" }));
    fireEvent.change(screen.getByLabelText("CSV de entrada"), {
      target: { value: "nome;idade\nAna;28" }
    });
    expect(screen.getByText(/"idade": "28"/)).toBeTruthy();
  });
});
