"use client";

import { TextStatistics } from "@/modules/shared/TextStatistics";
import type { ToolModuleProps, ToolModuleStatus } from "@/modules/types";

export const toolSlug = "contador-palavras";
export const moduleStatus: ToolModuleStatus = "verified";

export default function ContadorPalavras({ tool }: ToolModuleProps) {
  return (
    <TextStatistics
      tool={tool}
      variant="words"
      label="Digite ou cole seu texto"
      placeholder="Digite ou cole seu texto aqui para análise completa...  Experimente colar um artigo, post de blog, redação ou qualquer texto que você queira analisar!"
      statisticsLabel="Estatísticas Detalhadas"
    />
  );
}
