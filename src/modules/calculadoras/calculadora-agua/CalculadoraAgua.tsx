"use client";

import { RoutedToolModule } from "@/modules/shared/RoutedToolModule";
import type { ToolModuleProps, ToolModuleStatus } from "@/modules/types";

export const toolSlug = "calculadora-agua";
export const moduleStatus: ToolModuleStatus = "pending";

export default function CalculadoraAgua(props: ToolModuleProps) {
  return <RoutedToolModule {...props} expectedHref={toolSlug} />;
}
