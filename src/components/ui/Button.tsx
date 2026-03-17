import Link from "next/link";
import { cn } from "@/lib/cn";
import React from "react";

type Variant = "primary" | "secondary" | "tertiary";
type Size = "md" | "sm";

const base =
  "inline-flex items-center justify-center gap-2 rounded-xl font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--ring)] disabled:opacity-50 disabled:pointer-events-none";

const variants: Record<Variant, string> = {
  primary:
    "bg-[color:var(--brand)] text-white hover:bg-black/85 shadow-[0_0_0_1px_rgba(0,0,0,0.18)_inset]",
  secondary:
    "bg-[color:var(--surface)] text-[color:var(--text)] hover:bg-[color:var(--surface-2)] border border-[color:var(--border)]",
  tertiary:
    "bg-transparent text-[color:var(--text)] hover:bg-[color:var(--surface)] border border-[color:var(--border)]",
};

const sizes: Record<Size, string> = {
  md: "h-11 px-5 text-sm",
  sm: "h-9 px-4 text-sm",
};

type CommonProps = {
  variant?: Variant;
  size?: Size;
  asChild?: boolean;
  className?: string;
  children?: React.ReactNode;
};

type ButtonProps = Omit<
  React.ButtonHTMLAttributes<HTMLButtonElement>,
  keyof CommonProps
> &
  CommonProps & {
    href?: never;
  };

type LinkButtonProps = Omit<
  React.AnchorHTMLAttributes<HTMLAnchorElement>,
  keyof CommonProps
> &
  CommonProps & {
    href: string;
  };

type Props = ButtonProps | LinkButtonProps;

export function Button(props: Props) {
  const { className, variant = "primary", size = "md", asChild, children, ...rest } =
    props;

  const classes = cn(base, variants[variant], sizes[size], className);

  if (asChild) {
    const child = React.Children.only(
      children,
    ) as React.ReactElement<{ className?: string }>;
    return React.cloneElement(child, {
      className: cn(classes, child.props.className),
    });
  }

  if ("href" in props) {
    const { href, ...anchorProps } = rest as LinkButtonProps;
    if (href.startsWith("/")) {
      return (
        <Link href={href} className={classes} {...anchorProps}>
          {children}
        </Link>
      );
    }
    return (
      <a href={href} className={classes} {...anchorProps}>
        {children}
      </a>
    );
  }

  return (
    <button className={classes} {...(rest as ButtonProps)}>
      {children}
    </button>
  );
}

