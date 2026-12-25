/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, type ReactNode } from "react";

const AppContext = createContext<Record<string, unknown> | undefined>(undefined);

export function ContextProvider({ children }: { children: ReactNode }) {
  return <AppContext.Provider value={{}}>{children}</AppContext.Provider>;
}

export const useAppContext = () => {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error("useAppContext must be used within a ContextProvider");
  }
  return ctx;
};

export default function Context({ children }: { children?: ReactNode }) {
  return <>{children}</>;
}
