"use client";

import { useCleanupGSAP } from "@/lib/gsap";
import { ReactNode } from "react";

export function GSAPProvider({ children }: { children: ReactNode }) {
  useCleanupGSAP();
  return <>{children}</>;
}
