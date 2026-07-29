"use client";

import { RoutedToolModule } from "@/modules/shared/RoutedToolModule";
import type { ToolModuleProps, ToolModuleStatus } from "@/modules/types";

export const toolSlug = "pdf/remover-senha-pdf";
export const moduleStatus: ToolModuleStatus = "pending";

export default function PdfRemoverSenhaPdf(props: ToolModuleProps) {
  return <RoutedToolModule {...props} expectedHref={toolSlug} />;
}
