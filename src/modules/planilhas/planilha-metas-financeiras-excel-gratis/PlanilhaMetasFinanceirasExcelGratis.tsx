"use client";

import { RoutedToolModule } from "@/modules/shared/RoutedToolModule";
import type { ToolModuleProps, ToolModuleStatus } from "@/modules/types";

export const toolSlug = "planilha-metas-financeiras-excel-gratis";
export const moduleStatus: ToolModuleStatus = "pending";

export default function PlanilhaMetasFinanceirasExcelGratis(props: ToolModuleProps) {
  return <RoutedToolModule {...props} expectedHref={toolSlug} />;
}
