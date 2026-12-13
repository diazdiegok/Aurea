"use client";

import { createContext, useContext } from "react";

const SiteThemeContext = createContext<{ christmas: boolean }>({
  christmas: true,
});

export function SiteThemeProvider({
  christmas,
  children,
}: {
  christmas: boolean;
  children: React.ReactNode;
}) {
  return (
    <SiteThemeContext.Provider value={{ christmas }}>
      {children}
    </SiteThemeContext.Provider>
  );
}

/** true = estilo navideño; false = el estilo clásico de siempre. */
export function useChristmas() {
  return useContext(SiteThemeContext).christmas;
}
