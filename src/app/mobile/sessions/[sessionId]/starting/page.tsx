import { Suspense } from "react";
import { MobileStarting } from "@/features/customer/mobile-flow";
import { MobileLoading, MobileShell } from "@/features/customer/mobile-shell";

export default function Page() {
  return (
    <Suspense
      fallback={
        <MobileShell title="กำลังเริ่มเครื่อง">
          <MobileLoading />
        </MobileShell>
      }
    >
      <MobileStarting />
    </Suspense>
  );
}
