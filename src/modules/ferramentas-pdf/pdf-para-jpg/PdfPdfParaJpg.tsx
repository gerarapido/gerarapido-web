"use client";

import { RoutedToolModule } from "@/modules/shared/RoutedToolModule";
import type { ToolModuleProps, ToolModuleStatus } from "@/modules/types";

export const toolSlug = "pdf/pdf-para-jpg";
export const moduleStatus: ToolModuleStatus = "pending";

export default function PdfPdfParaJpg(props: ToolModuleProps) {
  return <RoutedToolModule {...props} expectedHref={toolSlug} />;
}
