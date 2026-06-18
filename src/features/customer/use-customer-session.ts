"use client";

import { useEffect, useState } from "react";
import type { CustomerSession } from "@/domain/customer/session";
import { loadCustomerSession } from "./session-repository";

export function useCustomerSession() {
  const [session, setSession] = useState<CustomerSession | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const update = () => {
      setSession(loadCustomerSession());
      setLoaded(true);
    };

    update();
    window.addEventListener("richimo-session-change", update);
    window.addEventListener("storage", update);
    return () => {
      window.removeEventListener("richimo-session-change", update);
      window.removeEventListener("storage", update);
    };
  }, []);

  return { session, loaded };
}
