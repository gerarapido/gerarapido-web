"use client";

import { LazyMotion, MotionConfig, domAnimation } from "motion/react";
import type { ReactNode } from "react";
import { SearchProvider } from "@/components/layout/SearchPalette";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <SearchProvider>{children}</SearchProvider>
      </MotionConfig>
    </LazyMotion>
  );
}
