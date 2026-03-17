# J&M솔루션 홈페이지 (Next.js App Router)

## 기술 스택
- Next.js (App Router)
- TailwindCSS
- Vercel 배포

## 페이지
- `/` 메인
- `/about` 회사소개
- `/solution` 솔루션(MES 소개)
- `/case-studies` 구축사례
- `/technology` 기술력
- `/contact` 문의하기 (Supabase 저장)

## 로컬 실행

```bash
npm install
npm run dev
```

## Supabase 설정 (문의 저장)

### 1) 환경변수
`.env.local`을 만들고 아래를 채우세요.

```bash
SUPABASE_URL=...
SUPABASE_SERVICE_ROLE_KEY=...
```

> **주의**: `SUPABASE_SERVICE_ROLE_KEY`는 서버 전용입니다. 클라이언트로 노출되지 않도록 Vercel 환경변수도 서버 영역에만 설정하세요.

### 2) 테이블 생성 SQL
Supabase SQL Editor에서 실행:

```sql
create table if not exists public.contact_inquiries (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  company_name text not null,
  name text not null,
  phone text not null,
  email text not null,
  message text not null,
  source text not null default 'website'
);
```

### 3) 확인
`/contact`에서 문의를 전송하면 `contact_inquiries`에 row가 생성됩니다.

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
