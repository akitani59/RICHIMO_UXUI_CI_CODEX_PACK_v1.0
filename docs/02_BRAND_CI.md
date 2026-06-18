# 02 - RICHIMO Brand CI for Digital Product

> Update June 16, 2026: new CI reference images have been audited. Read
> `docs/13_RICHIMO_BRAND_CI_AUDIT.md` for the current palette, logo analysis,
> accessibility findings, confidence levels, and required master assets. The
> color table below is retained as historical provisional direction only.

## Brand Concept

# CLEAN TECH CONFIDENCE

RICHIMO ไม่ใช่เพียงร้านซักผ้า แต่เป็นระบบบริการอัตโนมัติประจำชุมชน CI จึงต้องสื่อ 3 อย่างพร้อมกัน

1. Clean - สะอาด โปร่ง หายใจได้
2. Tech - เชื่อมต่อ ควบคุม ตรวจสอบได้
3. Confidence - การเงินและเครื่องจักรมีสถานะชัดเจน

## Brand Personality

- Friendly, not childish
- Smart, not complicated
- Premium, not luxury
- Energetic, not noisy
- Safe, not bureaucratic

## Logo Rules

- ใช้ Logo จริงจาก Brand assets เท่านั้น
- ห้าม redraw, stretch, recolor หรือใส่ effect โดยไม่มีไฟล์มาตรฐาน
- Codex ต้องสร้าง `brand-assets.ts` mapping จากไฟล์ที่พบ
- รองรับ logo-horizontal, logo-mark, monochrome-light, monochrome-dark
- Clear space ขั้นต่ำเท่ากับความสูงของตัวอักษร `R`
- POS attract screen ใช้ Horizontal Logo
- Mobile header ใช้ Mark + Wordmark ตามพื้นที่

## Historical Provisional Color Direction

สีจริงต้อง Audit จาก Logo ก่อน final approve

| Token | Fallback | Purpose |
|---|---:|---|
| richimo.navy.900 | #0B1F3A | Trust, headers, POS frame |
| richimo.blue.600 | #1677FF | Primary action |
| richimo.aqua.500 | #19C2E6 | Clean-tech accent |
| richimo.sky.100 | #EAF8FC | Soft surfaces |
| richimo.white | #FFFFFF | Main surface |
| richimo.ink.900 | #101828 | Main text |
| richimo.slate.600 | #475467 | Secondary text |
| status.success | #0E9F6E | Complete/available |
| status.warning | #F79009 | Waiting/attention |
| status.danger | #D92D20 | Error/out of service |
| status.info | #1570EF | Processing/running |

### Color Usage

- Primary Blue = action
- Aqua = accent, progress, water/clean motif
- Green = available/success only
- Orange = waiting/coin/payment attention
- Red = failure, stop, maintenance only
- ห้ามใช้ gradient บนข้อความ
- ห้ามใช้สีมากกว่า 1 status color ใน CTA เดียว

## Typography

### Thai

- Preferred: Noto Sans Thai
- Alternative: IBM Plex Sans Thai

### English / Numerals

- Inter หรือ Font เดียวกับ Thai หากทดสอบ numeral แล้วชัดเจน

### POS Type Scale (1920x1080)

- Display: 56/64, 700
- H1: 44/52, 700
- H2: 34/42, 700
- Body Large: 28/38, 500
- Body: 24/34, 400
- Label: 20/28, 600
- Price/Timer: 64-88, 700

### Mobile Type Scale

- Display: 32/40
- H1: 28/36
- H2: 22/30
- Body: 16/24
- Label: 14/20
- Caption: 12/18

## Shape Language

- Mobile cards: radius 20-24
- POS cards: radius 24-32
- Buttons: radius 14 mobile, 20 POS
- Status pill: full radius
- Avoid excessive glassmorphism
- Shadows should be soft and functional, not decorative

## Iconography

- Lucide line icons as baseline
- Stroke 2 on mobile, 2.25-2.5 on POS
- Custom machine icons may be filled silhouettes for fast recognition
- Text label required for main actions
- Do not use icon-only critical actions

## Motion

- Duration: 120-240ms for UI feedback
- Progress motion may loop gently
- No celebration animation longer than 1 second on POS
- Payment and machine-start states use calm, explicit transitions
- Respect reduced-motion setting

## Photography / Illustration

- Use real clean store/machine photography where possible
- Avoid stock photos that imply home laundry service if screen controls machines
- Illustrations should use simple geometric wash/water motion

## Tone of Voice

Use short, direct, reassuring Thai

Preferred:
- `เลือกเครื่องที่ต้องการใช้`
- `ชำระเงินสำเร็จ กำลังส่งคำสั่งไปที่เครื่อง`
- `เครื่องเริ่มทำงานแล้ว`
- `ยังไม่หักเงิน กรุณาลองใหม่`

Avoid:
- `Transaction processing initiated`
- `เกิดข้อผิดพลาด Unknown`
- `กรุณารอสักครู่...` โดยไม่บอกว่ารออะไร
