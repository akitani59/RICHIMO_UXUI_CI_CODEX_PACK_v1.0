import { Check, Circle, QrCode } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export function PriceBreakdown({
  rows,
  total,
}: {
  rows: readonly { label: string; value: string }[];
  total: string;
}) {
  return (
    <dl className="r-price">
      {rows.map((row) => (
        <div key={row.label}>
          <dt>{row.label}</dt>
          <dd>{row.value}</dd>
        </div>
      ))}
      <div className="r-price__total">
        <dt>ยอดที่ต้องชำระ</dt>
        <dd>{total}</dd>
      </div>
    </dl>
  );
}

export function PaymentMethodCard({
  title,
  description,
  selected,
}: {
  title: string;
  description: string;
  selected?: boolean;
}) {
  return (
    <button
      type="button"
      className={cn("r-payment-method", selected && "is-selected")}
      aria-pressed={selected}
    >
      <QrCode aria-hidden />
      <span>
        <strong>{title}</strong>
        <small>{description}</small>
      </span>
      {selected ? <Check aria-hidden /> : <Circle aria-hidden />}
    </button>
  );
}

export function StateTimeline({
  items,
}: {
  items: readonly {
    label: string;
    detail: string;
    state: "complete" | "current" | "upcoming";
  }[];
}) {
  return (
    <ol className="r-timeline">
      {items.map((item) => (
        <li key={item.label} className={`is-${item.state}`}>
          <span className="r-timeline__marker" aria-hidden>
            {item.state === "complete" ? <Check /> : <Circle />}
          </span>
          <span>
            <strong>{item.label}</strong>
            <small>{item.detail}</small>
          </span>
        </li>
      ))}
    </ol>
  );
}

export function OrderSummary({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="r-order-summary">
      <h3>{title}</h3>
      {children}
    </section>
  );
}
