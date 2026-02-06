"use client";

import {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
  type ReactNode,
} from "react";
import type { BalanceState } from "@/lib/types";
import { PASSIVE_INCOME_RATE } from "@/lib/constants";

interface BalanceContextValue extends BalanceState {
  addAvailable: (amount: number) => void;
  addInWork: (amount: number) => void;
  addEarned: (amount: number) => void;
  moveToAvailable: (amount: number) => void;
}

const initialState: BalanceState = {
  available: 12500.75,
  inWork: 8500,
  earned: 3420.5,
};

const BalanceContext = createContext<BalanceContextValue | null>(null);

export function BalanceProvider({ children }: { children: ReactNode }) {
  const [balance, setBalance] = useState<BalanceState>(initialState);

  const addAvailable = useCallback((amount: number) => {
    setBalance((b) => ({ ...b, available: b.available + amount }));
  }, []);

  const addInWork = useCallback((amount: number) => {
    setBalance((b) => ({ ...b, inWork: b.inWork + amount }));
  }, []);

  const addEarned = useCallback((amount: number) => {
    setBalance((b) => ({ ...b, earned: b.earned + amount }));
  }, []);

  const moveToAvailable = useCallback((amount: number) => {
    setBalance((b) => ({
      ...b,
      inWork: Math.max(0, b.inWork - amount),
      available: b.available + amount,
    }));
  }, []);

  // Имитация пассивного дохода в реальном времени (капает каждые 100мс)
  useEffect(() => {
    const interval = setInterval(() => {
      setBalance((b) => {
        if (b.inWork <= 0) return b;
        const income = b.inWork * PASSIVE_INCOME_RATE * 0.1;
        return {
          ...b,
          earned: Math.round((b.earned + income) * 100) / 100,
          available: Math.round((b.available + income * 0.3) * 100) / 100,
        };
      });
    }, 100);
    return () => clearInterval(interval);
  }, []);

  const value: BalanceContextValue = {
    ...balance,
    addAvailable,
    addInWork,
    addEarned,
    moveToAvailable,
  };

  return (
    <BalanceContext.Provider value={value}>{children}</BalanceContext.Provider>
  );
}

export function useBalanceContext() {
  const ctx = useContext(BalanceContext);
  if (!ctx) throw new Error("useBalanceContext must be used within BalanceProvider");
  return ctx;
}
