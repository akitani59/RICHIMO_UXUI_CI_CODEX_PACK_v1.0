# 00 - Research Synthesis

## A. สิ่งที่เรียนรู้จาก Reference UI ที่ผู้ใช้อัปโหลด

ไฟล์อ้างอิง Behance มี 18 หน้าและแสดงระบบ Laundry Service Marketplace ที่ครอบคลุม:

- Onboarding / Account / OTP / Location permission
- ค้นหาร้านและแผนที่
- เลือกบริการและวันรับ-ส่ง
- เลือกชนิดเสื้อผ้า
- Payment / Wallet / E-receipt
- Order tracking / Rider map
- Chat / Video call / Review / Help Center
- Design system สีฟ้าและ Inter

### Pattern ที่ควรนำมาใช้

1. Step-by-step flow ที่ลดความสับสน
2. Summary ก่อนชำระเงิน
3. Order status timeline
4. Receipt และ transaction history
5. Help ที่เข้าถึงได้ง่าย
6. ใช้ Card และ status chip ทำให้ข้อมูลอ่านเร็ว

### สิ่งที่ไม่ควร Copy

1. เป็น Marketplace ค้นหาร้าน/ผู้ให้บริการ ซึ่งไม่ตรงกับ RICHIMO ที่ควบคุมสาขาและเครื่องของตนเอง
2. Controls หลายจุดมีขนาดเล็กเกินไปสำหรับ POS 21 นิ้ว
3. หน้าจอแน่นและมีขั้นตอนที่ไม่จำเป็นต่อ Self-service machine control
4. Identity สีฟ้า generic ไม่สร้างความแตกต่างของ RICHIMO
5. Video call และ provider review ไม่ใช่ Core Flow ของเครื่องในร้าน
6. การนับเสื้อผ้าเป็นชิ้นเหมาะกับบริการ Laundry Service แต่ไม่ควรถูกบังคับใน Self-service

## B. Product Insight

RICHIMO ต้องมี UX สองบุคลิกที่ใช้ CI เดียวกัน

### Mobile

- Personal
- Friendly
- ช่วยติดตามเวลาและการชำระเงิน
- รองรับ Scan QR และบริการรับ-ส่ง

### POS

- Public
- Fast
- ปุ่มใหญ่
- ปกป้องข้อมูลส่วนตัว
- Recover ได้เมื่อเงินหรือเครื่องมีปัญหา

## C. Repository / Design-System Inspiration

ใช้เป็นแนวทาง ไม่ใช่ copy-paste แบบไร้การควบคุม

- shadcn/ui: owned, customizable component source
- Radix Primitives: accessible interaction primitives
- Storybook: component states, visual review, documentation
- Lucide: consistent line icons
- Tremor: admin chart/dashboard pattern inspiration
- Next.js: web/PWA and kiosk deployment
- Expo: optional native mobile phase later

## D. Design Principle สรุป

> Familiar enough to use immediately, distinct enough to remember, safe enough to trust with money and machines.
