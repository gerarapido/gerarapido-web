"use client";

import { RoutedToolModule } from "@/modules/shared/RoutedToolModule";
import type { ToolModuleProps, ToolModuleStatus } from "@/modules/types";

export const toolSlug = "calculadora-13-salario";
export const moduleStatus: ToolModuleStatus = "pending";

export default function Calculadora13Salario(props: ToolModuleProps) {
  return <RoutedToolModule {...props} expectedHref={toolSlug} />;
}
