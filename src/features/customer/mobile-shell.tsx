"use client";

import {
  CircleHelp,
  Home,
  Languages,
  QrCode,
  ReceiptText,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import { brandAssets } from "@/brand/brand-assets";
import { ConnectivityBanner } from "@/design-system";
import { cn } from "@/lib/cn";

export function MobileShell({
  title,
  eyebrow,
  step,
  children,
  backHref,
}: {
  title: string;
  eyebrow?: string;
  step?: string;
  children: ReactNode;
  backHref?: string;
}) {
  const [online, setOnline] = useState(true);

  useEffect(() => {
    const sync = () => setOnline(window.navigator.onLine);
    sync();
    window.addEventListener("online", sync);
    window.addEventListener("offline", sync);
    return () => {
      window.removeEventListener("online", sync);
      window.removeEventListener("offline", sync);
    };
  }, []);

  return (
    <main className="mobile-app">
      <div className="mobile-app__frame">
        <header className="mobile-header">
          <Link href="/mobile" className="mobile-brand" aria-label="RICHIMO หน้าแรก">
            {brandAssets.logoHorizontal && (
              <Image
                src={brandAssets.logoHorizontal}
                width={400}
                height={114}
                alt=""
                aria-hidden
                priority
              />
            )}
          </Link>
          <div className="mobile-header__tools">
            <button type="button" aria-label="เปลี่ยนภาษา">
              <Languages aria-hidden />
            </button>
            <button type="button" aria-label="ขอความช่วยเหลือ">
              <CircleHelp aria-hidden />
            </button>
          </div>
        </header>

        {!online && <ConnectivityBanner state="offline" />}

        <section className="mobile-page">
          {backHref && (
            <Link href={backHref} className="mobile-back">
              ← ย้อนกลับ
            </Link>
          )}
          <div className="mobile-page__heading">
            <div>
              {eyebrow && <p className="r-eyebrow">{eyebrow}</p>}
              <h1>{title}</h1>
            </div>
            {step && <span className="mobile-step">{step}</span>}
          </div>
          {children}
        </section>

        <nav className="mobile-nav" aria-label="เมนูหลัก">
          <MobileNavLink href="/mobile" icon={Home} label="หน้าแรก" />
          <MobileNavLink href="/mobile/scan" icon={QrCode} label="สแกน" />
          <MobileNavLink
            href="/mobile/sessions/session-richimo-4821"
            icon={ReceiptText}
            label="การใช้งาน"
          />
        </nav>
      </div>
    </main>
  );
}

function MobileNavLink({
  href,
  icon: Icon,
  label,
}: {
  href: string;
  icon: typeof Home;
  label: string;
}) {
  return (
    <Link href={href} className={cn("mobile-nav__item")}>
      <Icon aria-hidden />
      <span>{label}</span>
    </Link>
  );
}

export function MobileLoading({ label = "กำลังโหลดข้อมูล" }: { label?: string }) {
  return (
    <div className="mobile-loading" role="status">
      <span className="mobile-loading__ring" aria-hidden />
      <p>{label}</p>
    </div>
  );
}
