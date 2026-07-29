"use client";

import { RoutedToolModule } from "@/modules/shared/RoutedToolModule";
import type { ToolModuleProps, ToolModuleStatus } from "@/modules/types";

export const toolSlug = "planilha-controle-investimentos-excel-gratis";
export const moduleStatus: ToolModuleStatus = "pending";

export default function PlanilhaControleInvestimentosExcelGratis(props: ToolModuleProps) {
  return <RoutedToolModule {...props} expectedHref={toolSlug} />;
}
