import { Suspense } from "react";
import { PosKiosk } from "@/features/pos/pos-kiosk";

export default function Page() {
  return (
    <Suspense fallback={<div className="pos-loading">กำลังเตรียม POS</div>}>
      <PosKiosk />
    </Suspense>
  );
}
