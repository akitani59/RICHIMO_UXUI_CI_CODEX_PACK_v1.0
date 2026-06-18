# 01 - Product Requirements

## 1. Product Name

**RICHIMO Control Shop**  
Working names:

- Customer: RICHIMO App
- In-store: RICHIMO Smart POS
- Operator: RICHIMO Store Control
- Platform: RICHIMO OS

## 2. Product Objective

ให้ลูกค้าเลือกบริการ ชำระเงิน สั่งงานเครื่อง ติดตามสถานะ และรับความช่วยเหลือได้จาก Mobile หรือ POS โดยใช้ Domain และ Transaction เดียวกัน

## 3. Personas

### P1 - ลูกค้าหน้าร้านครั้งแรก

ต้องการเริ่มใช้งานเร็ว ไม่รู้หมายเลขเครื่องหรือขั้นตอน

### P2 - ลูกค้าประจำผ่าน Mobile

ต้องการสแกนเครื่อง ใช้คูปอง จ่ายเงิน และดูเวลาคงเหลือ

### P3 - ลูกค้าที่ไม่มี Smartphone

ต้องใช้ POS และ QR/เหรียญได้ครบ

### P4 - พนักงาน/Operator

ต้องดูสถานะ ช่วยลูกค้า Restart/Cancel/Refund ตามสิทธิ และบันทึกเหตุผล

### P5 - ช่าง

ต้องเห็น Error code, telemetry, command log และประวัติซ่อม

### P6 - เจ้าของ/นักลงทุน

ต้องเห็นรายได้ สถานะเครื่อง Downtime และเหตุการณ์ที่ตรวจสอบได้

## 4. Service Capabilities

แต่ละสาขามี `branchCapabilities` ซึ่งเปิด/ปิด Module ได้ เช่น

```txt
SELF_SERVICE_WASH
SELF_SERVICE_DRY
WATER_VENDING
ICE_VENDING
EV_CHARGING
LAUNDRY_LOCKER
DROP_OFF_LAUNDRY
PICKUP_DELIVERY
MEMBERSHIP
COUPON
COIN_PAYMENT
QR_PAYMENT
WALLET_PAYMENT
```

UI ต้องไม่แสดงบริการที่สาขาไม่ได้เปิดใช้งาน

## 5. Core Customer Jobs

1. เลือกสาขาหรือยืนยันสาขาปัจจุบัน
2. เลือกบริการ
3. เลือก/สแกนเครื่อง
4. เลือกโปรแกรมและ Add-on
5. ตรวจราคาและเวลา
6. ชำระเงิน
7. ยืนยันว่าเครื่องเริ่มทำงานจริง
8. ติดตามเวลาคงเหลือ
9. รับแจ้งเตือนและใบเสร็จ
10. ขอความช่วยเหลือเมื่อเกิดปัญหา

## 6. Non-functional Requirements

- Thai-first
- English + Simplified Chinese ready
- POS first interaction ภายใน 5 วินาที
- Primary service purchase ไม่เกิน 4 การตัดสินใจหลักก่อน Payment
- POS session timeout และ reset อัตโนมัติ
- Offline-aware
- Idempotent commands
- Audit log
- Responsive
- WCAG 2.2 AA direction
- No personal data retained on public POS after session

## 7. Scope V1 Prototype

### In Scope

- Mobile PWA
- POS/Kiosk
- Operator demo
- Mock payment
- Mock machine gateway
- Machine status simulator
- Receipt
- Recovery flows
- Design system showcase

### Out of Scope

- Real money movement
- Direct hardware commands
- Production OTP
- Production database
- Full accounting
- Native app store release
- Real refund settlement
