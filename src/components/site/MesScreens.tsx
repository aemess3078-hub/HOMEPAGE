"use client";

import Image from "next/image";
import { Card } from "@/components/ui/Card";
import { cn } from "@/lib/cn";
import { mesScreens } from "@/data/site";
import { useEffect, useMemo, useState } from "react";

function Lightbox({
  open,
  initialIndex,
  onClose,
}: {
  open: boolean;
  initialIndex: number;
  onClose: () => void;
}) {
  const screens = useMemo(() => mesScreens, []);
  const [index, setIndex] = useState(initialIndex);

  useEffect(() => {
    if (open) setIndex(initialIndex);
  }, [open, initialIndex]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") setIndex((i) => Math.min(i + 1, screens.length - 1));
      if (e.key === "ArrowLeft") setIndex((i) => Math.max(i - 1, 0));
    };
    window.addEventListener("keydown", onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, onClose, screens.length]);

  if (!open) return null;

  const s = screens[index];

  return (
    <div
      className="fixed inset-0 z-[60] grid place-items-center bg-black/60 p-4"
      role="dialog"
      aria-modal="true"
      aria-label="MES 예시 화면 크게 보기"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-6xl overflow-hidden rounded-2xl bg-white shadow-2xl">
        <div className="flex items-center justify-between gap-3 border-b border-[color:var(--border)] bg-[color:var(--bg)] px-4 py-3">
          <div className="min-w-0">
            <div className="truncate text-sm font-semibold text-[color:var(--text)]">
              {s.title}
            </div>
            <div className="truncate text-xs text-[color:var(--muted)]">
              {s.description}
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              className="rounded-lg border border-[color:var(--border)] bg-[color:var(--surface)] px-3 py-2 text-xs font-medium text-[color:var(--text)] hover:bg-[color:var(--surface-2)]"
              onClick={() => setIndex((i) => Math.max(i - 1, 0))}
              disabled={index === 0}
            >
              이전
            </button>
            <button
              type="button"
              className="rounded-lg border border-[color:var(--border)] bg-[color:var(--surface)] px-3 py-2 text-xs font-medium text-[color:var(--text)] hover:bg-[color:var(--surface-2)]"
              onClick={() => setIndex((i) => Math.min(i + 1, screens.length - 1))}
              disabled={index === screens.length - 1}
            >
              다음
            </button>
            <button
              type="button"
              className="rounded-lg border border-[color:var(--border)] bg-black px-3 py-2 text-xs font-medium text-white hover:bg-black/85"
              onClick={onClose}
            >
              닫기
            </button>
          </div>
        </div>

        <div className="relative aspect-[16/9] w-full bg-[color:var(--surface)]">
          <Image
            src={s.src}
            alt={s.title}
            fill
            className="object-contain p-4"
            sizes="(min-width: 1024px) 1024px, 100vw"
            priority
          />
        </div>
      </div>
    </div>
  );
}

export function MesScreens({ className }: { className?: string }) {
  const [open, setOpen] = useState(false);
  const [initialIndex, setInitialIndex] = useState(0);

  return (
    <>
      <div className={cn("grid gap-4 lg:grid-cols-3", className)}>
        {mesScreens.map((s, idx) => (
          <button
            key={s.src}
            type="button"
            className="text-left"
            onClick={() => {
              setInitialIndex(idx);
              setOpen(true);
            }}
          >
            <Card className="overflow-hidden transition-transform hover:-translate-y-0.5">
              <div className="relative aspect-[16/10] w-full bg-gradient-to-b from-[color:var(--surface)] to-white">
                <Image
                  src={s.src}
                  alt={s.title}
                  fill
                  className="object-contain p-4"
                  sizes="(min-width: 1024px) 33vw, 100vw"
                  priority={false}
                />
              </div>
              <div className="p-5">
                <div className="text-base font-semibold">{s.title}</div>
                <div className="mt-2 text-sm leading-6 text-[color:var(--muted)]">
                  {s.description}
                </div>
                <div className="mt-3 text-xs font-medium text-[color:var(--muted-2)]">
                  클릭하여 크게 보기
                </div>
              </div>
            </Card>
          </button>
        ))}
      </div>

      <Lightbox open={open} initialIndex={initialIndex} onClose={() => setOpen(false)} />
    </>
  );
}

