import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { MesScreens } from "@/components/site/MesScreens";
import { coreValues, mesModules, outcomes, industries, implementationSteps } from "@/data/site";

export default function Home() {
  return (
    <>
      <Section className="pt-16 sm:pt-20">
        <Container>
          <div className="mb-8 overflow-hidden rounded-2xl border border-[color:var(--border)] bg-white">
            <div className="relative h-44 w-full sm:h-56 lg:h-64">
              <Image
                src="/images/hero/hero-mes.png"
                alt="스마트팩토리 MES 배너 이미지"
                fill
                className="object-cover object-center"
                sizes="(min-width: 1024px) 1100px, 100vw"
                priority
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/70 via-white/35 to-white/0" />
            </div>
          </div>
          <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <Badge>스마트팩토리</Badge>
                <Badge>제조 데이터</Badge>
                <Badge>자동화 · AI</Badge>
                <Badge>정부지원사업 대응</Badge>
              </div>
              <h1 className="mt-6 text-balance text-4xl font-semibold tracking-tight text-[color:var(--text)] sm:text-5xl lg:text-6xl">
                제조 데이터를 연결하고,
                <br className="hidden sm:block" /> 생산성을 혁신합니다
              </h1>
              <p className="mt-5 max-w-2xl text-pretty text-lg leading-8 text-[color:var(--muted)]">
                <b className="text-[color:var(--text)]">J&amp;M솔루션 MES</b>는
                현장 중심 컨설팅부터 구축·고도화, 운영 안정화까지 end-to-end로
                제공합니다. 실시간 데이터 기반 의사결정으로 생산·품질·재고·설비를
                한 번에 연결하세요.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button asChild>
                  <Link href="/contact">도입 문의</Link>
                </Button>
                <Button variant="secondary" asChild>
                  <Link href="/solution">솔루션 소개 보기</Link>
                </Button>
              </div>
              <div className="mt-10 grid gap-3 sm:grid-cols-3">
                {coreValues.map((v) => (
                  <Card key={v.title} className="p-5">
                    <div className="text-sm font-medium text-[color:var(--muted)]">
                      {v.kicker}
                    </div>
                    <div className="mt-2 text-lg font-semibold">{v.title}</div>
                    <div className="mt-2 text-sm leading-6 text-[color:var(--muted)]">
                      {v.description}
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            <Card className="relative overflow-hidden p-6 lg:p-8">
              <div className="relative">
                <div className="text-sm font-medium text-[color:var(--muted)]">
                  MES 핵심 모듈
                </div>
                <div className="mt-3 grid gap-3">
                  {mesModules.map((m) => (
                    <div
                      key={m.title}
                      className="flex items-start justify-between gap-4 rounded-xl border border-[color:var(--border)] bg-[color:var(--surface)] p-4"
                    >
                      <div>
                        <div className="font-semibold">{m.title}</div>
                        <div className="mt-1 text-sm text-[color:var(--muted)]">
                          {m.description}
                        </div>
                      </div>
                      <div className="shrink-0 rounded-lg bg-[color:var(--surface)] px-2 py-1 text-xs text-[color:var(--muted)]">
                        {m.tag}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-6 flex items-center justify-between gap-4 rounded-xl border border-[color:var(--border)] bg-[color:var(--surface)] p-4">
                  <div>
                    <div className="text-sm font-medium">빠른 PoC</div>
                    <div className="mt-1 text-sm text-[color:var(--muted)]">
                      핵심 공정부터 단계적으로 확장
                    </div>
                  </div>
                  <Button
                    size="sm"
                    variant="tertiary"
                    className="whitespace-nowrap"
                    asChild
                  >
                    <Link href="/case-studies">구축사례 보기</Link>
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="text-sm font-medium text-[color:var(--muted)]">
                MES 화면 예시
              </div>
              <div className="mt-2 text-3xl font-semibold">
                현장 적용 중심 UI
              </div>
              <div className="mt-3 max-w-2xl text-sm leading-6 text-[color:var(--muted)]">
                제조 현장에서 자주 쓰는 화면(입고/발주/구성(BOM) 등)을 빠르게 확인할 수
                있도록 구성했습니다. 실제 화면은 고객사 환경에 맞춰 커스터마이징됩니다.
              </div>
            </div>
            <Button size="sm" variant="tertiary" asChild>
              <Link href="/solution">솔루션에서 더 보기</Link>
            </Button>
          </div>
          <div className="mt-6">
            <MesScreens />
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="grid gap-6 lg:grid-cols-3">
            <Card className="p-6">
              <div className="text-sm font-medium text-[color:var(--muted)]">
                기대 효과
              </div>
              <div className="mt-3 text-2xl font-semibold">측정 가능한 성과</div>
              <div className="mt-3 text-sm leading-6 text-[color:var(--muted)]">
                실시간 데이터 수집·표준화·분석을 통해 병목을 제거하고, 품질과
                납기를 안정화합니다.
              </div>
            </Card>
            <div className="lg:col-span-2 grid gap-4 sm:grid-cols-3">
              {outcomes.map((o) => (
                <Card key={o.title} className="p-6">
                  <div className="text-sm text-[color:var(--muted)]">
                    {o.kicker}
                  </div>
                  <div className="mt-2 text-xl font-semibold">{o.title}</div>
                  <div className="mt-2 text-sm leading-6 text-[color:var(--muted)]">
                    {o.description}
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <div className="text-sm font-medium text-[color:var(--muted)]">
                구축 프로세스
              </div>
              <div className="mt-2 text-3xl font-semibold">
                분석 → 설계 → 구축 → 운영
              </div>
              <div className="mt-3 max-w-2xl text-sm leading-6 text-[color:var(--muted)]">
                표준 방법론으로 리스크를 줄이고, 현장 적합성을 높입니다. 단계별
                산출물과 책임 범위를 명확히 하여 일정·품질을 관리합니다.
              </div>
            </div>
            <Button variant="secondary" asChild>
              <Link href="/technology">기술력 보기</Link>
            </Button>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {implementationSteps.map((s, idx) => (
              <Card key={s.title} className="p-6">
                <div className="text-xs font-medium text-[color:var(--muted)]">
                  STEP {idx + 1}
                </div>
                <div className="mt-2 text-lg font-semibold">{s.title}</div>
                <div className="mt-2 text-sm leading-6 text-[color:var(--muted)]">
                  {s.description}
                </div>
              </Card>
            ))}
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
            <Card className="p-6">
              <div className="text-sm font-medium text-[color:var(--muted)]">
                고객사/적용 산업
              </div>
              <div className="mt-3 text-2xl font-semibold">
                제조 현장에 최적화
              </div>
              <div className="mt-3 text-sm leading-6 text-[color:var(--muted)]">
                업종별 특성과 공정 데이터 모델을 반영하여, 빠르게 안정화하고 확장
                가능한 MES를 제공합니다.
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                {industries.map((i) => (
                  <Badge key={i}>{i}</Badge>
                ))}
              </div>
              <div className="mt-8 rounded-xl border border-[color:var(--border)] bg-[color:var(--surface)] p-4">
                <div className="text-sm font-medium">도입이 필요하신가요?</div>
                <div className="mt-1 text-sm text-[color:var(--muted)]">
                  목표 KPI와 현장 상황을 기준으로 최적의 범위를 제안드립니다.
                </div>
                <div className="mt-4">
                  <Button size="sm" asChild>
                    <Link href="/contact">무료 컨설팅 문의</Link>
                  </Button>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <div className="text-sm font-medium text-[color:var(--muted)]">
                    MES 기능 한눈에
                  </div>
                  <div className="mt-2 text-2xl font-semibold">
                    생산·품질·재고·설비 통합
                  </div>
                </div>
                <Button size="sm" variant="tertiary" asChild>
                  <Link href="/solution">상세 보기</Link>
                </Button>
              </div>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {mesModules.map((m) => (
                  <Card key={m.title} className="p-5">
                    <div className="flex items-center justify-between gap-3">
                      <div className="font-semibold">{m.title}</div>
                      <div className="text-xs text-[color:var(--muted)]">
                        {m.tag}
                      </div>
                    </div>
                    <div className="mt-2 text-sm leading-6 text-[color:var(--muted)]">
                      {m.bullets.join(" · ")}
                    </div>
                  </Card>
                ))}
              </div>
            </Card>
          </div>
        </Container>
      </Section>
    </>
  );
}
