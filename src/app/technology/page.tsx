import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

export const metadata = {
  title: "기술력",
};

const capabilities = [
  {
    title: "표준 데이터 모델 & 추적성",
    desc: "LOT/이력/검사 데이터의 관계를 표준화해 원인 추적과 감사 대응을 단순화합니다.",
    tags: ["Traceability", "Audit", "Master Data"],
  },
  {
    title: "설비/IoT 연동",
    desc: "PLC/센서/바코드/단말 등 다양한 현장 소스를 안정적으로 수집하고 이벤트 기반으로 처리합니다.",
    tags: ["OPC-UA", "MQTT", "Edge", "API"],
  },
  {
    title: "KPI 대시보드 & 분석",
    desc: "OEE/불량/리드타임/재고 등 핵심 지표를 실시간 대시보드로 제공하고, 원인 분석 관점을 제공합니다.",
    tags: ["OEE", "SPC", "BI"],
  },
  {
    title: "보안 & 권한",
    desc: "권한/승인/이력 기반으로 운영 리스크를 줄이고, 데이터 접근 통제를 체계화합니다.",
    tags: ["RBAC", "Approval", "Logging"],
  },
] as const;

export default function TechnologyPage() {
  return (
    <>
      <Section className="pt-12 sm:pt-16">
        <Container>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <div className="flex flex-wrap gap-2">
                <Badge>데이터</Badge>
                <Badge>자동화</Badge>
                <Badge>AI</Badge>
                <Badge>운영 안정화</Badge>
              </div>
              <h1 className="mt-6 text-4xl font-semibold tracking-tight sm:text-5xl">
                기술력
              </h1>
              <p className="mt-4 max-w-3xl text-lg leading-8 text-[color:var(--muted)]">
                J&amp;M솔루션은 “현장 적용성”을 최우선으로 설계합니다. 데이터 모델,
                연동, UI/권한, 분석까지 한 흐름으로 연결해 운영 성과로 이어지게
                합니다.
              </p>
            </div>
            <Button variant="secondary" href="/solution">
              MES 기능 상세
            </Button>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="grid gap-4 md:grid-cols-2">
            {capabilities.map((c) => (
              <Card key={c.title} className="p-6">
                <div className="text-xl font-semibold">{c.title}</div>
                <p className="mt-3 text-sm leading-6 text-[color:var(--muted)]">
                  {c.desc}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {c.tags.map((t) => (
                    <Badge key={t}>{t}</Badge>
                  ))}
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
                구축 품질을 만드는 요소
              </div>
              <div className="mt-2 text-2xl font-semibold">표준 방법론 · 산출물</div>
              <p className="mt-3 text-sm leading-6 text-[color:var(--muted)]">
                요구사항 정의서, 화면/권한 설계서, 인터페이스 명세, 테스트 케이스,
                교육 자료 등 프로젝트 품질을 담보하는 산출물을 체계화합니다.
              </p>
              <div className="mt-5 grid gap-3 text-sm text-[color:var(--muted)]">
                <div className="rounded-xl border border-[color:var(--border)] bg-[color:var(--surface)] p-4">
                  - 요구사항 → 설계 → 개발 → 시험 → 교육 → 운영 단계별 체크리스트
                </div>
                <div className="rounded-xl border border-[color:var(--border)] bg-[color:var(--surface)] p-4">
                  - KPI 기반 성과 정의(불량률/리드타임/재고/가동률 등)
                </div>
                <div className="rounded-xl border border-[color:var(--border)] bg-[color:var(--surface)] p-4">
                  - 정부지원사업 산출물/증빙까지 고려한 문서 체계
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <div className="text-sm font-medium text-[color:var(--muted)]">
                확장성
              </div>
              <div className="mt-2 text-2xl font-semibold">
                연동과 데이터 활용을 전제로
              </div>
              <p className="mt-3 text-sm leading-6 text-[color:var(--muted)]">
                MES는 단독 시스템이 아니라, ERP/설비/바코드/IoT와 연결될 때
                가치가 커집니다. 운영을 방해하지 않는 방식으로 점진적 확장을
                설계합니다.
              </p>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {[
                  {
                    k: "인터페이스",
                    v: "ERP, WMS, QMS, 그룹웨어",
                  },
                  { k: "현장", v: "PLC, 센서, 바코드, 단말" },
                  { k: "데이터", v: "이력, 이벤트, 마스터, KPI" },
                  { k: "활용", v: "대시보드, 알람, 예측, 리포트" },
                ].map((x) => (
                  <div
                    key={x.k}
                    className="rounded-xl border border-[color:var(--border)] bg-[color:var(--surface)] p-4"
                  >
                    <div className="text-xs font-semibold text-[color:var(--muted)]">
                      {x.k}
                    </div>
                    <div className="mt-2 text-sm text-[color:var(--text)]">{x.v}</div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </Container>
      </Section>
    </>
  );
}

