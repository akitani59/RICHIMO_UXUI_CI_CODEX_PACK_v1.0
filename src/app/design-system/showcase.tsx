"use client";

import {
  Accessibility,
  AlertTriangle,
  CheckCircle2,
  Languages,
  Play,
  RotateCcw,
} from "lucide-react";
import { useState } from "react";
import {
  Button,
  ConfirmDialog,
  ConnectivityBanner,
  MachineCard,
  OrderSummary,
  Panel,
  PaymentMethodCard,
  PriceBreakdown,
  ProgramCard,
  ServiceCard,
  StateTimeline,
  StatusBadge,
} from "@/design-system";
import { missingBrandAssets } from "@/brand/brand-assets";

const statuses = [
  "available",
  "running",
  "waiting",
  "maintenance",
  "offline",
  "error",
] as const;

export function DesignSystemShowcase() {
  const [selectedProgram, setSelectedProgram] = useState("standard");
  const [highContrast, setHighContrast] = useState(false);

  return (
    <main
      className="showcase"
      data-contrast={highContrast ? "high" : "standard"}
    >
      <header className="showcase__hero">
        <div>
          <p className="r-eyebrow">PHASE 02 REVIEW SURFACE</p>
          <h1>RICHIMO Design System</h1>
          <p>
            Clean-Tech Confidence สำหรับ Mobile PWA, POS 21 นิ้ว และ Operator
          </p>
        </div>
        <div className="showcase__tools">
          <Button
            variant="secondary"
            leadingIcon={<Accessibility aria-hidden />}
            aria-pressed={highContrast}
            onClick={() => setHighContrast((value) => !value)}
          >
            คอนทราสต์สูง
          </Button>
          <Button variant="quiet" leadingIcon={<Languages aria-hidden />}>
            ไทย / EN / 中文
          </Button>
        </div>
      </header>

      <ConnectivityBanner state="online" />

      <section className="showcase__section">
        <div className="showcase__heading">
          <p className="r-eyebrow">BRAND FOUNDATION</p>
          <h2>Logo และสี</h2>
        </div>
        <div className="showcase__grid showcase__grid--2">
          <Panel title="Official logo">
            <div className="brand-placeholder" role="status">
              <strong>RICHIMO</strong>
              <span>Approved CI direction · vector master required</span>
            </div>
            <p className="r-note">
              ใช้สี CI ใหม่แล้ว แต่ยังไม่วาดหรือดัดแปลงโลโก้ระหว่างรอไฟล์จริง:{" "}
              {missingBrandAssets.join(", ")}
            </p>
          </Panel>
          <Panel title="Approved CI palette">
            <div className="swatches">
              <span className="swatch swatch--teal">Deep Teal · #0D7377</span>
              <span className="swatch swatch--gold">Warm Gold · #D4AF37</span>
              <span className="swatch swatch--cream">Soft Cream · #FFF8E7</span>
              <span className="swatch swatch--charcoal">Charcoal · #36454F</span>
            </div>
            <p className="r-note">
              Gold ใช้เป็น accent; ข้อความและ CTA หลักใช้ Charcoal หรือ Deep Teal
              เพื่อรักษา contrast
            </p>
          </Panel>
        </div>
      </section>

      <section className="showcase__section">
        <div className="showcase__heading">
          <p className="r-eyebrow">ACTION PRIMITIVES</p>
          <h2>Button states และ touch variants</h2>
        </div>
        <div className="showcase__surface">
          <div className="button-row">
            <Button leadingIcon={<Play aria-hidden />}>เริ่มใช้บริการ</Button>
            <Button variant="secondary">ย้อนกลับ</Button>
            <Button variant="quiet">ขอความช่วยเหลือ</Button>
            <Button variant="danger" leadingIcon={<AlertTriangle aria-hidden />}>
              หยุดเครื่อง
            </Button>
            <Button loading>กำลังตรวจสอบ</Button>
            <Button disabled>ไม่พร้อมใช้งาน</Button>
          </div>
          <div className="button-row">
            <Button size="mobile-lg">Mobile large 48+</Button>
            <Button size="pos">POS secondary 72+</Button>
            <Button size="pos-primary">POS primary 88</Button>
          </div>
        </div>
      </section>

      <section className="showcase__section">
        <div className="showcase__heading">
          <p className="r-eyebrow">STATUS SEMANTICS</p>
          <h2>ข้อความ + ไอคอน + สี</h2>
        </div>
        <div className="showcase__surface status-row">
          {statuses.map((status) => (
            <StatusBadge key={status} tone={status} />
          ))}
        </div>
      </section>

      <section className="showcase__section">
        <div className="showcase__heading">
          <p className="r-eyebrow">DISCOVERY CARDS</p>
          <h2>Mobile และ POS variants</h2>
        </div>
        <div className="showcase__grid showcase__grid--2">
          <div>
            <h3 className="showcase__subhead">Mobile</h3>
            <div className="card-stack">
              <ServiceCard
                title="ซักผ้า"
                description="เลือกเครื่องและโปรแกรมที่เหมาะกับคุณ"
                meta="มีเครื่องว่าง 4 เครื่อง"
              />
              <ProgramCard
                title="ซักมาตรฐาน"
                description="เหมาะสำหรับเสื้อผ้าทั่วไป"
                meta="35 นาที · 60 บาท"
                selected={selectedProgram === "standard"}
                onClick={() => setSelectedProgram("standard")}
              />
              <ProgramCard
                title="ซักน้ำอุ่น"
                description="เหมาะสำหรับผ้าที่ต้องการดูแลเพิ่ม"
                meta="42 นาที · 75 บาท"
                selected={selectedProgram === "warm"}
                onClick={() => setSelectedProgram("warm")}
              />
            </div>
          </div>
          <div>
            <h3 className="showcase__subhead">POS</h3>
            <div className="card-stack">
              <MachineCard
                density="pos"
                number="03"
                type="เครื่องซัก 14 กก."
                status="available"
                detail="พร้อมใช้งานตอนนี้"
                price="เริ่ม 60 บาท"
              />
              <MachineCard
                density="pos"
                number="04"
                type="เครื่องซัก 14 กก."
                status="maintenance"
                detail="กรุณาเลือกเครื่องอื่น"
                price="ปิดให้บริการ"
                disabled
              />
            </div>
          </div>
        </div>
      </section>

      <section className="showcase__section">
        <div className="showcase__heading">
          <p className="r-eyebrow">TRANSACTION</p>
          <h2>Payment และ explicit state</h2>
        </div>
        <div className="showcase__grid showcase__grid--2">
          <OrderSummary title="สรุปรายการ">
            <PriceBreakdown
              rows={[
                { label: "ซักมาตรฐาน", value: "60 บาท" },
                { label: "น้ำยาปรับผ้านุ่ม", value: "10 บาท" },
              ]}
              total="70 บาท"
            />
            <PaymentMethodCard
              title="QR PromptPay"
              description="ตรวจสอบยอดอัตโนมัติ"
              selected
            />
          </OrderSummary>
          <StateTimeline
            items={[
              {
                label: "ชำระเงินสำเร็จ",
                detail: "Backend ยืนยันยอดแล้ว",
                state: "complete",
              },
              {
                label: "กำลังส่งคำสั่งไปที่เครื่อง",
                detail: "ยังไม่ถือว่าเครื่องเริ่มทำงาน",
                state: "current",
              },
              {
                label: "เครื่องเริ่มทำงานแล้ว",
                detail: "รอ telemetry ยืนยัน",
                state: "upcoming",
              },
            ]}
          />
        </div>
      </section>

      <section className="showcase__section">
        <div className="showcase__heading">
          <p className="r-eyebrow">FAILURE AND CONFIRMATION</p>
          <h2>Recovery และ dangerous action</h2>
        </div>
        <div className="showcase__grid showcase__grid--2">
          <Panel title="เราได้รับเงินแล้ว แต่เครื่องยังไม่เริ่มทำงาน" tone="warning">
            <p>กรุณาอย่าชำระเงินซ้ำ ระบบกำลังตรวจสอบคำสั่งเดิม</p>
            <Button variant="secondary" leadingIcon={<RotateCcw aria-hidden />}>
              ตรวจสอบอีกครั้ง
            </Button>
          </Panel>
          <Panel title="Operator confirmation" tone="danger">
            <p>คำสั่งหยุดเครื่องต้องมีสิทธิ์ เหตุผล และ audit record</p>
            <ConfirmDialog
              trigger={
                <Button variant="danger">เปิดตัวอย่างการยืนยัน</Button>
              }
              title="ยืนยันการหยุดเครื่อง 03"
              description="เครื่องอาจมีผ้าของลูกค้าอยู่ กรุณาตรวจสอบพื้นที่และบันทึกเหตุผลก่อนดำเนินการ"
              confirmLabel="ยืนยันและบันทึกเหตุผล"
              tone="danger"
            />
          </Panel>
        </div>
      </section>

      <footer className="showcase__footer">
        <CheckCircle2 aria-hidden />
        <p>
          รองรับ keyboard focus, reduced motion, high contrast และข้อความไทยยาว
          โดยไม่มี page-specific component
        </p>
      </footer>
    </main>
  );
}
