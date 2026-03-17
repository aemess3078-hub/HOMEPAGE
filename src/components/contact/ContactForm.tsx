"use client";

import { useMemo, useState } from "react";
import { z } from "zod";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

const Schema = z.object({
  companyName: z.string().min(1, "회사명을 입력해주세요."),
  name: z.string().min(1, "담당자명을 입력해주세요."),
  phone: z.string().min(6, "연락처를 입력해주세요."),
  email: z.string().email("이메일 형식이 올바르지 않습니다."),
  message: z.string().min(5, "문의내용을 5자 이상 입력해주세요."),
});

type FormState = z.infer<typeof Schema>;

function Field({
  label,
  children,
  hint,
}: {
  label: string;
  children: React.ReactNode;
  hint?: string;
}) {
  return (
    <label className="grid gap-2">
      <div className="flex items-center justify-between gap-4">
        <span className="text-sm font-medium text-[color:var(--text)]">
          {label}
        </span>
        {hint ? (
          <span className="text-xs text-[color:var(--muted-2)]">{hint}</span>
        ) : null}
      </div>
      {children}
    </label>
  );
}

const inputBase =
  "h-11 w-full rounded-xl border border-[color:var(--border)] bg-[color:var(--surface)] px-4 text-sm text-[color:var(--text)] placeholder:text-[color:var(--muted-2)] outline-none focus:ring-2 focus:ring-[color:var(--ring)]";

export function ContactForm() {
  const [form, setForm] = useState<FormState>({
    companyName: "",
    name: "",
    phone: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const errors = useMemo(() => {
    const res = Schema.safeParse(form);
    if (res.success) return {};
    const out: Record<string, string> = {};
    for (const issue of res.error.issues) {
      const key = String(issue.path[0] ?? "form");
      if (!out[key]) out[key] = issue.message;
    }
    return out;
  }, [form]);

  const isValid = Object.keys(errors).length === 0;

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg(null);

    const parsed = Schema.safeParse(form);
    if (!parsed.success) {
      setStatus("error");
      setErrorMsg("입력 값을 확인해주세요.");
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const data = (await res.json().catch(() => null)) as
        | { ok?: boolean; error?: string; message?: string }
        | null;
      if (!res.ok || !data?.ok) {
        setStatus("error");
        setErrorMsg(
          data?.error === "DB_ERROR"
            ? "저장 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요."
            : data?.message || "전송에 실패했습니다. 다시 시도해주세요.",
        );
        return;
      }

      setStatus("success");
      setForm({
        companyName: "",
        name: "",
        phone: "",
        email: "",
        message: "",
      });
    } catch {
      setStatus("error");
      setErrorMsg("네트워크 오류가 발생했습니다. 다시 시도해주세요.");
    } finally {
      setStatus((s) => (s === "success" ? "success" : "idle"));
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="회사명" hint={errors.companyName}>
          <input
            className={cn(inputBase, errors.companyName && "ring-1 ring-rose-400/60")}
            placeholder="예) J&M솔루션"
            value={form.companyName}
            onChange={(e) => setForm((f) => ({ ...f, companyName: e.target.value }))}
          />
        </Field>
        <Field label="담당자명" hint={errors.name}>
          <input
            className={cn(inputBase, errors.name && "ring-1 ring-rose-400/60")}
            placeholder="예) 홍길동"
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
          />
        </Field>
        <Field label="연락처" hint={errors.phone}>
          <input
            className={cn(inputBase, errors.phone && "ring-1 ring-rose-400/60")}
            placeholder="예) 010-0000-0000"
            value={form.phone}
            onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
          />
        </Field>
        <Field label="이메일" hint={errors.email}>
          <input
            className={cn(inputBase, errors.email && "ring-1 ring-rose-400/60")}
            placeholder="예) user@company.com"
            value={form.email}
            onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
          />
        </Field>
      </div>

      <Field label="문의내용" hint={errors.message}>
        <textarea
          className={cn(
            "min-h-36 w-full rounded-xl border border-[color:var(--border)] bg-[color:var(--surface)] px-4 py-3 text-sm text-[color:var(--text)] placeholder:text-[color:var(--muted-2)] outline-none focus:ring-2 focus:ring-[color:var(--ring)]",
            errors.message && "ring-1 ring-rose-400/60",
          )}
          placeholder="도입 배경, 적용 공정, 목표 KPI, 희망 일정 등을 작성해주시면 더 정확히 안내드립니다."
          value={form.message}
          onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
        />
      </Field>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="text-sm text-[color:var(--muted)]">
          {status === "success" ? (
            <span className="text-emerald-700">
              문의가 접수되었습니다. 빠르게 연락드리겠습니다.
            </span>
          ) : errorMsg ? (
            <span className="text-rose-700">{errorMsg}</span>
          ) : (
            <span>입력하신 정보는 문의 응대 목적 외 사용하지 않습니다.</span>
          )}
        </div>
        <Button
          type="submit"
          disabled={status === "submitting" || !isValid}
          className={cn(status === "submitting" && "opacity-70")}
        >
          {status === "submitting" ? "전송 중..." : "문의 전송"}
        </Button>
      </div>
    </form>
  );
}

