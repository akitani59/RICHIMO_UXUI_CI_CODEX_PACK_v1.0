"use client";

import type { AuditRecord, OperatorSession } from "@/domain/operator/policy";

const sessionKey = "richimo.operator.session.v1";
const auditKey = "richimo.operator.audit.v1";

export function loadOperatorSession(): OperatorSession | null {
  if (typeof window === "undefined") return null;
  const value = window.sessionStorage.getItem(sessionKey);
  return value ? (JSON.parse(value) as OperatorSession) : null;
}

export function saveOperatorSession(session: OperatorSession) {
  window.sessionStorage.setItem(sessionKey, JSON.stringify(session));
  window.dispatchEvent(new Event("richimo-operator-change"));
}

export function clearOperatorSession() {
  window.sessionStorage.removeItem(sessionKey);
  window.dispatchEvent(new Event("richimo-operator-change"));
}

export function loadAuditRecords(): AuditRecord[] {
  if (typeof window === "undefined") return [];
  const value = window.localStorage.getItem(auditKey);
  return value ? (JSON.parse(value) as AuditRecord[]) : [];
}

export function appendAuditRecord(record: AuditRecord) {
  const records = [record, ...loadAuditRecords()].slice(0, 50);
  window.localStorage.setItem(auditKey, JSON.stringify(records));
  window.dispatchEvent(new Event("richimo-audit-change"));
  return records;
}
