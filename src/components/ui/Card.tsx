import { cn } from "@/lib/cn";

export function Card({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] shadow-[0_1px_0_rgba(0,0,0,0.04)_inset]",
        className,
      )}
      {...props}
    />
  );
}

