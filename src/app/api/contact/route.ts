import { NextResponse } from "next/server";
import { z } from "zod";
import { supabaseAdmin } from "@/lib/supabaseAdmin";

const ContactSchema = z.object({
  companyName: z.string().min(1).max(120),
  name: z.string().min(1).max(60),
  phone: z.string().min(6).max(30),
  email: z.string().email().max(120),
  message: z.string().min(5).max(2000),
});

export async function POST(req: Request) {
  try {
    const json = await req.json();
    const parsed = ContactSchema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: "INVALID_INPUT", details: parsed.error.flatten() },
        { status: 400 },
      );
    }

    const sb = supabaseAdmin();
    const { error } = await sb.from("contact_inquiries").insert({
      company_name: parsed.data.companyName,
      name: parsed.data.name,
      phone: parsed.data.phone,
      email: parsed.data.email,
      message: parsed.data.message,
      source: "website",
    });

    if (error) {
      return NextResponse.json(
        { ok: false, error: "DB_ERROR" },
        { status: 500 },
      );
    }

    return NextResponse.json({ ok: true });
  } catch (e) {
    return NextResponse.json(
      {
        ok: false,
        error: "SERVER_ERROR",
        message: e instanceof Error ? e.message : "Unknown error",
      },
      { status: 500 },
    );
  }
}

