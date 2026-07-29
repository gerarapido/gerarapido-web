import type { ComponentType } from "react";
import type { Tool } from "@/content/catalog";

export type ToolModuleProps = {
  tool: Tool;
};

export type ToolModuleComponent = ComponentType<ToolModuleProps>;

export type ToolModuleStatus = "pending" | "verified";
