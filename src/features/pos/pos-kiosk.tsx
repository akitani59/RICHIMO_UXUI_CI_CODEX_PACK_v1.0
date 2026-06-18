"use client";

import {
  Accessibility,
  Banknote,
  CheckCircle2,
  CircleHelp,
  Clock3,
  Coins,
  Languages,
  QrCode,
  RotateCcw,
  ShieldCheck,
  WashingMachine,
} from "lucide-react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  demoBranch,
  getEnabledServices,
  getProgram,
  programs,
} from "@/domain/branch/catalog";
import { brandAssets, productAssets } from "@/brand/brand-assets";
import type { PosLanguage, PosStep } from "@/domain/pos/session";
import {
  Button,
  MachineCard,
  OrderSummary,
  Panel,
  PaymentMethodCard,
  PriceBreakdown,
  ProgramCard,
  ServiceCard,
  StateTimeline,
} from "@/design-system";
import {
  beginPosSession,
  choosePosLanguage,
  choosePosMachine,
  choosePosProgram,
  choosePosService,
  confirmPosMachineRunning,
  confirmPosPayment,
  finishPosSession,
  insertMockCoin,
  openPosPayment,
  sendPosStartCommand,
} from "./pos-service";
import { resetPosSession, savePosSession } from "./pos-repository";
import { usePosSession } from "./use-pos-session";

const copy = {
  th: {
    start: "แตะหน้าจอเพื่อเริ่มใช้บริการ",
    services: "เลือกบริการที่ต้องการ",
    machine: "เลือกเครื่อง",
    program: "เลือกโปรแกรม",
  },
  en: {
    start: "Touch to start",
    services: "Choose a service",
    machine: "Choose a machine",
    program: "Choose a program",
  },
  zh: {
    start: "点击屏幕开始",
    services: "选择服务",
    machine: "选择机器",
    program: "选择程序",
  },
} as const;

