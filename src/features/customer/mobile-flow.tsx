"use client";

import {
  Bell,
  CheckCircle2,
  Clock3,
  Droplets,
  MapPin,
  QrCode,
  RotateCcw,
  ScanLine,
  ShieldCheck,
  Sparkles,
  WashingMachine,
  Wind,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  demoBranch,
  getEnabledServices,
  getMachine,
  getProgram,
  programs,
} from "@/domain/branch/catalog";
import { productAssets } from "@/brand/brand-assets";
import { demoSessionId } from "@/domain/customer/session";
import {
  Button,
  MachineCard,
  OrderSummary,
  Panel,
  PaymentMethodCard,
  PriceBreakdown,
  ProgramCard,
  StateTimeline,
  StatusBadge,
} from "@/design-system";
import {
  completeSession,
  confirmMachineRunning,
  confirmMockPayment,
  createPayment,
  requestStartCommand,
  selectMachine,
  selectProgram,
} from "./customer-service";
import {
  clearCustomerSession,
  loadCustomerSession,
  saveCustomerSession,
} from "./session-repository";
import { MobileLoading, MobileShell } from "./mobile-shell";
import { useCustomerSession } from "./use-customer-session";

export function MobileHome() {
  const { session, loaded } = useCustomerSession();
  const enabledServices = getEnabledServices(demoBranch.capabilities);

  return (
    <MobileShell
      eyebrow="RICHIMO MOBILE"
      title="วันนี้ต้องการใช้บริการอะไรครับ"
    >
      {!loaded ? (
        <MobileLoading />
      ) : (
        <>
          {session?.state === "ACTIVE" && session.active && (
            <Link
              href={`/mobile/sessions/${session.sessionId}`}
              className="active-session-card"
            >
              <div>
                <p className="r-eyebrow">กำลังใช้งาน</p>
                <h2>เครื่อง 03 · เหลือ {session.active.remainingMinutes} นาที</h2>
                <p>แตะเพื่อดูเวลาและสถานะเครื่อง</p>
              </div>
              <StatusBadge tone="running" />
            </Link>
          )}

          <section className="mobile-home-hero">
            <div className="mobile-home-hero__copy">
              <div className="mobile-home-hero__status">
                <span><span aria-hidden /> พร้อมให้บริการ</span>
                <strong>ว่าง 1 เครื่อง</strong>
              </div>
              <div>
                <p className="r-eyebrow">SELF-SERVICE LAUNDRY</p>
                <h2>เริ่มซักง่าย<br />ในไม่กี่ขั้นตอน</h2>
                <p>สแกน QR ที่หน้าเครื่อง เลือกโปรแกรม และติดตามเวลาได้จากมือถือ</p>
              </div>
              <Button asChild size="mobile-lg" className="mobile-primary-action">
                <Link href="/mobile/scan">
                  <ScanLine aria-hidden />
                  สแกน QR ที่หน้าเครื่อง
                </Link>
              </Button>
            </div>
            <div className="mobile-home-hero__visual" aria-hidden>
              <span className="mobile-home-hero__number">03</span>
              <Image
                src={productAssets.washer}
                width={800}
                height={1115}
                alt=""
                priority
                loading="eager"
              />
            </div>
          </section>

          <section className="mobile-branch mobile-branch--compact">
            <MapPin aria-hidden />
            <span>
              <strong>{demoBranch.name}</strong>
              <small>{demoBranch.address}</small>
            </span>
            <span className="mobile-branch__distance">ใกล้คุณ</span>
          </section>

          <div className="mobile-section-heading">
            <div>
              <p className="r-eyebrow">SERVICES</p>
              <h2>เลือกบริการที่ต้องการ</h2>
            </div>
            <span>{enabledServices.length} บริการ</span>
          </div>
          <div className="mobile-service-grid">
            {enabledServices.map((service) => {
              const wash = service.id === "wash";
              return (
                <article
                  className={`mobile-service-card ${wash ? "is-featured" : ""}`}
                  key={service.id}
                >
                  <div className="mobile-service-card__visual" aria-hidden>
                    <Image
                      src={wash ? productAssets.washer : productAssets.stackedDryer}
                      width={wash ? 800 : 449}
                      height={wash ? 1115 : 1080}
                      alt=""
                    />
                  </div>
                  <div className="mobile-service-card__copy">
                    <span className="mobile-service-card__icon">
                      {wash ? <Droplets aria-hidden /> : <Wind aria-hidden />}
                    </span>
                    <h3>{service.name}</h3>
                    <p>{wash ? "35 นาที · เริ่ม 50 บาท" : "พร้อมให้บริการ"}</p>
                    <span className="mobile-service-card__availability">
                      {wash ? <><Sparkles aria-hidden /> ว่าง 1 เครื่อง</> : "เลือกหลังซักเสร็จ"}
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        </>
      )}
    </MobileShell>
  );
}

export function MobileScan() {
  const router = useRouter();
  const [scanning, setScanning] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleScan() {
    if (!window.navigator.onLine) {
      setError("ยังสแกนไม่ได้เนื่องจากอุปกรณ์ออฟไลน์ กรุณาตรวจสอบอินเทอร์เน็ต");
      return;
    }

    setError(null);
    setScanning(true);
    await new Promise((resolve) => window.setTimeout(resolve, 600));
    selectMachine("washer-03");
    router.push("/mobile/machines/washer-03");
  }

  return (
    <MobileShell title="สแกน QR ที่หน้าเครื่อง" step="1/5" backHref="/mobile">
      <div className="scan-frame" aria-label="พื้นที่สแกน QR จำลอง">
        <QrCode aria-hidden />
        <span>วาง QR ให้อยู่กลางกรอบ</span>
      </div>
      <Panel title="Prototype scan">
        <p>
          ปุ่มด้านล่างจะจำลอง QR ของสาขา {demoBranch.name} เครื่องหมายเลข 03
        </p>
      </Panel>
      {error && (
        <Panel title="ยังไม่สามารถสแกนได้" tone="danger">
          <p>{error}</p>
        </Panel>
      )}
      <Button
        size="mobile-lg"
        className="mobile-primary-action"
        loading={scanning}
        onClick={handleScan}
      >
        {scanning ? "กำลังอ่าน QR" : "จำลองการสแกนเครื่อง 03"}
      </Button>
    </MobileShell>
  );
}

export function MobileMachine() {
  const params = useParams<{ machineId: string }>();
  const router = useRouter();
  const machine = getMachine(params.machineId);
  const available = machine?.state === "AVAILABLE";

  if (!machine) {
    return (
      <MobileShell title="ไม่พบเครื่อง" backHref="/mobile/scan">
        <Panel title="QR นี้ไม่ตรงกับเครื่องในสาขา" tone="danger">
          <p>ยังไม่มีการชำระเงิน กรุณาสแกน QR ใหม่หรือติดต่อพนักงาน</p>
        </Panel>
      </MobileShell>
    );
  }

  return (
    <MobileShell title="ยืนยันเครื่องที่ต้องการใช้" step="2/5" backHref="/mobile/scan">
      <MachineCard
        number={machine.machineId === "washer-03" ? "03" : "04"}
        type="เครื่องซัก 14 กก."
        status={available ? "available" : "maintenance"}
        detail={
          available ? "แถวซ้าย เครื่องที่ 3" : "ปิดซ่อมชั่วคราว กรุณาเลือกเครื่องอื่น"
        }
        price={available ? "เริ่ม 50 บาท" : "ไม่พร้อมใช้งาน"}
        disabled={!available}
      />
      <Panel title="ตรวจสอบก่อนดำเนินการ" tone={available ? "info" : "warning"}>
        <p>
          {available
            ? "หมายเลขเครื่องบนหน้าจอต้องตรงกับป้ายหน้าเครื่อง"
            : "เครื่องนี้ไม่สามารถเริ่มรายการหรือชำระเงินได้"}
        </p>
      </Panel>
      <Button
        size="mobile-lg"
        className="mobile-primary-action"
        disabled={!available}
        onClick={() => router.push("/mobile/sessions/new/program")}
      >
        เลือกโปรแกรม
      </Button>
    </MobileShell>
  );
}

export function MobileProgram() {
  const router = useRouter();
  const { session, loaded } = useCustomerSession();
  const [selected, setSelected] = useState("standard");

  if (!loaded) {
    return (
      <MobileShell title="เลือกโปรแกรม" step="3/5">
        <MobileLoading />
      </MobileShell>
    );
  }

  if (!session?.machineId) {
    return (
      <MobileShell title="กรุณาเลือกเครื่องก่อน" backHref="/mobile/scan">
        <Panel title="ยังไม่มีเครื่องในรายการ" tone="warning">
          <p>ยังไม่มีการชำระเงิน กรุณาสแกน QR ที่หน้าเครื่องก่อน</p>
        </Panel>
      </MobileShell>
    );
  }

  function continueToReview() {
    selectProgram(selected);
    router.push("/mobile/sessions/new/review");
  }

  return (
    <MobileShell
      title="เลือกโปรแกรมซัก"
      step="3/5"
      backHref={`/mobile/machines/${session.machineId}`}
    >
      <div className="mobile-card-list">
        {programs.map((program) => (
          <ProgramCard
            key={program.id}
            title={program.name}
            description={program.suitableFor}
            meta={`${program.temperature} · ${program.durationMinutes} นาที · ${program.price} บาท`}
            selected={selected === program.id}
            onClick={() => setSelected(program.id)}
          />
        ))}
      </div>
      <p className="mobile-help-copy">
        ตรวจสอบราคาและโปรแกรมก่อนชำระเงิน ไม่มี add-on ที่ถูกเลือกอัตโนมัติ
      </p>
      <Button
        size="mobile-lg"
        className="mobile-primary-action"
        onClick={continueToReview}
      >
        ตรวจสอบรายการ
      </Button>
    </MobileShell>
  );
}

export function MobileReview() {
  const router = useRouter();
  const { session, loaded } = useCustomerSession();
  const program = getProgram(session?.programId);
  const completedSessionId =
    session?.state === "COMPLETED" ? session.sessionId : null;

  useEffect(() => {
    if (completedSessionId) {
      router.replace(`/mobile/sessions/${completedSessionId}/receipt`);
    }
  }, [completedSessionId, router]);

  if (!loaded) {
    return (
      <MobileShell title="ตรวจสอบรายการ" step="4/5">
        <MobileLoading />
      </MobileShell>
    );
  }

  if (!session || !program) {
    return (
      <MobileShell title="รายการยังไม่ครบ" backHref="/mobile/scan">
        <Panel title="ยังไม่มีโปรแกรมที่เลือก" tone="warning">
          <p>ยังไม่มีการชำระเงิน กรุณาเลือกเครื่องและโปรแกรมอีกครั้ง</p>
        </Panel>
      </MobileShell>
    );
  }

  function continueToPayment() {
    createPayment();
    router.push("/mobile/sessions/new/payment");
  }

  return (
    <MobileShell
      title="ตรวจสอบราคาและเวลา"
      step="4/5"
      backHref="/mobile/sessions/new/program"
    >
      <OrderSummary title="สรุปรายการ">
        <div className="mobile-summary-meta">
          <span>สาขา</span>
          <strong>{demoBranch.name}</strong>
          <span>เครื่อง</span>
          <strong>หมายเลข 03</strong>
          <span>โปรแกรม</span>
          <strong>{program.name}</strong>
          <span>เวลาประมาณ</span>
          <strong>{program.durationMinutes} นาที</strong>
        </div>
        <PriceBreakdown
          rows={[{ label: program.name, value: `${program.price} บาท` }]}
          total={`${program.price} บาท`}
        />
      </OrderSummary>
      <Panel title="ก่อนชำระเงิน" tone="info">
        <p>ระบบจะตรวจสถานะเครื่องอีกครั้งและยืนยันยอดจาก mock backend</p>
      </Panel>
      <Button
        size="mobile-lg"
        className="mobile-primary-action"
        onClick={continueToPayment}
      >
        ไปหน้าชำระเงิน
      </Button>
    </MobileShell>
  );
}

export function MobilePayment() {
  const router = useRouter();
  const { session, loaded } = useCustomerSession();
  const [checking, setChecking] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!loaded) {
    return (
      <MobileShell title="ชำระเงิน" step="5/5">
        <MobileLoading />
      </MobileShell>
    );
  }

  if (!session?.payment) {
    return (
      <MobileShell title="ยังไม่มีรายการชำระเงิน" backHref="/mobile">
        <Panel title="ยังไม่สร้างยอดชำระ" tone="warning">
          <p>ยังไม่มีการหักเงิน กรุณาเริ่มรายการใหม่</p>
        </Panel>
      </MobileShell>
    );
  }

  async function handlePayment() {
    if (!window.navigator.onLine) {
      setError("ยังไม่พบยอดชำระเพราะอุปกรณ์ออฟไลน์ กรุณาอย่าชำระซ้ำ");
      return;
    }

    setError(null);
    setChecking(true);
    await confirmMockPayment();
    setChecking(false);
    router.push(`/mobile/sessions/${demoSessionId}/starting`);
  }

  return (
    <MobileShell title="ชำระเงินด้วย QR" step="5/5" backHref="/mobile/sessions/new/review">
      <OrderSummary title="ยอดที่ต้องชำระ">
        <p className="mobile-payment-amount">{session.payment.amount} บาท</p>
        <PaymentMethodCard
          title="QR PromptPay (Mock)"
          description="ตรวจสอบยอดอัตโนมัติจาก mock backend"
          selected
        />
        <div className="mock-qr" aria-label="QR ชำระเงินจำลอง">
          <QrCode aria-hidden />
          <span>MOCK PAYMENT</span>
        </div>
      </OrderSummary>
      <Panel title="กรุณาอย่าปิดหน้านี้ระหว่างตรวจสอบยอด" tone="warning">
        <p>Prototype นี้ไม่มีการเคลื่อนย้ายเงินจริง</p>
      </Panel>
      {error && (
        <Panel title="ยังยืนยันยอดไม่ได้" tone="danger">
          <p>{error}</p>
        </Panel>
      )}
      <Button
        size="mobile-lg"
        className="mobile-primary-action"
        loading={checking}
        onClick={handlePayment}
      >
        {checking ? "กำลังตรวจสอบยอด" : "จำลองการชำระเงินสำเร็จ"}
      </Button>
    </MobileShell>
  );
}

export function MobileStarting() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { session, loaded } = useCustomerSession();
  const [status, setStatus] = useState<"idle" | "sending" | "accepted">("idle");
  const paymentConfirmed = session?.payment?.status === "PAID";
  const pipelineStarted = useRef(false);

  useEffect(() => {
    if (
      !loaded ||
      !session ||
      !paymentConfirmed ||
      status !== "idle" ||
      pipelineStarted.current
    ) {
      return;
    }

    pipelineStarted.current = true;
    async function start() {
      setStatus("sending");
      requestStartCommand();
      setStatus("accepted");
      const outcome = await confirmMachineRunning(
        searchParams.get("scenario") === "recovery" ? "recovery" : "success",
      );
      router.replace(
        outcome.state === "RECOVERY_REQUIRED"
          ? `/mobile/recovery/${outcome.recoveryCode}`
          : `/mobile/sessions/${outcome.sessionId}`,
      );
    }

    void start();
  }, [loaded, paymentConfirmed, router, searchParams, session, status]);

  if (!loaded) {
    return (
      <MobileShell title="กำลังเริ่มเครื่อง">
        <MobileLoading />
      </MobileShell>
    );
  }

  if (!session || !paymentConfirmed) {
    return (
      <MobileShell title="ยังไม่สามารถเริ่มเครื่อง" backHref="/mobile/sessions/new/payment">
        <Panel title="คำสั่งยังไม่ถูกส่ง" tone="danger">
          <p>
            ยังไม่ยืนยันยอดชำระ จึงยังไม่ส่งคำสั่งไปที่เครื่อง
            เงินและเครื่องยังไม่มีสถานะสำเร็จ กรุณาตรวจสอบรายการ
          </p>
        </Panel>
      </MobileShell>
    );
  }

  return (
    <MobileShell title="กำลังเริ่มเครื่อง">
      <div className="mobile-state-hero" role="status" aria-live="polite">
        <span className="mobile-loading__ring" aria-hidden />
        <h2>
          {status === "accepted"
            ? "เครื่องตอบรับแล้ว กำลังเริ่มทำงาน"
            : "กำลังส่งคำสั่งไปที่เครื่อง"}
        </h2>
        <p>การตอบรับคำสั่งยังไม่ใช่การยืนยันว่าเครื่องเริ่มทำงานแล้ว</p>
      </div>
      <StateTimeline
        items={[
          {
            label: "ชำระเงินสำเร็จ",
            detail: "Mock backend ยืนยันยอดแล้ว",
            state: "complete",
          },
          {
            label: "กำลังส่งคำสั่งไปที่เครื่อง",
            detail: "ตรวจสอบ command acknowledgement",
            state: "current",
          },
          {
            label: "เครื่องเริ่มทำงานแล้ว",
            detail: "รอ telemetry ยืนยัน",
            state: "upcoming",
          },
        ]}
      />
      <Link
        href={`/mobile/sessions/${demoSessionId}/starting?scenario=recovery`}
        className="mobile-scenario-link"
      >
        ทดสอบกรณีได้รับเงินแล้วแต่เครื่องไม่เริ่ม
      </Link>
    </MobileShell>
  );
}

export function MobileActiveSession() {
  const params = useParams<{ sessionId: string }>();
  const router = useRouter();
  const { session, loaded } = useCustomerSession();
  const program = getProgram(session?.programId);

  if (!loaded) {
    return (
      <MobileShell title="สถานะการใช้งาน">
        <MobileLoading label="กำลังเรียกคืนสถานะ session" />
      </MobileShell>
    );
  }

  if (!session || params.sessionId !== session.sessionId) {
    return (
      <MobileShell title="ไม่พบการใช้งานนี้" backHref="/mobile">
        <Panel title="ไม่พบ session ในอุปกรณ์นี้" tone="warning">
          <p>กรุณาตรวจสอบลิงก์หรือใช้รหัสรายการเมื่อติดต่อพนักงาน</p>
        </Panel>
      </MobileShell>
    );
  }

  if (session.state === "COMPLETED") {
    return <MobileLoading />;
  }

  if (session.state !== "ACTIVE" || !session.active || !program) {
    return (
      <MobileShell title="รายการยังไม่เริ่มทำงาน" backHref="/mobile">
        <Panel title="กำลังตรวจสอบสถานะล่าสุด" tone="warning">
          <p>กรุณาอย่าชำระเงินซ้ำ หากต้องการความช่วยเหลือให้ติดต่อพนักงาน</p>
        </Panel>
      </MobileShell>
    );
  }

  function finishDemo(currentSessionId: string) {
    completeSession();
    router.push(`/mobile/sessions/${currentSessionId}/receipt`);
  }

  return (
    <MobileShell title="เครื่องเริ่มทำงานแล้ว">
      <div className="session-progress">
        <StatusBadge tone="running" />
        <div className="session-progress__timer">
          <strong>{session.active.remainingMinutes}</strong>
          <span>นาทีโดยประมาณ</span>
        </div>
        <div className="session-progress__bar" aria-label="ความคืบหน้า 8 เปอร์เซ็นต์">
          <span style={{ width: "8%" }} />
        </div>
        <p>คาดว่าจะเสร็จเวลา {formatTime(session.active.endsAt)} น.</p>
      </div>
      <div className="mobile-detail-grid">
        <Detail icon={MapPin} label="สาขา" value={demoBranch.name} />
        <Detail icon={WashingMachine} label="เครื่อง" value="หมายเลข 03" />
        <Detail icon={Clock3} label="โปรแกรม" value={program.name} />
        <Detail icon={Bell} label="แจ้งเตือน" value="เปิดใช้งานใน Prototype" />
      </div>
      <Panel title="ติดตามสถานะได้แม้รีเฟรชหน้า" tone="success">
        <p>Session ID: {session.sessionId}</p>
      </Panel>
      <Button
        size="mobile-lg"
        className="mobile-primary-action"
        onClick={() => finishDemo(session.sessionId)}
      >
        จำลองว่าซักเสร็จแล้ว
      </Button>
    </MobileShell>
  );
}

export function MobileReceipt() {
  const router = useRouter();
  const { session, loaded } = useCustomerSession();
  const program = getProgram(session?.programId);

  if (!loaded) {
    return (
      <MobileShell title="ใบเสร็จ">
        <MobileLoading />
      </MobileShell>
    );
  }

  if (!session?.receipt || !program || !session.payment) {
    return (
      <MobileShell title="ยังไม่มีใบเสร็จ" backHref="/mobile">
        <Panel title="รายการยังไม่เสร็จสมบูรณ์" tone="warning">
          <p>ใบเสร็จจะพร้อมเมื่อ session เสร็จสิ้นและข้อมูลตรงกับยอดชำระ</p>
        </Panel>
      </MobileShell>
    );
  }

  function startAgain() {
    clearCustomerSession();
    router.push("/mobile");
  }

  return (
    <MobileShell title="ขอบคุณที่ใช้บริการ RICHIMO">
      <div className="receipt-success">
        <CheckCircle2 aria-hidden />
        <h2>ซักเสร็จแล้ว กรุณารับผ้าที่เครื่อง 03</h2>
        <p>ใบเสร็จเลขที่ {session.receipt.receiptId}</p>
      </div>
      <OrderSummary title="ใบเสร็จรับเงิน (Mock)">
        <div className="mobile-summary-meta">
          <span>สาขา</span>
          <strong>{demoBranch.name}</strong>
          <span>เครื่อง</span>
          <strong>หมายเลข 03</strong>
          <span>โปรแกรม</span>
          <strong>{program.name}</strong>
          <span>Transaction</span>
          <strong>{maskId(session.payment.transactionId)}</strong>
        </div>
        <PriceBreakdown
          rows={[{ label: program.name, value: `${program.price} บาท` }]}
          total={`${session.payment.amount} บาท`}
        />
      </OrderSummary>
      <Button
        size="mobile-lg"
        className="mobile-primary-action"
        onClick={startAgain}
      >
        กลับหน้าแรก
      </Button>
    </MobileShell>
  );
}

export function MobileRecovery() {
  const router = useRouter();
  const { session, loaded } = useCustomerSession();
  const [retrying, setRetrying] = useState(false);
  const [helpRequested, setHelpRequested] = useState(false);

  if (!loaded) {
    return (
      <MobileShell title="กำลังตรวจสอบรายการ">
        <MobileLoading />
      </MobileShell>
    );
  }

  async function retry() {
    setRetrying(true);
    const current = loadCustomerSession();
    if (!current) return;
    const recovered = {
      ...current,
      state: "COMMAND_IN_PROGRESS" as const,
      command: current.command
        ? { ...current.command, status: "ACCEPTED" as const }
        : undefined,
    };
    saveCustomerSession(recovered);
    await confirmMachineRunning("success");
    router.push(`/mobile/sessions/${current.sessionId}`);
  }

  return (
    <MobileShell title="เราได้รับเงินแล้ว แต่เครื่องยังไม่เริ่มทำงาน">
      <Panel title="กรุณาอย่าชำระเงินซ้ำ" tone="warning">
        <p>
          ยอด {session?.payment?.amount ?? 0} บาทได้รับการยืนยันแล้ว
          แต่ยังไม่มี telemetry ว่าเครื่องเริ่มทำงาน
        </p>
      </Panel>
      <div className="recovery-code">
        <ShieldCheck aria-hidden />
        <span>รหัสสำหรับติดต่อพนักงาน</span>
        <strong>{session?.recoveryCode ?? "RCM-4821"}</strong>
      </div>
      <StateTimeline
        items={[
          {
            label: "ได้รับเงินแล้ว",
            detail: "ไม่ต้องชำระซ้ำ",
            state: "complete",
          },
          {
            label: "คำสั่งเริ่มเครื่องหมดเวลา",
            detail: "ระบบเก็บ command เดิมไว้ตรวจสอบ",
            state: "current",
          },
          {
            label: "เริ่มเครื่องหรือช่วยเหลือ",
            detail: "ลองคำสั่งเดิมอย่างปลอดภัย หรือติดต่อพนักงาน",
            state: "upcoming",
          },
        ]}
      />
      <Button
        size="mobile-lg"
        className="mobile-primary-action"
        loading={retrying}
        leadingIcon={<RotateCcw aria-hidden />}
        onClick={retry}
      >
        ลองเชื่อมต่อคำสั่งเดิมอีกครั้ง
      </Button>
      <Button
        variant="secondary"
        size="mobile-lg"
        className="mobile-primary-action"
        onClick={() => setHelpRequested(true)}
      >
        ติดต่อพนักงานพร้อมรหัส
      </Button>
      {helpRequested && (
        <Panel title="แจ้งพนักงานแล้วใน Prototype" tone="info">
          <p>
            แสดงรหัส {session?.recoveryCode ?? "RCM-4821"} ให้พนักงานหน้าร้าน
            ระบบจริงต้องเชื่อมต่อช่องทางช่วยเหลือที่สาขาอนุมัติ
          </p>
        </Panel>
      )}
    </MobileShell>
  );
}

function Detail({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof MapPin;
  label: string;
  value: string;
}) {
  return (
    <div className="mobile-detail">
      <Icon aria-hidden />
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

function formatTime(value: string) {
  return new Intl.DateTimeFormat("th-TH", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(new Date(value));
}

function maskId(value: string) {
  return `${value.slice(0, 7)}••••${value.slice(-4)}`;
}
