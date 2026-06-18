"use client";

import { useEffect, useState } from "react";
import type { AuditRecord, OperatorSession } from "@/domain/operator/policy";
import {
  loadAuditRecords,
  loadOperatorSession,
} from "./operator-repository";

export function useOperatorSession() {
  const [session, setSession] = useState<OperatorSession | null>(null);
  useEffect(() => {
    const update = () => setSession(loadOperatorSession());
    update();
    window.addEventListener("richimo-operator-change", update);
    return () => window.removeEventListener("richimo-operator-change", update);
  }, []);
  return session;
}

export function useAuditRecords() {
  const [records, setRecords] = useState<AuditRecord[]>([]);
  useEffect(() => {
    const update = () => setRecords(loadAuditRecords());
    update();
    window.addEventListener("richimo-audit-change", update);
    return () => window.removeEventListener("richimo-audit-change", update);
  }, []);
  return records;
}
