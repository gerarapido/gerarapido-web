"use client";

import { RoutedToolModule } from "@/modules/shared/RoutedToolModule";
import type { ToolModuleProps, ToolModuleStatus } from "@/modules/types";

export const toolSlug = "planilha-gastos-pessoais-excel-gratis";
export const moduleStatus: ToolModuleStatus = "pending";

export default function PlanilhaGastosPessoaisExcelGratis(props: ToolModuleProps) {
  return <RoutedToolModule {...props} expectedHref={toolSlug} />;
}
