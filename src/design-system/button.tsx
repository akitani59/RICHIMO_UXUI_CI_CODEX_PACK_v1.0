"use client";

import { Slot } from "@radix-ui/react-slot";
import { LoaderCircle } from "lucide-react";
import {
  forwardRef,
  type ButtonHTMLAttributes,
  type ReactNode,
} from "react";
import { cn } from "@/lib/cn";

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  asChild?: boolean;
  variant?: "primary" | "secondary" | "quiet" | "danger";
  size?: "mobile" | "mobile-lg" | "pos" | "pos-primary";
  loading?: boolean;
  leadingIcon?: ReactNode;
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      asChild,
      className,
      variant = "primary",
      size = "mobile",
      loading = false,
      leadingIcon,
      disabled,
      children,
      ...props
    },
    ref,
  ) => {
    const classes = cn(
      "r-button",
      `r-button--${variant}`,
      `r-button--${size}`,
      className,
    );

    if (asChild) {
      return (
        <Slot className={classes} ref={ref} {...props}>
          {children}
        </Slot>
      );
    }

    return (
      <button
        className={classes}
        ref={ref}
        disabled={disabled || loading}
        aria-busy={loading || undefined}
        {...props}
      >
        {loading ? <LoaderCircle aria-hidden className="r-spin" /> : leadingIcon}
        <span>{children}</span>
      </button>
    );
  },
);

Button.displayName = "Button";
