import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { navItems } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-[color:var(--border)] bg-[color:var(--surface)]">
      <Container className="py-10">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <div className="flex flex-col items-start">
              <div className="relative -ml-2 h-[54px] w-[240px] overflow-hidden">
                <Image
                  src="/brand/logo.png"
                  alt="J&M솔루션 로고"
                  fill
                  className="object-contain"
                  sizes="240px"
                />
              </div>
            </div>
            <div className="mt-2 max-w-xl text-sm leading-6 text-[color:var(--muted)]">
              제조 현장 중심 MES 구축/고도화 전문기업. 스마트공장 정부지원사업
              대응 컨설팅부터 운영 안정화까지, 측정 가능한 성과로 증명합니다.
            </div>
            <div className="mt-4 text-xs text-[color:var(--muted-2)]">
              © {new Date().getFullYear()} J&amp;M솔루션. All rights reserved.
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <div className="text-sm font-semibold">메뉴</div>
              <div className="mt-3 grid gap-2">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="text-sm text-[color:var(--muted)] hover:text-[color:var(--text)]"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
            <div>
              <div className="text-sm font-semibold">연락처</div>
              <div className="mt-3 grid gap-2 text-sm text-[color:var(--muted)]">
                <div>이메일: contact@jm-solution.co.kr</div>
                <div>전화: 02-000-0000</div>
                <div>주소: 서울특별시 (예시) 금천구 가산디지털로</div>
              </div>
              <div className="mt-4 text-xs text-[color:var(--muted-2)]">
                * 본 사이트의 연락처/주소는 더미입니다.
              </div>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
}

