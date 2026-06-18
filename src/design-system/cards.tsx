import {
  Check,
  Clock3,
  Droplets,
  Shirt,
  Sparkles,
  WashingMachine,
  type LucideIcon,
} from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { StatusBadge, type StatusTone } from "./status-badge";

export function SelectableCard({
  title,
  description,
  meta,
  selected,
  disabled,
  density = "mobile",
  icon: Icon = Sparkles,
  onClick,
}: {
  title: string;
  description: string;
  meta?: string;
  selected?: boolean;
  disabled?: boolean;
  density?: "mobile" | "pos";
  icon?: LucideIcon;
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      className={cn(
        "r-select-card",
        `r-select-card--${density}`,
        selected && "is-selected",
      )}
      aria-pressed={selected}
      disabled={disabled}
      onClick={onClick}
    >
      <span className="r-select-card__icon">
        <Icon aria-hidden />
      </span>
      <span className="r-select-card__copy">
        <strong>{title}</strong>
        <span>{description}</span>
        {meta && <small>{meta}</small>}
      </span>
      {selected && (
        <span className="r-select-card__check">
          <Check aria-hidden />
          <span className="sr-only">เลือกแล้ว</span>
        </span>
      )}
    </button>
  );
}

export function ServiceCard(props: Omit<Parameters<typeof SelectableCard>[0], "icon">) {
  return <SelectableCard icon={Droplets} {...props} />;
}

export function ProgramCard(props: Omit<Parameters<typeof SelectableCard>[0], "icon">) {
  return <SelectableCard icon={Shirt} {...props} />;
}

export function MachineCard({
  number,
  type,
  status,
  detail,
  price,
  density = "mobile",
  disabled,
}: {
  number: string;
  type: string;
  status: StatusTone;
  detail: string;
  price: string;
  density?: "mobile" | "pos";
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      className={cn("r-machine-card", `r-machine-card--${density}`)}
      disabled={disabled}
      aria-label={`เครื่อง ${number} ${type} ${detail}`}
    >
      <span className="r-machine-card__top">
        <span className="r-machine-card__icon">
          <WashingMachine aria-hidden />
        </span>
        <StatusBadge tone={status} />
      </span>
      <span className="r-machine-card__number">เครื่อง {number}</span>
      <span className="r-machine-card__type">{type}</span>
      <span className="r-machine-card__detail">
        <Clock3 aria-hidden />
        {detail}
      </span>
      <strong className="r-machine-card__price">{price}</strong>
    </button>
  );
}

export function Panel({
  title,
  children,
  tone = "default",
}: {
  title: string;
  children: ReactNode;
  tone?: "default" | "info" | "warning" | "danger" | "success";
}) {
  return (
    <section className={cn("r-panel", `r-panel--${tone}`)}>
      <h3>{title}</h3>
      {children}
    </section>
  );
}
