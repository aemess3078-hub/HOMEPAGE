export const navItems = [
  { href: "/about", label: "회사소개" },
  { href: "/solution", label: "솔루션" },
  { href: "/case-studies", label: "구축사례" },
  { href: "/technology", label: "기술력" },
  { href: "/contact", label: "문의하기" },
] as const;

export const coreValues = [
  {
    kicker: "생산성 향상",
    title: "현장 병목 제거",
    description:
      "실시간 생산/설비 데이터 기반으로 라인 밸런싱과 작업 지시를 최적화합니다.",
  },
  {
    kicker: "품질 개선",
    title: "불량 원인 추적",
    description:
      "LOT/이력/검사 데이터를 연결해 원인 공정을 빠르게 규명하고 재발을 예방합니다.",
  },
  {
    kicker: "데이터 관리",
    title: "단일 진실의 원천",
    description:
      "표준 데이터 모델로 생산·품질·재고·설비를 통합하여 보고/분석을 단순화합니다.",
  },
] as const;

export const mesModules = [
  {
    title: "생산관리",
    tag: "Production",
    description: "계획-지시-실적-공정 진행을 실시간으로 관리합니다.",
    bullets: ["작업지시/실적", "공정 WIP", "KPI 대시보드"],
  },
  {
    title: "품질관리",
    tag: "Quality",
    description: "검사·측정·부적합·CAPA를 체계화합니다.",
    bullets: ["검사/측정", "부적합 관리", "추적성(LOT/이력)"],
  },
  {
    title: "재고관리",
    tag: "Inventory",
    description: "원자재-반제품-완제품 재고를 정확히 가시화합니다.",
    bullets: ["입출고/로케이션", "재공(WIP) 재고", "바코드/라벨"],
  },
  {
    title: "설비관리",
    tag: "Equipment",
    description: "가동/비가동, 알람, 보전을 데이터로 관리합니다.",
    bullets: ["설비 가동 모니터링", "고장/정비 이력", "예지보전 기반"],
  },
] as const;

export const outcomes = [
  {
    kicker: "품질",
    title: "불량률 감소",
    description: "검사 기준 표준화와 이력 기반 추적으로 품질 편차를 줄입니다.",
  },
  {
    kicker: "납기",
    title: "리드타임 단축",
    description: "공정 진행 가시화로 대기·재작업·손실 시간을 최소화합니다.",
  },
  {
    kicker: "재고",
    title: "재고 최적화",
    description: "실시간 수불/재공 재고로 과잉·결품 리스크를 낮춥니다.",
  },
] as const;

export const implementationSteps = [
  {
    title: "현황 분석",
    description:
      "공정/설비/품질 흐름을 진단하고 목표 KPI와 범위를 정의합니다.",
  },
  {
    title: "To-Be 설계",
    description:
      "표준 프로세스와 데이터 모델로 화면/권한/인터페이스를 설계합니다.",
  },
  {
    title: "구축 · 연동",
    description:
      "현장 적용을 위한 단계적 구축과 ERP/설비/바코드/IoT 연동을 수행합니다.",
  },
  {
    title: "운영 안정화",
    description:
      "교육·모니터링·지표 관리로 정착을 지원하고 고도화 로드맵을 제공합니다.",
  },
] as const;

export const industries = ["자동차 부품", "식품 제조", "전자 부품"] as const;

export const mesScreens = [
  {
    src: "/images/mes/mes-01.png",
    title: "자재발주/입고 관리",
    description: "발주-입고-잔여수량 가시화 예시",
  },
  {
    src: "/images/mes/mes-02.png",
    title: "입고 샘플표 출력",
    description: "QR 기반 이력 조회/출력 흐름 예시",
  },
  {
    src: "/images/mes/mes-03.png",
    title: "BOM 구조 보기",
    description: "모품목-부품 구성/소요량 관리 예시",
  },
] as const;

export type CaseStudy = {
  id: string;
  title: string;
  industry: string;
  scope: string[];
  results: string[];
  period: string;
  tags: string[];
};

export const caseStudies: CaseStudy[] = [
  {
    id: "cs-automotive-01",
    title: "자동차 부품 A사 | 라인 실적 수집/추적성 구축",
    industry: "자동차 부품",
    scope: ["생산관리", "품질관리", "설비 연동", "바코드/라벨"],
    results: ["일일 실적 마감 60% 단축", "불량 원인 추적 시간 70% 개선"],
    period: "3.5개월",
    tags: ["실적 수집", "LOT 추적", "현장 단말"],
  },
  {
    id: "cs-food-01",
    title: "식품 제조 B사 | 원부자재-출고 이력 및 유통기한 관리",
    industry: "식품 제조",
    scope: ["재고관리", "품질관리", "로트/유통기한", "출고 연동"],
    results: ["선입선출 준수율 향상", "재고 오차율 감소"],
    period: "2.5개월",
    tags: ["유통기한", "입출고", "추적성"],
  },
  {
    id: "cs-electronics-01",
    title: "전자 부품 C사 | 공정 WIP 가시화 및 설비 가동 모니터링",
    industry: "전자 부품",
    scope: ["생산관리", "설비관리", "대시보드", "알람/비가동"],
    results: ["비가동 원인 분류 표준화", "현장 대응 속도 개선"],
    period: "4개월",
    tags: ["WIP", "OEE", "알람"],
  },
];

