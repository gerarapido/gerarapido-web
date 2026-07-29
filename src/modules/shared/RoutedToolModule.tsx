"use client";

import { ToolEngine } from "@/components/tools/ToolEngine";
import type { ToolModuleProps } from "@/modules/types";

type RoutedToolModuleProps = ToolModuleProps & {
  expectedHref: string;
};

/**
 * Ponte temporária usada durante a migração modular.
 * Todo módulo que ainda importa este componente permanece com status `pending`.
 */
export function RoutedToolModule({ tool, expectedHref }: RoutedToolModuleProps) {
  if (tool.href !== expectedHref) {
    throw new Error(`Módulo ${expectedHref} recebeu a ferramenta ${tool.href}.`);
  }

  return <ToolEngine tool={tool} />;
}
