import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { caseStudies } from "@/data/site";

export const metadata = {
  title: "구축사례",
};

export default function CaseStudiesPage() {
  return (
    <>
      <Section className="pt-12 sm:pt-16">
        <Container>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <div className="flex flex-wrap gap-2">
                <Badge>프로젝트 카드</Badge>
                <Badge>산업군/기능/성과</Badge>
              </div>
              <h1 className="mt-6 text-4xl font-semibold tracking-tight sm:text-5xl">
                구축사례
              </h1>
              <p className="mt-4 max-w-3xl text-lg leading-8 text-[color:var(--muted)]">
                업종별 공정 특성에 맞춘 표준화와 현장 적용으로 “정착”과 “성과”를
                목표로 합니다. 아래 사례는 샘플 더미 데이터이며, 실제 레퍼런스에
                맞게 확장 가능합니다.
              </p>
            </div>
            <Button variant="secondary" href="/contact">
              유사 업종 상담
            </Button>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="grid gap-4 md:grid-cols-2">
            {caseStudies.map((cs) => (
              <Card key={cs.id} className="p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="text-sm font-medium text-[color:var(--muted)]">
                      {cs.industry} · {cs.period}
                    </div>
                    <div className="mt-2 text-xl font-semibold">{cs.title}</div>
                  </div>
                  <div className="shrink-0 rounded-xl border border-[color:var(--border)] bg-[color:var(--surface)] px-3 py-2 text-xs text-[color:var(--muted)]">
                    Case
                  </div>
                </div>

                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div>
                    <div className="text-xs font-semibold text-[color:var(--muted)]">
                      적용 기능
                    </div>
                    <ul className="mt-2 list-disc pl-5 text-sm leading-6 text-[color:var(--muted)]">
                      {cs.scope.map((s) => (
                        <li key={s}>{s}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-[color:var(--muted)]">
                      성과(예시)
                    </div>
                    <ul className="mt-2 list-disc pl-5 text-sm leading-6 text-[color:var(--muted)]">
                      {cs.results.map((r) => (
                        <li key={r}>{r}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {cs.tags.map((t) => (
                    <Badge key={t}>{t}</Badge>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}

