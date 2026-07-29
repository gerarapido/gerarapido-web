"use client";

import { RoutedToolModule } from "@/modules/shared/RoutedToolModule";
import type { ToolModuleProps, ToolModuleStatus } from "@/modules/types";

export const toolSlug = "cartoes-de-teste-pagamento";
export const moduleStatus: ToolModuleStatus = "pending";

export default function CartoesDeTestePagamento(props: ToolModuleProps) {
  return <RoutedToolModule {...props} expectedHref={toolSlug} />;
}
