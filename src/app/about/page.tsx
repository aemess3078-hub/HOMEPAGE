import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

export const metadata = {
  title: "회사소개",
};

export default function AboutPage() {
  return (
    <>
      <Section className="pt-12 sm:pt-16">
        <Container>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <div className="flex flex-wrap gap-2">
                <Badge>현장 중심</Badge>
                <Badge>표준 방법론</Badge>
                <Badge>정부지원사업 대응</Badge>
              </div>
              <h1 className="mt-6 text-4xl font-semibold tracking-tight sm:text-5xl">
                제조 혁신을 “데이터”로 설계하는 팀
              </h1>
              <p className="mt-4 max-w-3xl text-lg leading-8 text-[color:var(--muted)]">
                J&amp;M솔루션은 MES 구축 전문기업으로, 제조 현장에 필요한
                프로세스와 데이터를 표준화하고 운영 성과로 연결합니다. 고객의
                목표 KPI를 기반으로 범위를 정의하고, 단계적 구축으로 리스크를
                낮춥니다.
              </p>
            </div>
            <Button variant="secondary" href="/contact">
              회사/솔루션 문의
            </Button>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="grid gap-4 lg:grid-cols-3">
            <Card className="p-6">
              <div className="text-sm font-medium text-[color:var(--muted)]">
                Mission
              </div>
              <div className="mt-2 text-2xl font-semibold">
                데이터로 현장을 단순하게
              </div>
              <p className="mt-3 text-sm leading-6 text-[color:var(--muted)]">
                현장에서 발생하는 데이터를 표준화·연결해, 의사결정의 속도와
                정확도를 높입니다.
              </p>
            </Card>
            <Card className="p-6">
              <div className="text-sm font-medium text-[color:var(--muted)]">
                Vision
              </div>
              <div className="mt-2 text-2xl font-semibold">
                스마트팩토리의 실용화
              </div>
              <p className="mt-3 text-sm leading-6 text-[color:var(--muted)]">
                단순 도입이 아닌 “정착”을 목표로, 운영 안정화와 고도화
                로드맵까지 제공합니다.
              </p>
            </Card>
            <Card className="p-6">
              <div className="text-sm font-medium text-[color:var(--muted)]">
                Principle
              </div>
              <div className="mt-2 text-2xl font-semibold">성과 중심 방법론</div>
              <p className="mt-3 text-sm leading-6 text-[color:var(--muted)]">
                단계별 산출물·검증·교육을 통해 일정/품질 리스크를 관리하고,
                측정 가능한 KPI 개선을 제시합니다.
              </p>
            </Card>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
            <Card className="p-6">
              <div className="text-sm font-medium text-[color:var(--muted)]">
                스마트공장 정부지원사업
              </div>
              <div className="mt-2 text-2xl font-semibold">
                사업계획부터 구축/정산까지
              </div>
              <p className="mt-3 text-sm leading-6 text-[color:var(--muted)]">
                스마트공장 지원사업 요구사항에 맞춰 범위 정의, 현장 진단,
                산출물/증빙 체계를 설계합니다. “심사 대응”까지 고려한 구조로
                프로젝트 리스크를 줄입니다.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                <Badge>요구사항 매핑</Badge>
                <Badge>산출물 템플릿</Badge>
                <Badge>증빙/정산 지원</Badge>
                <Badge>운영 정착</Badge>
              </div>
            </Card>

            <Card className="p-6">
              <div className="text-sm font-medium text-[color:var(--muted)]">
                회사 정보 (예시)
              </div>
              <div className="mt-4 grid gap-3 text-sm text-[color:var(--muted)]">
                <div className="flex items-center justify-between gap-6 border-b border-[color:var(--border)] pb-3">
                  <span>회사명</span>
                  <span className="text-[color:var(--text)]">J&amp;M솔루션</span>
                </div>
                <div className="flex items-center justify-between gap-6 border-b border-[color:var(--border)] pb-3">
                  <span>전문 분야</span>
                  <span className="text-[color:var(--text)]">MES 구축/고도화</span>
                </div>
                <div className="flex items-center justify-between gap-6 border-b border-[color:var(--border)] pb-3">
                  <span>주요 업종</span>
                  <span className="text-[color:var(--text)]">자동차/식품/전자</span>
                </div>
                <div className="flex items-center justify-between gap-6">
                  <span>제공 범위</span>
                  <span className="text-[color:var(--text)]">컨설팅~운영</span>
                </div>
              </div>
              <div className="mt-6 rounded-xl border border-[color:var(--border)] bg-[color:var(--surface)] p-4">
                <div className="text-sm font-semibold">신뢰 요소 (더미)</div>
                <div className="mt-2 text-sm text-[color:var(--muted)]">
                  ISO/인증/특허/파트너사 로고 영역으로 확장 가능합니다.
                </div>
              </div>
            </Card>
          </div>
        </Container>
      </Section>
    </>
  );
}

