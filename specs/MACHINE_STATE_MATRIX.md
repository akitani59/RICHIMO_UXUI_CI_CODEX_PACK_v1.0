# Machine State Matrix

| State | Customer Mobile | POS | Operator | Can Purchase | Primary Action |
|---|---|---|---|---:|---|
| UNKNOWN | กำลังตรวจสอบ | กำลังตรวจสอบ | inspect gateway | No | retry |
| OFFLINE | ไม่เชื่อมต่อ | ไม่พร้อมใช้งาน | diagnostics | No | support |
| AVAILABLE | ว่าง | ว่าง พร้อมใช้ | normal | Yes | select |
| RESERVED | จองชั่วคราว | ถูกเลือกแล้ว | reservation info | No/owner only | wait/cancel |
| PAYMENT_PENDING | รอชำระเงิน | รอชำระเงิน | transaction view | No | complete/cancel |
| PAID_NOT_STARTED | ได้รับเงินแล้ว | กำลังแก้ไข | recovery queue | No | safe retry/transfer/refund |
| START_REQUESTED | กำลังส่งคำสั่ง | กำลังส่งคำสั่ง | command pending | No | wait |
| RUNNING | กำลังทำงาน | กำลังทำงาน | telemetry | No | track |
| COMPLETED | เสร็จแล้ว | เสร็จแล้ว | completion | No | collect |
| MAINTENANCE | ปิดซ่อม | ปิดซ่อม | work order | No | choose another |
| ERROR | ต้องการความช่วยเหลือ | ขัดข้อง | error detail | No | recovery |
