import Link from "next/link";
import { Button } from "@/design-system";

export default function Home() {
  return (
    <main className="r-entry">
      <div className="r-entry__card">
        <p className="r-eyebrow">RICHIMO PRODUCT UI</p>
        <h1>Foundation พร้อมสำหรับการตรวจ</h1>
        <p>
          Phase 02 กำลังพัฒนาเฉพาะ design system, domain state และ mock gateway
          โดยยังไม่มี feature screen
        </p>
        <Button asChild size="mobile-lg">
          <Link href="/design-system">เปิด Design System</Link>
        </Button>
        <Button asChild size="mobile-lg" variant="secondary">
          <Link href="/mobile">เปิด Customer Mobile</Link>
        </Button>
        <Button asChild size="mobile-lg" variant="secondary">
          <Link href="/design-v2-review">เปิด Design V2 Review</Link>
        </Button>
      </div>
    </main>
  );
}
