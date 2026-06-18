"use client";

import type { CustomerSession } from "@/domain/customer/session";

const storageKey = "richimo.customer.session.v1";

export function loadCustomerSession(): CustomerSession | null {
  if (typeof window === "undefined") return null;
  const value = window.localStorage.getItem(storageKey);
  if (!value) return null;

  try {
    return JSON.parse(value) as CustomerSession;
  } catch {
    window.localStorage.removeItem(storageKey);
    return null;
  }
}

export function saveCustomerSession(session: CustomerSession) {
  window.localStorage.setItem(storageKey, JSON.stringify(session));
  window.dispatchEvent(new Event("richimo-session-change"));
  return session;
}

export function clearCustomerSession() {
  window.localStorage.removeItem(storageKey);
  window.dispatchEvent(new Event("richimo-session-change"));
}
