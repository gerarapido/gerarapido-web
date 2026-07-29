"use client";

import { RoutedToolModule } from "@/modules/shared/RoutedToolModule";
import type { ToolModuleProps, ToolModuleStatus } from "@/modules/types";

export const toolSlug = "calculadora-salario-liquido-pj";
export const moduleStatus: ToolModuleStatus = "pending";

export default function CalculadoraSalarioLiquidoPj(props: ToolModuleProps) {
  return <RoutedToolModule {...props} expectedHref={toolSlug} />;
}