export function PosKiosk() {
  const session = usePosSession();
  const searchParams = useSearchParams();
  const [highContrast, setHighContrast] = useState(false);
  const [largeText, setLargeText] = useState(false);
  const [timeoutWarning, setTimeoutWarning] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const timeoutSeconds = Number(searchParams.get("timeout") ?? 55);
  const paymentProtected = session?.step === "PAYMENT";

  useEffect(() => {
    if (!session || session.step === "ATTRACT") return;
    let warningTimer: number | undefined;
    let resetTimer: number | undefined;

    const arm = () => {
      window.clearTimeout(warningTimer);
      window.clearTimeout(resetTimer);
      setTimeoutWarning(false);
      const warningAt = Math.max(1, timeoutSeconds - 10) * 1000;
      warningTimer = window.setTimeout(() => setTimeoutWarning(true), warningAt);
      resetTimer = window.setTimeout(() => {
        if (paymentProtected) {
          setTimeoutWarning(true);
          return;
        }
        resetPosSession();
      }, timeoutSeconds * 1000);
    };

    const events = ["pointerdown", "keydown"] as const;
    events.forEach((event) => window.addEventListener(event, arm));
    arm();
    return () => {
      events.forEach((event) => window.removeEventListener(event, arm));
      window.clearTimeout(warningTimer);
      window.clearTimeout(resetTimer);
    };
  }, [paymentProtected, session, timeoutSeconds]);

  if (!session) {
    return <div className="pos-loading">กำลังเตรียม POS</div>;
  }
  const currentSession = session;

  function goBack() {
    const previous: Partial<Record<PosStep, PosStep>> = {
      LANGUAGE: "ATTRACT",
      SERVICE: "LANGUAGE",
      MACHINE: "SERVICE",
      PROGRAM: "MACHINE",
      REVIEW: "PROGRAM",
      PAYMENT: "REVIEW",
    };
    const step = previous[currentSession.step];
    if (step) savePosSession({ ...currentSession, step });
  }

  return (
    <main
      className="pos-app"
      data-contrast={highContrast ? "high" : "standard"}
      data-text={largeText ? "large" : "standard"}
    >
      {session.step !== "ATTRACT" && (
        <header className="pos-header">
          <button type="button" className="pos-brand" onClick={() => resetPosSession()}>
            {brandAssets.logoHorizontal && (
              <Image src={brandAssets.logoHorizontal} width={400} height={114} alt="RICHIMO" />
            )}
            <strong>SMART POS</strong>
          </button>
          <div className="pos-header__branch">
            <strong>{demoBranch.name}</strong>
            <span>Session: {session.sessionId.slice(-4)}</span>
          </div>
          <div className="pos-header__tools">
            <button type="button" onClick={() => choosePosLanguage(nextLanguage(session.language))}>
              <Languages aria-hidden />
              {languageLabel(session.language)}
            </button>
            <button type="button" onClick={() => setLargeText((value) => !value)}>
              <Accessibility aria-hidden />
              ตัวอักษร
            </button>
            <button type="button" onClick={() => setHighContrast((value) => !value)}>
              <ShieldCheck aria-hidden />
              คอนทราสต์
            </button>
            <button type="button" onClick={() => setHelpOpen((value) => !value)}>
              <CircleHelp aria-hidden />
              ช่วยเหลือ
            </button>
          </div>
        </header>
      )}

      {timeoutWarning && session.step !== "ATTRACT" && (
        <div className="pos-timeout" role="alert">
          <Clock3 aria-hidden />
          <span>
            {paymentProtected
              ? "หน้าชำระเงินยังไม่ถูกรีเซ็ต ระบบกำลังรักษารายการของคุณ"
              : "ไม่มีการใช้งาน ระบบจะกลับหน้าเริ่มต้นเร็ว ๆ นี้"}
          </span>
          <Button size="pos" variant="secondary" onClick={() => setTimeoutWarning(false)}>
            ใช้งานต่อ
          </Button>
        </div>
      )}

      {helpOpen && (
        <div className="pos-help" role="status">
          <strong>ต้องการความช่วยเหลือ?</strong>
          <span>แสดงรหัสสาขา RCH-S71 ให้พนักงาน หรือกดปิดเพื่อทำรายการต่อ</span>
          <Button size="pos" variant="secondary" onClick={() => setHelpOpen(false)}>
            ปิด
          </Button>
        </div>
      )}

      {session.step === "ATTRACT" ? (
        <Attract
          onStart={beginPosSession}
          onLanguage={(language) => {
            beginPosSession();
            choosePosLanguage(language);
          }}
        />
      ) : (
        <div className="pos-content">
          <aside className="pos-steps" aria-label="ขั้นตอนการใช้บริการ">
            {["บริการ", "เครื่อง", "โปรแกรม", "ชำระเงิน", "เริ่มเครื่อง"].map(
              (label, index) => (
                <span key={label} className={stepIndex(session.step) >= index ? "is-active" : ""}>
                  {index + 1}
                  <small>{label}</small>
                </span>
              ),
            )}
          </aside>
          <section className="pos-stage">
            {session.step !== "LANGUAGE" &&
              !["PAYMENT_CONFIRMED", "COMMAND", "ACTIVE", "RECEIPT", "RECOVERY"].includes(
                session.step,
              ) && (
                <button type="button" className="pos-back" onClick={goBack}>
                  ← ย้อนกลับ
                </button>
              )}
            <PosStepContent session={session} searchParams={searchParams} />
          </section>
        </div>
      )}
    </main>
  );
}

function Attract({
  onStart,
  onLanguage,
}: {
  onStart: () => void;
  onLanguage: (language: PosLanguage) => void;
}) {
  return (
    <section className="pos-attract">
      <div className="pos-attract__machine" aria-hidden>
        <div className="pos-attract__machine-glow" />
        <Image
          src={productAssets.washer}
          width={800}
          height={1115}
          alt=""
          priority
          loading="eager"
        />
        <div className="pos-attract__machine-status">
          <span><span aria-hidden /> พร้อมใช้งาน</span>
          <strong>เครื่อง 03</strong>
        </div>
      </div>
      <div className="pos-attract__content">
        <div className="pos-attract__logo">
          {brandAssets.logoHorizontal && (
            <Image src={brandAssets.logoHorizontal} width={400} height={114} alt="RICHIMO" priority />
          )}
        </div>
        <div className="pos-attract__copy">
          <p>CLEAN INDUSTRIAL HOSPITALITY</p>
          <h1>ซักสะอาด<br />เริ่มง่าย มั่นใจทุกขั้นตอน</h1>
          <span>เลือกเครื่อง ชำระเงิน และติดตามสถานะได้จากหน้าจอนี้</span>
        </div>
        <div className="pos-attract__facts">
          <div><strong>1</strong><span>เครื่องว่าง</span></div>
          <div><strong>25–42</strong><span>นาทีต่อรอบ</span></div>
          <div><strong>50</strong><span>บาท เริ่มต้น</span></div>
        </div>
        <Button size="pos-primary" onClick={onStart}>
          แตะหน้าจอเพื่อเริ่มใช้บริการ
        </Button>
        <div className="pos-attract__footer">
          <span>{demoBranch.name}</span>
          <div className="pos-attract__language-controls" aria-label="เลือกภาษา">
            <button type="button" onClick={() => onLanguage("th")}>ไทย</button>
            <button type="button" onClick={() => onLanguage("en")}>English</button>
            <button type="button" onClick={() => onLanguage("zh")}>中文</button>
          </div>
        </div>
      </div>
    </section>
  );
}

