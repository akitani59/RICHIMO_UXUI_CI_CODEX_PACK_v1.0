import {
  Activity,
  CheckCircle2,
  Clock3,
  TriangleAlert,
  WifiOff,
  Wrench,
} from "lucide-react";
import { cn } from "@/lib/cn";

const statusConfig = {
  available: { icon: CheckCircle2, label: "ว่าง พร้อมใช้" },
  running: { icon: Activity, label: "กำลังทำงาน" },
  waiting: { icon: Clock3, label: "รอดำเนินการ" },
  maintenance: { icon: Wrench, label: "ปิดซ่อม" },
  offline: { icon: WifiOff, label: "ไม่เชื่อมต่อ" },
  error: { icon: TriangleAlert, label: "ต้องการความช่วยเหลือ" },
} as const;

export type StatusTone = keyof typeof statusConfig;

export function StatusBadge({
  tone,
  label,
  className,
}: {
  tone: StatusTone;
  label?: string;
  className?: string;
}) {
  const config = statusConfig[tone];
  const Icon = config.icon;

  return (
    <span className={cn("r-status", `r-status--${tone}`, className)}>
      <Icon aria-hidden />
      {label ?? config.label}
    </span>
  );
}
