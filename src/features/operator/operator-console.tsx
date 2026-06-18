"use client";

import {
  Activity,
  ClipboardList,
  KeyRound,
  LogOut,
  Wrench,
} from "lucide-react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useState, type FormEvent, type ReactNode } from "react";
import { demoBranch, demoMachines, getMachine } from "@/domain/branch/catalog";
import type { MachineCommand } from "@/domain/machine/contracts";
import { Button, ConfirmDialog, MachineCard, Panel, StatusBadge } from "@/design-system";
import { clearOperatorSession } from "./operator-repository";
import { operatorLogin, submitOperatorCommand } from "./operator-service";
import { useAuditRecords, useOperatorSession } from "./use-operator";

export function OperatorLogin() {
  const router = useRouter();
  const [pin, setPin] = useState("");
  const [error, setError] = useState<string | null>(null);

  function login(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    try {
      operatorLogin(pin);
      router.push("/operator");
    } catch {
      setError("PIN ไม่ถูกต้อง ใช้ 1234 สำหรับ staff หรือ 9999 สำหรับ manager demo");
    }
  }

  return (
    <main className="operator-login">
      <form className="operator-login__card" onSubmit={login}>
        <p className="r-eyebrow">RICHIMO STORE CONTROL</p>
        <h1>เข้าสู่ Operator Mode</h1>
        <label>
          PIN
          <input
            value={pin}
            onChange={(event) => setPin(event.target.value)}
            inputMode="numeric"
            type="password"
            aria-describedby={error ? "operator-login-error" : undefined}
          />
        </label>
        {error && <p id="operator-login-error" className="operator-error">{error}</p>}
        <Button size="mobile-lg" type="submit">
          เข้าสู่ระบบ
        </Button>
      </form>
    </main>
  );
}

export function OperatorConsole() {
  const session = useOperatorSession();
  const audits = useAuditRecords();

  if (!session) {
    return (
      <OperatorShell title="ต้องเข้าสู่ระบบก่อน">
        <Panel title="ยังไม่มีสิทธิ์ Operator" tone="warning">
          <p>กรุณาเข้าสู่ระบบด้วย PIN demo ก่อนดูสถานะเครื่อง</p>
          <Button asChild>
            <Link href="/operator/login">ไปหน้า Login</Link>
          </Button>
        </Panel>
      </OperatorShell>
    );
  }

  return (
    <OperatorShell title="ภาพรวมสาขา">
      <div className="operator-metrics">
        <Metric label="เครื่องทั้งหมด" value="2" />
        <Metric label="พร้อมใช้งาน" value="1" />
        <Metric label="Recovery Queue" value="1" />
        <Metric label="Role" value={session.role} />
      </div>
      <div className="operator-grid">
        {demoMachines.map((machine) => (
          <Link
            key={machine.machineId}
            href={`/operator/machines/${machine.machineId}`}
            className="operator-machine-link"
          >
            <MachineCard
              number={machine.machineId === "washer-03" ? "03" : "04"}
              type="เครื่องซัก 14 กก."
              status={machine.state === "AVAILABLE" ? "available" : "maintenance"}
              detail={machine.state === "AVAILABLE" ? "พร้อมใช้งาน" : "รอตรวจสอบ"}
              price={machine.state}
            />
          </Link>
        ))}
      </div>
      <OperatorAudit records={audits} />
    </OperatorShell>
  );
}

