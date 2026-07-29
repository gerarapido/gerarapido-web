"use client";

import type { ButtonHTMLAttributes, ReactNode } from "react";

type PrimaryButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
};

export function PrimaryButton({ children, className = "", ...props }: PrimaryButtonProps) {
  return (
    <button
      type="button"
      className={`flex h-11 w-full items-center justify-center gap-2 rounded-md bg-gradient-to-r from-blue-600 to-purple-600 px-6 text-base font-semibold text-white shadow-xs transition-all hover:from-blue-700 hover:to-purple-700 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-45 sm:h-14 sm:text-lg ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
