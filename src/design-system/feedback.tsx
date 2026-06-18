"use client";

import * as DialogPrimitive from "@radix-ui/react-dialog";
import { TriangleAlert, X } from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "./button";

export function ConfirmDialog({
  trigger,
  title,
  description,
  confirmLabel,
  tone = "primary",
  onConfirm,
}: {
  trigger: ReactNode;
  title: string;
  description: string;
  confirmLabel: string;
  tone?: "primary" | "danger";
  onConfirm?: () => void;
}) {
  return (
    <DialogPrimitive.Root>
      <DialogPrimitive.Trigger asChild>{trigger}</DialogPrimitive.Trigger>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="r-dialog__overlay" />
        <DialogPrimitive.Content className="r-dialog__content">
          <div className="r-dialog__icon">
            <TriangleAlert aria-hidden />
          </div>
          <DialogPrimitive.Title>{title}</DialogPrimitive.Title>
          <DialogPrimitive.Description>
            {description}
          </DialogPrimitive.Description>
          <div className="r-dialog__actions">
            <DialogPrimitive.Close asChild>
              <Button variant="secondary">ยกเลิก</Button>
            </DialogPrimitive.Close>
            <DialogPrimitive.Close asChild>
              <Button variant={tone} onClick={onConfirm}>
                {confirmLabel}
              </Button>
            </DialogPrimitive.Close>
          </div>
          <DialogPrimitive.Close className="r-dialog__close" aria-label="ปิด">
            <X aria-hidden />
          </DialogPrimitive.Close>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}

export function ConnectivityBanner({
  state,
}: {
  state: "online" | "offline" | "checking";
}) {
  const copy = {
    online: "เชื่อมต่อแล้ว",
    offline: "ไม่เชื่อมต่อ ระบบจะไม่เริ่มรายการใหม่",
    checking: "กำลังตรวจสอบการเชื่อมต่อ",
  };

  return (
    <div
      className={`r-connectivity r-connectivity--${state}`}
      role={state === "offline" ? "alert" : "status"}
    >
      <span aria-hidden className="r-connectivity__dot" />
      {copy[state]}
    </div>
  );
}
