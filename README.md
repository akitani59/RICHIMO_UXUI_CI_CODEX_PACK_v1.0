# RICHIMO UX/UI + CI + Product Logic Pack v1.0

ชุด Requirement สำหรับทีม Grammick House และ Codex เพื่อออกแบบและพัฒนา **RICHIMO New-Tech Control Shop** ครอบคลุม

1. Customer Mobile WebApp / PWA
2. 21-inch In-store POS / Kiosk
3. Operator Mode สำหรับทีมหน้าร้านและช่าง
4. Shared Design System, Brand CI, Machine-control logic และ Acceptance Criteria

## เป้าหมาย

สร้างประสบการณ์ที่ทำให้ลูกค้าเข้าใจและเริ่มใช้งานเครื่องในร้านได้ภายในเวลาอันสั้น โดยระบบเดียวรองรับเครื่องซัก เครื่องอบ น้ำดื่ม น้ำแข็ง EV Charger, Locker และบริการฝากซักตาม Capability ของแต่ละสาขา

ระบบต้องดูเป็น **Clean-Tech Utility Platform** ไม่ใช่แอป Marketplace ร้านซักทั่วไป และไม่ใช่ Dashboard โรงงานที่ซับซ้อนเกินไป

## วิธีใช้กับ Codex

1. วางโฟลเดอร์นี้ที่ root ของ repository
2. ใส่ Logo/Brand assets จริงไว้ที่ `assets/brand-source/` หรือ path ที่ทีมใช้งาน
3. เปิด repository ด้วย Codex
4. เริ่มจากอ่าน `CODEX_START_HERE.md`
5. ให้ Codex อ่าน `AGENTS.md` และทำงานตาม `.agent/PLANS.md`
6. รันงานตาม prompt ใน `prompts/` ทีละ Phase

## ลำดับเอกสารสำคัญ

- `AGENTS.md` - กฎประจำโครงการสำหรับ Codex
- `CODEX_START_HERE.md` - จุดเริ่มงาน
- `MASTER_CODEX_PROMPT.md` - คำสั่งรวมสำหรับเริ่มสร้าง Prototype
- `docs/01_PRODUCT_REQUIREMENTS.md` - Requirement หลัก
- `docs/02_BRAND_CI.md` - Brand/Visual CI
- `docs/03_UX_ARCHITECTURE.md` - Information Architecture และหน้าจอ
- `docs/04_POS_KIOSK_SPEC.md` - จอ 21 นิ้ว
- `docs/05_MOBILE_SPEC.md` - Mobile/PWA
- `docs/06_MACHINE_CONTROL_LOGIC.md` - Machine state และคำสั่ง
- `docs/07_DESIGN_SYSTEM.md` - Components และ tokens
- `docs/08_ACCEPTANCE_QA.md` - เกณฑ์ตรวจรับ

## แนวทาง Architecture ที่แนะนำ

### Prototype / Sales Demo

ใช้ Next.js WebApp เดียว แต่แยก Route Group:

```txt
/customer/*
/pos/*
/operator/*
/admin/*
/demo/*
```

### Production

แยก Deployable Apps ใน Monorepo:

```txt
apps/customer-pwa
apps/pos-kiosk
apps/operator-console
packages/design-tokens
packages/ui-web
packages/domain
packages/machine-sdk
packages/api-client
packages/mock-gateway
```

Mobile Native ผ่าน Expo เป็น Phase หลังจาก PWA และ Machine API เสถียรแล้ว ไม่ควรแยก codebase native ตั้งแต่วันแรกโดยไม่จำเป็น

## Important

- สี CI หลักใน `design-tokens/` ใช้ทิศทางที่อนุมัติแล้วจาก reference board;
  geometry และสีละเอียดของโลโก้ยังรอ vector master
- ห้ามวาด Logo ใหม่จากการคาดเดา
- ห้าม Copy layout จาก Behance ตรง ๆ ให้ใช้เป็น Pattern Research เท่านั้น
- ห้ามให้ UI ส่งคำสั่งเปิดเครื่องตรงถึง Hardware โดยไม่มี Backend authorization และ audit log

## Current Implementation

RICHIMO V1 prototype phases are implemented:

- Shared design tokens and component review surface
- Customer mobile PWA flow
- 21-inch POS/kiosk flow with timeout and recovery behavior
- Operator console with role policy, typed gateway commands, and audit records
- Phase 06 product review and automated quality gates

### Run locally

```bash
npm install
npm run dev
```

Open:

- `/` - implementation status entry
- `/design-system` - tokens, components, responsive variants, interaction
  states, payment/machine state separation, recovery, and confirmation examples
- `/mobile` - customer mobile home and self-service entry
- `/mobile/scan` - mock QR scan
- `/mobile/machines/washer-03` - machine confirmation
- `/mobile/sessions/new/program` - program selection
- `/mobile/sessions/new/review` - price/time review
- `/mobile/sessions/new/payment` - mock payment
- `/mobile/sessions/session-richimo-4821` - reloadable active session
- `/mobile/recovery/RCM-4821` - paid-not-started recovery
- `/pos` - public kiosk flow
- `/pos?scenario=recovery` - paid-not-started POS recovery
- `/operator/login` - operator entry
- `/operator` - branch overview
- `/operator/machines/washer-04` - machine detail and guarded commands

Operator demo credentials:

- Staff PIN: `1234`
- Manager PIN: `9999`

### Quality commands

```bash
npm run tokens
npm run lint
npm run typecheck
npm run test
npm run test:e2e
npm run build
```

`design-tokens/tokens.css` is generated from `design-tokens/tokens.json`.
Official logo files are still missing, so the showcase uses a labelled neutral
asset placeholder rather than a fabricated logo.

The PWA manifest and offline shell are present. App icons are intentionally
omitted until approved official icon artwork is supplied.

Review evidence is documented in `REVIEW_REPORT.md`. Responsive screenshots are
stored in `test-artifacts/`.