export function OperatorMachineDetail() {
  const session = useOperatorSession();
  const audits = useAuditRecords();
  const params = useParams<{ machineId: string }>();
  const machine = getMachine(params.machineId);
  const [action, setAction] = useState<MachineCommand["action"]>("RESET");
  const [reasonCode, setReasonCode] = useState("CUSTOMER_ASSIST");
  const [note, setNote] = useState("");
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  if (!session) {
    return (
      <OperatorShell title="ต้องเข้าสู่ระบบก่อน">
        <Button asChild><Link href="/operator/login">Login</Link></Button>
      </OperatorShell>
    );
  }

  if (!machine) {
    return (
      <OperatorShell title="ไม่พบเครื่อง">
        <Panel title="Machine not found" tone="danger">
          <p>ไม่มี machineId นี้ใน demo fixture</p>
        </Panel>
      </OperatorShell>
    );
  }

  async function submit() {
    if (!session || !machine) return;
    setError(null);
    try {
      const response = await submitOperatorCommand({
        session,
        machineId: machine.machineId,
        action,
        reasonCode,
        note,
      });
      setResult(`Command ${response.commandId} -> ${response.status}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "COMMAND_FAILED");
    }
  }

  return (
    <OperatorShell title={`เครื่อง ${machine.machineId === "washer-03" ? "03" : "04"}`}>
      <div className="operator-detail-grid">
        <Panel title="Telemetry">
          <dl className="operator-dl">
            <dt>Machine ID</dt><dd>{machine.machineId}</dd>
            <dt>State</dt><dd><StatusBadge tone={machine.state === "AVAILABLE" ? "available" : "maintenance"} label={machine.state} /></dd>
            <dt>Last event</dt><dd>{machine.lastEventId}</dd>
            <dt>Observed</dt><dd>{machine.observedAt}</dd>
          </dl>
        </Panel>
        <Panel title="Safe command" tone="warning">
          <label>
            Command
            <select value={action} onChange={(event) => setAction(event.target.value as MachineCommand["action"])}>
              <option value="PAUSE">PAUSE</option>
              <option value="RESUME">RESUME</option>
              <option value="STOP">STOP</option>
              <option value="UNLOCK">UNLOCK</option>
              <option value="RESET">RESET</option>
            </select>
          </label>
          <label>
            Reason code
            <select value={reasonCode} onChange={(event) => setReasonCode(event.target.value)}>
              <option value="CUSTOMER_ASSIST">CUSTOMER_ASSIST</option>
              <option value="PAID_NOT_STARTED">PAID_NOT_STARTED</option>
              <option value="MAINTENANCE_CHECK">MAINTENANCE_CHECK</option>
            </select>
          </label>
          <label>
            Note
            <textarea value={note} onChange={(event) => setNote(event.target.value)} placeholder="บันทึกเหตุผลเพิ่มเติม" />
          </label>
          <ConfirmDialog
            trigger={<Button variant="danger">ยืนยันคำสั่งและบันทึกเหตุผล</Button>}
            title={`ยืนยัน ${action} สำหรับ ${machine.machineId}`}
            description="คำสั่งนี้ต้องผ่าน typed gateway และจะถูกบันทึก audit log"
            confirmLabel="ส่งคำสั่ง"
            tone="danger"
            onConfirm={submit}
          />
          {error && <p className="operator-error">ไม่อนุญาต: {error}</p>}
          {result && <p className="operator-success">{result}</p>}
        </Panel>
      </div>
      <OperatorAudit records={audits} />
    </OperatorShell>
  );
}

function OperatorShell({ title, children }: { title: string; children: ReactNode }) {
  const session = useOperatorSession();
  return (
    <main className="operator-app">
      <aside className="operator-sidebar">
        <div className="operator-logo">R</div>
        <Link href="/operator"><Activity aria-hidden /> Overview</Link>
        <Link href="/operator/machines/washer-03"><Wrench aria-hidden /> Machines</Link>
        <Link href="/operator"><ClipboardList aria-hidden /> Audit</Link>
        {session && (
          <button type="button" onClick={clearOperatorSession}>
            <LogOut aria-hidden /> Logout
          </button>
        )}
      </aside>
      <section className="operator-main">
        <header className="operator-header">
          <div>
            <p className="r-eyebrow">{demoBranch.name}</p>
            <h1>{title}</h1>
          </div>
          <div className="operator-role">
            <KeyRound aria-hidden />
            {session ? `${session.name} · ${session.role}` : "Guest"}
          </div>
        </header>
        {children}
      </section>
    </main>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="operator-metric">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

function OperatorAudit({ records }: { records: ReturnType<typeof useAuditRecords> }) {
  return (
    <section className="operator-audit">
      <h2>Audit Result</h2>
      {records.length === 0 ? (
        <Panel title="ยังไม่มี audit record">
          <p>คำสั่ง operator ที่ส่งผ่าน gateway จะแสดงที่นี่</p>
        </Panel>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Command</th>
              <th>Machine</th>
              <th>Action</th>
              <th>Reason</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {records.map((record) => (
              <tr key={record.auditId}>
                <td>{record.commandId}</td>
                <td>{record.machineId}</td>
                <td>{record.action}</td>
                <td>{record.reasonCode}</td>
                <td>{record.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}
