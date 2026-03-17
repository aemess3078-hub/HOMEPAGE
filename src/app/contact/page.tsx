import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { ContactForm } from "@/components/contact/ContactForm";

export const metadata = {
  title: "문의하기",
};

export default function ContactPage() {
  return (
    <>
      <Section className="pt-12 sm:pt-16">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
            <div>
              <div className="flex flex-wrap gap-2">
                <Badge>도입 문의</Badge>
                <Badge>무료 상담</Badge>
                <Badge>정부지원사업 대응</Badge>
              </div>
              <h1 className="mt-6 text-4xl font-semibold tracking-tight sm:text-5xl">
                문의하기
              </h1>
              <p className="mt-4 max-w-2xl text-lg leading-8 text-[color:var(--muted)]">
                목표 KPI와 현장 상황(공정/설비/품질/재고)을 알려주시면 최적의 범위와
                단계적 구축 방안을 제안드립니다.
              </p>

              <Card className="mt-8 p-6">
                <ContactForm />
              </Card>
            </div>

            <div className="grid gap-4">
              <Card className="p-6">
                <div className="text-sm font-medium text-[color:var(--muted)]">
                  상담 진행 방식
                </div>
                <div className="mt-2 text-2xl font-semibold">
                  24시간 내 1차 회신 목표
                </div>
                <div className="mt-3 text-sm leading-6 text-[color:var(--muted)]">
                  문의 접수 후, 공정 범위와 목표 지표를 확인하여 견적/일정/구축
                  방법론을 제안드립니다.
                </div>
                <div className="mt-5 grid gap-3 text-sm text-[color:var(--muted)]">
                  <div className="rounded-xl border border-[color:var(--border)] bg-[color:var(--surface)] p-4">
                    - 현황 파악(공정/설비/데이터) & 목표 KPI 정렬
                  </div>
                  <div className="rounded-xl border border-[color:var(--border)] bg-[color:var(--surface)] p-4">
                    - 요구사항 기반 범위/단계 제안(PoC → 확장)
                  </div>
                  <div className="rounded-xl border border-[color:var(--border)] bg-[color:var(--surface)] p-4">
                    - 정부지원사업 산출물/증빙 항목 함께 검토 가능
                  </div>
                </div>
              </Card>

              <Card className="p-6">
                <div className="text-sm font-medium text-[color:var(--muted)]">
                  연락처 (더미)
                </div>
                <div className="mt-4 grid gap-2 text-sm text-[color:var(--muted)]">
                  <div className="flex items-center justify-between gap-4 border-b border-[color:var(--border)] pb-3">
                    <span>이메일</span>
                    <span className="text-[color:var(--text)]">contact@jm-solution.co.kr</span>
                  </div>
                  <div className="flex items-center justify-between gap-4 border-b border-[color:var(--border)] pb-3">
                    <span>전화</span>
                    <span className="text-[color:var(--text)]">02-000-0000</span>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <span>주소</span>
                    <span className="text-[color:var(--text)]">서울특별시 (예시)</span>
                  </div>
                </div>
                <div className="mt-4 text-xs text-[color:var(--muted-2)]">
                  * 운영 시 실제 정보를 반영하세요.
                </div>
              </Card>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}

