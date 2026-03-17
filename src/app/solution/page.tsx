import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { mesModules } from "@/data/site";
import { MesScreens } from "@/components/site/MesScreens";
import Image from "next/image";

export const metadata = {
  title: "솔루션",
};

function FlowDiagram() {
  return (
    <div className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-4 sm:p-6">
      <div className="text-sm font-medium text-[color:var(--muted)]">
        공정 흐름도 (예시)
      </div>
      <div className="relative mt-4 aspect-[16/10] w-full overflow-hidden rounded-xl border border-[color:var(--border)] bg-white">
        <Image
          src="/images/diagrams/flow.png"
          alt="통합 데이터 연동 공정 흐름도"
          fill
          className="object-contain p-2"
          sizes="(min-width: 1024px) 50vw, 100vw"
          priority
        />
      </div>
      <div className="mt-4 text-sm text-[color:var(--muted)]">
        수주/ERP 연동부터 생산 실행, 검사 결과, 출고까지 데이터를 한 흐름으로
        연결합니다.
      </div>
    </div>
  );
}

function SystemArchitecture() {
  return (
    <div className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-4 sm:p-6">
      <div className="text-sm font-medium text-[color:var(--muted)]">
        시스템 구조도 (예시)
      </div>
      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <Card className="p-5">
          <div className="text-xs font-medium text-[color:var(--muted)]">
            Data Ingestion
          </div>
          <div className="mt-2 text-lg font-semibold">설비/현장 데이터 수집</div>
          <div className="mt-2 text-sm leading-6 text-[color:var(--muted)]">
            PLC/센서/바코드/단말에서 이벤트·실적·알람 데이터를 수집/정규화합니다.
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <Badge>OPC-UA</Badge>
            <Badge>MQTT</Badge>
            <Badge>Barcode</Badge>
            <Badge>API</Badge>
          </div>
        </Card>
        <Card className="p-5">
          <div className="text-xs font-medium text-[color:var(--muted)]">
            Core MES
          </div>
          <div className="mt-2 text-lg font-semibold">업무 프로세스 엔진</div>
          <div className="mt-2 text-sm leading-6 text-[color:var(--muted)]">
            생산/품질/재고/설비를 단일 데이터 모델로 통합하고, 권한·이력·승인을
            표준화합니다.
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <Badge>Traceability</Badge>
            <Badge>Workflow</Badge>
            <Badge>Audit</Badge>
          </div>
        </Card>
        <Card className="p-5">
          <div className="text-xs font-medium text-[color:var(--muted)]">
            Analytics
          </div>
          <div className="mt-2 text-lg font-semibold">대시보드·AI 분석</div>
          <div className="mt-2 text-sm leading-6 text-[color:var(--muted)]">
            KPI 대시보드와 원인 분석(품질/비가동), 예측 기반 개선 포인트를
            도출합니다.
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <Badge>OEE</Badge>
            <Badge>SPC</Badge>
            <Badge>Anomaly</Badge>
          </div>
        </Card>
      </div>
      <div className="mt-4 text-sm text-[color:var(--muted)]">
        ERP/그룹웨어/바코드/설비/IoT 등 다양한 환경을 고려해 유연하게 연동
        설계합니다.
      </div>
    </div>
  );
}

export default function SolutionPage() {
  return (
    <>
      <Section className="pt-12 sm:pt-16">
        <Container>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <div className="flex flex-wrap gap-2">
                <Badge>MES 구축</Badge>
                <Badge>고도화</Badge>
                <Badge>연동</Badge>
                <Badge>운영</Badge>
              </div>
              <h1 className="mt-6 text-4xl font-semibold tracking-tight sm:text-5xl">
                J&amp;M솔루션 MES
              </h1>
              <p className="mt-4 max-w-3xl text-lg leading-8 text-[color:var(--muted)]">
                제조 데이터 표준화, 실시간 가시화, 추적성(LOT/이력) 기반의 품질
                개선을 핵심으로 설계된 MES입니다. 현장 적용성 중심 UI/권한/승인
                체계로 빠르게 정착합니다.
              </p>
            </div>
            <Button variant="secondary" href="/contact">
              도입 상담 요청
            </Button>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="grid gap-4 lg:grid-cols-2">
            {mesModules.map((m) => (
              <Card key={m.title} className="p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="text-sm font-medium text-[color:var(--muted)]">
                      {m.tag}
                    </div>
                    <div className="mt-2 text-2xl font-semibold">{m.title}</div>
                    <div className="mt-3 text-sm leading-6 text-[color:var(--muted)]">
                      {m.description}
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {m.bullets.map((b) => (
                        <Badge key={b}>{b}</Badge>
                      ))}
                    </div>
                  </div>
                  <div className="shrink-0 rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] px-3 py-2 text-xs text-[color:var(--muted)]">
                    Standardized
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="text-sm font-medium text-[color:var(--muted)]">
                화면 미리보기
              </div>
              <div className="mt-2 text-3xl font-semibold">MES 예시 화면</div>
              <div className="mt-3 max-w-2xl text-sm leading-6 text-[color:var(--muted)]">
                업무 흐름(입고/발주/구성 관리 등)을 기준으로 화면이 설계되며, 권한·승인·이력까지 함께 구성됩니다.
              </div>
            </div>
            <Button size="sm" variant="tertiary" href="/contact">
              데모 요청
            </Button>
          </div>
          <div className="mt-6">
            <MesScreens />
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="grid gap-6 lg:grid-cols-2">
            <FlowDiagram />
            <SystemArchitecture />
          </div>
        </Container>
      </Section>
    </>
  );
}

