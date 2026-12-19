"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import type { PlanName } from "@/lib/data";

/* "Bu paketi seç" butonu ile teklif formundaki paket alanını birbirine bağlar. */
type PlanContextValue = {
  plan: PlanName | "";
  setPlan: (plan: PlanName | "") => void;
};

const PlanContext = createContext<PlanContextValue | null>(null);

export function PlanProvider({ children }: { children: ReactNode }) {
  const [plan, setPlan] = useState<PlanName | "">("");
  return <PlanContext.Provider value={{ plan, setPlan }}>{children}</PlanContext.Provider>;
}

export function usePlan() {
  const ctx = useContext(PlanContext);
  if (!ctx) throw new Error("usePlan, PlanProvider içinde kullanılmalıdır.");
  return ctx;
}
