import Link from "next/link";
import Image from "next/image";
import { navItems } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-[color:var(--border)] bg-[color:var(--bg)]/80 backdrop-blur">
      <Container className="flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center">
          <div className="relative h-[68px] w-[270px] overflow-hidden">
            <Image
              src="/brand/logo.png"
              alt="J&M솔루션 로고"
              fill
              className="object-contain"
              sizes="270px"
              priority
            />
          </div>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-lg px-4 py-2 text-sm text-[color:var(--muted)] hover:bg-[color:var(--surface)] hover:text-[color:var(--text)]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button size="sm" variant="tertiary" href="/solution" className="hidden sm:inline-flex">
            솔루션
          </Button>
          <Button size="sm" href="/contact">
            도입 문의
          </Button>
        </div>
      </Container>
    </header>
  );
}

