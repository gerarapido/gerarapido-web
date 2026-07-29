"use client";

import type { ReactNode } from "react";
import type { Tool } from "@/content/catalog";

type ToolPanelProps = {
  tool: Tool;
  children: ReactNode;
  description?: string;
};

export function ToolPanel({ tool, children, description = tool.description }: ToolPanelProps) {
  return (
    <div className="flex w-full max-w-2xl flex-col gap-6 rounded-xl border border-border bg-card py-6 shadow-sm">
      <div className="grid auto-rows-min grid-rows-[auto_auto] items-start gap-1.5 space-y-2 px-4 sm:px-6">
        <h2 className="text-xl font-semibold sm:text-2xl">{tool.title}</h2>
        <p className="text-sm text-muted-foreground sm:text-base">{description}</p>
      </div>
      <div className="space-y-4 px-4 sm:px-6">{children}</div>
    </div>
  );
}