function PosStepContent({
  session,
  searchParams,
}: {
  session: NonNullable<ReturnType<typeof usePosSession>>;
  searchParams: ReturnType<typeof useSearchParams>;
}) {
  const [selectedProgram, setSelectedProgram] = useState("standard");
  const [paymentMethod, setPaymentMethod] = useState<"qr" | "coin">("qr");
  const [processing, setProcessing] = useState(false);
  const pipelineStarted = useRef(false);
  const program = getProgram(session.programId);
  const enabledServices = getEnabledServices(demoBranch.capabilities);

  useEffect(() => {
    if (session.step !== "PAYMENT_CONFIRMED" || pipelineStarted.current) return;
    pipelineStarted.current = true;
    let alive = true;
    async function run() {
      await new Promise((resolve) => window.setTimeout(resolve, 500));
      if (!alive) return;
      sendPosStartCommand();
      const result = await confirmPosMachineRunning(
        searchParams.get("scenario") === "recovery" ? "recovery" : "success",
      );
      if (!alive) return;
      void result;
    }
    void run();
    return () => {
      alive = false;
    };
  }, [searchParams, session.step]);

  useEffect(() => {
    if (session.step !== "ACTIVE") return;
    const timer = window.setTimeout(() => finishPosSession(), 1000);
    return () => window.clearTimeout(timer);
  }, [session.step]);

  if (session.step === "LANGUAGE") {
    return (
      <PosSection title="เลือกภาษา / Choose language / 选择语言">
        <div className="pos-language-grid">
          <Button size="pos-primary" onClick={() => choosePosLanguage("th")}>ไทย</Button>
          <Button size="pos-primary" variant="secondary" onClick={() => choosePosLanguage("en")}>English</Button>
          <Button size="pos-primary" variant="secondary" onClick={() => choosePosLanguage("zh")}>中文</Button>
        </div>
      </PosSection>
    );
  }

  if (session.step === "SERVICE") {
    return (
      <PosSection title={copy[session.language].services}>
        <div className="pos-service-grid">
          {enabledServices.map((service) => (
            <ServiceCard
              key={service.id}
              density="pos"
              title={service.name}
              description={service.description}
              meta={service.id === "wash" ? "มีเครื่องว่าง 1 เครื่อง" : "เปิดให้บริการ"}
              disabled={service.id !== "wash"}
              onClick={service.id === "wash" ? choosePosService : undefined}
            />
          ))}
        </div>
      </PosSection>
    );
  }

  if (session.step === "MACHINE") {
    return (
      <PosSection title={copy[session.language].machine}>
        <div className="pos-machine-grid">
          <MachineCard
            density="pos"
            number="03"
            type="เครื่องซัก 14 กก."
            status="available"
            detail="แถวซ้าย เครื่องที่ 3"
            price="เริ่ม 50 บาท"
          />
          <button className="pos-machine-action" onClick={() => choosePosMachine("washer-03")}>
            เลือกเครื่อง 03
          </button>
          <MachineCard
            density="pos"
            number="04"
            type="เครื่องซัก 14 กก."
            status="maintenance"
            detail="ปิดซ่อม กรุณาเลือกเครื่องอื่น"
            price="ไม่พร้อมใช้งาน"
            disabled
          />
        </div>
      </PosSection>
    );
  }

  if (session.step === "PROGRAM") {
    return (
      <PosSection title={copy[session.language].program}>
        <div className="pos-program-grid">
          {programs.map((item) => (
            <ProgramCard
              key={item.id}
              density="pos"
              title={item.name}
              description={item.suitableFor}
              meta={`${item.temperature} · ${item.durationMinutes} นาที · ${item.price} บาท`}
              selected={selectedProgram === item.id}
              onClick={() => setSelectedProgram(item.id)}
            />
          ))}
        </div>
        <Button size="pos-primary" onClick={() => choosePosProgram(selectedProgram)}>
          ตรวจสอบรายการ
        </Button>
      </PosSection>
    );
  }

  if (session.step === "REVIEW" && program) {
    return (
      <PosSection title="ตรวจสอบรายการก่อนชำระเงิน">
        <div className="pos-review-grid">
          <OrderSummary title="รายการของคุณ">
            <div className="pos-summary">
              <span>เครื่อง</span><strong>03</strong>
              <span>โปรแกรม</span><strong>{program.name}</strong>
              <span>เวลา</span><strong>{program.durationMinutes} นาที</strong>
            </div>
            <PriceBreakdown
              rows={[{ label: program.name, value: `${program.price} บาท` }]}
              total={`${program.price} บาท`}
            />
          </OrderSummary>
          <div className="pos-payment-options">
            <PaymentMethodCard
              title="QR PromptPay"
              description="ตรวจสอบยอดอัตโนมัติ"
              selected={paymentMethod === "qr"}
            />
            <button type="button" onClick={() => setPaymentMethod("qr")} className="pos-option-overlay" aria-label="เลือก QR PromptPay" />
            <PaymentMethodCard
              title="ชำระด้วยเหรียญ"
              description="รองรับตาม capability ของสาขา"
              selected={paymentMethod === "coin"}
            />
            <button type="button" onClick={() => setPaymentMethod("coin")} className="pos-option-overlay pos-option-overlay--second" aria-label="เลือกชำระด้วยเหรียญ" />
            <Button size="pos-primary" onClick={() => openPosPayment(paymentMethod)}>
              ไปหน้าชำระเงิน
            </Button>
          </div>
        </div>
      </PosSection>
    );
  }

  if (session.step === "PAYMENT" && session.payment) {
    const inserted = session.payment.insertedAmount ?? 0;
    const remaining = session.payment.amount - inserted;
    return (
      <PosSection title="กำลังรอการชำระเงิน">
        <div className="pos-payment">
          <div className="pos-payment__amount">
            <span>ยอดที่ต้องชำระ</span>
            <strong>{session.payment.amount} บาท</strong>
          </div>
          {session.paymentMethod === "qr" ? (
            <div className="pos-qr">
              <QrCode aria-hidden />
              <strong>QR PROMPTPAY MOCK</strong>
              <span>หมดอายุใน 04:59 · ตรวจสอบยอดอัตโนมัติ</span>
            </div>
          ) : (
            <div className="pos-coin">
              <Coins aria-hidden />
              <span>ใส่แล้ว</span>
              <strong>{inserted} บาท</strong>
              <span>เหลือ {remaining} บาท</span>
              <Button size="pos" variant="secondary" onClick={() => insertMockCoin(10)}>
                จำลองใส่เหรียญ 10 บาท
              </Button>
              <Button size="pos" variant="secondary" onClick={() => insertMockCoin(50)}>
                จำลองใส่เหรียญ 50 บาท
              </Button>
            </div>
          )}
          <Panel title="กรุณาอย่าชำระซ้ำ" tone="warning">
            <p>หากเครือข่ายขาด ระบบจะตรวจสอบ transaction เดิมก่อนเสมอ</p>
          </Panel>
          <Button
            size="pos-primary"
            loading={processing}
            disabled={session.paymentMethod === "coin" && remaining > 0}
            onClick={async () => {
              setProcessing(true);
              await confirmPosPayment();
              setProcessing(false);
            }}
          >
            {session.paymentMethod === "coin" ? "ยืนยันยอดเหรียญ" : "จำลองชำระ QR สำเร็จ"}
          </Button>
        </div>
      </PosSection>
    );
  }

  if (session.step === "PAYMENT_CONFIRMED") {
    return <ProcessState title="ชำระเงินสำเร็จ" detail="กำลังเตรียมคำสั่งเริ่มเครื่อง" icon="paid" />;
  }

  if (session.step === "COMMAND") {
    return <ProcessState title="เครื่องตอบรับคำสั่งแล้ว" detail="กำลังรอ telemetry ยืนยันว่าเครื่องเริ่มทำงาน" icon="command" />;
  }

  if (session.step === "ACTIVE") {
    return <ProcessState title="เครื่องเริ่มทำงานแล้ว" detail="เครื่อง 03 กำลังทำงาน กรุณานำผ้าไปใส่ตามคำแนะนำหน้าเครื่อง" icon="active" />;
  }

  if (session.step === "RECOVERY") {
    return (
      <PosSection title="เราได้รับเงินแล้ว แต่เครื่องยังไม่เริ่มทำงาน">
        <div className="pos-recovery">
          <Panel title="กรุณาอย่าชำระเงินซ้ำ" tone="warning">
            <p>ยอดชำระได้รับการยืนยันแล้ว ระบบเก็บ command เดิมไว้ตรวจสอบ</p>
          </Panel>
          <div className="recovery-code">
            <ShieldCheck aria-hidden />
            <span>รหัสสำหรับพนักงาน</span>
            <strong>{session.recoveryCode}</strong>
          </div>
          <Button
            size="pos-primary"
            leadingIcon={<RotateCcw aria-hidden />}
            onClick={() => {
              savePosSession({ ...session, step: "COMMAND", command: session.command ? { ...session.command, status: "ACCEPTED" } : undefined });
              void confirmPosMachineRunning("success");
            }}
          >
            ลองคำสั่งเดิมอย่างปลอดภัย
          </Button>
          <Button size="pos" variant="secondary">เรียกพนักงาน</Button>
        </div>
      </PosSection>
    );
  }

  if (session.step === "RECEIPT" && program) {
    return (
      <PosSection title="เริ่มเครื่องเรียบร้อย">
        <div className="pos-receipt">
          <CheckCircle2 aria-hidden />
          <h2>เครื่อง 03 เริ่มทำงานแล้ว</h2>
          <p>รับใบเสร็จด้วยรหัส {session.receiptCode}</p>
          <PriceBreakdown
            rows={[{ label: program.name, value: `${program.price} บาท` }]}
            total={`${session.payment?.amount ?? program.price} บาท`}
          />
          <Button size="pos-primary" onClick={() => resetPosSession()}>
            เสร็จสิ้นและล้างข้อมูล
          </Button>
        </div>
      </PosSection>
    );
  }

  return <div className="pos-loading">กำลังโหลดสถานะ</div>;
}

function PosSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="pos-section">
      <h1>{title}</h1>
      {children}
    </div>
  );
}

function ProcessState({
  title,
  detail,
  icon,
}: {
  title: string;
  detail: string;
  icon: "paid" | "command" | "active";
}) {
  return (
    <div className="pos-process" role="status" aria-live="polite">
      <div className={`pos-process__icon is-${icon}`}>
        {icon === "paid" ? <Banknote aria-hidden /> : icon === "active" ? <WashingMachine aria-hidden /> : <Clock3 aria-hidden />}
      </div>
      <h1>{title}</h1>
      <p>{detail}</p>
      <StateTimeline
        items={[
          { label: "ชำระเงินสำเร็จ", detail: "Backend ยืนยันยอด", state: icon === "paid" ? "current" : "complete" },
          { label: "ส่งคำสั่งไปที่เครื่อง", detail: "Gateway acknowledgement", state: icon === "command" ? "current" : icon === "active" ? "complete" : "upcoming" },
          { label: "เครื่องเริ่มทำงานแล้ว", detail: "Telemetry ยืนยัน", state: icon === "active" ? "current" : "upcoming" },
        ]}
      />
    </div>
  );
}

function nextLanguage(language: PosLanguage): PosLanguage {
  return language === "th" ? "en" : language === "en" ? "zh" : "th";
}

function languageLabel(language: PosLanguage) {
  return language === "th" ? "ไทย" : language === "en" ? "EN" : "中文";
}

function stepIndex(step: PosStep) {
  const indexes: Record<PosStep, number> = {
    ATTRACT: -1,
    LANGUAGE: -1,
    SERVICE: 0,
    MACHINE: 1,
    PROGRAM: 2,
    REVIEW: 3,
    PAYMENT: 3,
    PAYMENT_CONFIRMED: 3,
    COMMAND: 4,
    ACTIVE: 4,
    RECEIPT: 4,
    RECOVERY: 4,
  };
  return indexes[step];
}
