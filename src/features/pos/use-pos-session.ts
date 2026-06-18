"use client";

import { useEffect, useState } from "react";
import type { PosSession } from "@/domain/pos/session";
import { loadPosSession } from "./pos-repository";

export function usePosSession() {
  const [session, setSession] = useState<PosSession | null>(null);

  useEffect(() => {
    const update = () => setSession(loadPosSession());
    update();
    window.addEventListener("richimo-pos-change", update);
    return () => window.removeEventListener("richimo-pos-change", update);
  }, []);

  return session;
}
