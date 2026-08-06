"use client";

import { createContext, useContext, ReactNode } from "react";
import { useSearchParams } from "next/navigation";

const StaticModeContext = createContext(false);

export function StaticModeProvider({ children }: { children: ReactNode }) {
  const searchParams = useSearchParams();
  const isStatic = searchParams.get("static") === "1";

  return (
    <StaticModeContext.Provider value={isStatic}>
      {children}
    </StaticModeContext.Provider>
  );
}

export function useStaticMode() {
  return useContext(StaticModeContext);
}
