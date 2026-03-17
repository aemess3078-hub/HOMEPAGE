import Image from "next/image";
import { Card } from "@/components/ui/Card";
import { cn } from "@/lib/cn";
import { mesScreens } from "@/data/site";

export function MesScreens({ className }: { className?: string }) {
  return (
    <div className={cn("grid gap-4 lg:grid-cols-3", className)}>
      {mesScreens.map((s) => (
        <Card key={s.src} className="overflow-hidden">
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
          </div>
        </Card>
      ))}
    </div>
  );
}

