# CODEX START HERE

คุณกำลังทำงานในโครงการ RICHIMO New-Tech Control Shop

## งานแรกที่ต้องทำ

1. อ่าน `AGENTS.md`
2. อ่าน `.agent/PLANS.md`
3. อ่านเอกสารใน `docs/` ตามลำดับ 00-08
4. สำรวจ repository เดิมก่อนแก้ไข
5. ตรวจ Logo/Brand assets ที่มีอยู่จริง
6. เขียน ExecPlan ที่ `.agent/EXECPLAN_RICHIMO_V1.md`
7. เริ่มจาก Design System และ Mock Machine Gateway ก่อนสร้างหน้าจอจำนวนมาก

## ห้ามทำ

- ห้ามสร้าง UI generic สีม่วง/น้ำเงินแบบ Laundry Marketplace
- ห้าม hardcode สถานะเครื่องไว้ใน component
- ห้ามผูก Business Logic เข้ากับปุ่มโดยตรง
- ห้ามแสดง Payment Success ก่อน Backend ยืนยัน
- ห้ามใช้สีเพียงอย่างเดียวบอกสถานะ
- ห้ามสร้าง Native App ก่อน PWA prototype ผ่าน Acceptance Criteria

## Definition of Done สำหรับรอบแรก

- Mobile flow: Home > Scan/Select Machine > Program > Payment Mock > Active Session > Receipt
- POS flow: Attract > Language > Service > Machine > Program > Payment Mock > Command Confirmation > Success
- Operator flow: PIN > Overview > Machine Detail > Safe Command > Audit Result
- Design tokens ใช้งานจริงจากไฟล์กลาง
- Storybook หรือ component showcase มี states ครบ
- Responsive ที่ 390x844, 768x1024, 1920x1080
- `npm run lint`, `npm run typecheck`, `npm run test`, `npm run build` ผ่าน
