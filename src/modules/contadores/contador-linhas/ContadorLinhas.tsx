"use client";

import { TextStatistics } from "@/modules/shared/TextStatistics";
import type { ToolModuleProps, ToolModuleStatus } from "@/modules/types";

export const toolSlug = "contador-linhas";
export const moduleStatus: ToolModuleStatus = "verified";

export default function ContadorLinhas({ tool }: ToolModuleProps) {
  return (
    <TextStatistics
      tool={tool}
      variant="lines"
      label="Cole sua lista ou texto"
      placeholder="Cole aqui uma lista, log ou qualquer texto com várias linhas..."
      statisticsLabel="Estatísticas"
    />
  );
}
