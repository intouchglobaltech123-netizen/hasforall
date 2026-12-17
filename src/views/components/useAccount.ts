"use client";

import { useMemo, useSyncExternalStore } from "react";
import { AccountModel, type Account } from "@/models/account.model";

/** Who is logged in: undefined while the page is still starting, null for nobody. */
export function useAccount(): Account | null | undefined {
  const stored = useSyncExternalStore(AccountModel.subscribe, AccountModel.snapshot, () => undefined);
  return useMemo(() => {
    if (stored === undefined) return undefined;
    try {
      const account = JSON.parse(stored ?? "null") as Account | null;
      return account?.email ? account : null;
    } catch {
      return null;
    }
  }, [stored]);
}
