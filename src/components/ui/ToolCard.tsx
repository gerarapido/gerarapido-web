"use client";

import Link from "next/link";
import { createElement } from "react";
import type { Tool } from "@/content/catalog";
import { getToolIcon } from "@/lib/tool-icons";
import { formatPath } from "@/lib/utils";

export function ToolCard({ tool }: { tool: Tool; compact?: boolean }) {
  const Icon = getToolIcon(tool.href, tool.category);

  return (
    <Link href={formatPath(tool.href)} className="group">
      <div className="flex h-full flex-col justify-start gap-6 rounded-xl border bg-card py-6 text-card-foreground shadow-sm transition-all duration-200 group-hover:border-blue-500 group-hover:shadow-xl">
        <div className="grid auto-rows-min grid-rows-[auto_auto] flex-row items-center gap-4 px-6">
          <div className="flex">
            <div className="rounded-lg bg-blue-100 p-3 text-blue-600">
              {createElement(Icon, { className: "h-6 w-6" })}
            </div>
          </div>
          <div>
            <div className="font-semibold leading-none">{tool.title}</div>
            <div className="mt-1 text-sm text-muted-foreground">{tool.description}</div>
          </div>
        </div>
      </div>
    </Link>
  );
}
