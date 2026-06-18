"use client";

import { createPosSession, type PosSession } from "@/domain/pos/session";

const key = "richimo.pos.session.v1";

export function loadPosSession() {
  if (typeof window === "undefined") return createPosSession();
  const value = window.sessionStorage.getItem(key);
  if (!value) return createPosSession();

  try {
    return JSON.parse(value) as PosSession;
  } catch {
    window.sessionStorage.removeItem(key);
    return createPosSession();
  }
}

export function savePosSession(session: PosSession) {
  const next = { ...session, lastActivityAt: Date.now() };
  window.sessionStorage.setItem(key, JSON.stringify(next));
  window.dispatchEvent(new Event("richimo-pos-change"));
  return next;
}

export function resetPosSession() {
  const reset = createPosSession();
  window.sessionStorage.setItem(key, JSON.stringify(reset));
  window.dispatchEvent(new Event("richimo-pos-change"));
  return reset;
}
