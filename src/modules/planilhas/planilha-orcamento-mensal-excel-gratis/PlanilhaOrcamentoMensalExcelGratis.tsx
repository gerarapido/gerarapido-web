"use client";

import { RoutedToolModule } from "@/modules/shared/RoutedToolModule";
import type { ToolModuleProps, ToolModuleStatus } from "@/modules/types";

export const toolSlug = "planilha-orcamento-mensal-excel-gratis";
export const moduleStatus: ToolModuleStatus = "pending";

export default function PlanilhaOrcamentoMensalExcelGratis(props: ToolModuleProps) {
  return <RoutedToolModule {...props} expectedHref={toolSlug} />;
}
