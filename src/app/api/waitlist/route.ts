import { createClient } from "@supabase/supabase-js";
import { NextResponse } from "next/server";

const DISCOMFORT_OPTIONS = [
  "Late night",
  "Unknown areas",
  "Public transport",
  "Cabs/autos",
  "Other",
] as const;

type Body = {
  name?: string;
  email?: string;
  phone?: string;
  discomfort_situation?: string;
};

function validate(body: Body): string | null {
  const name = body.name?.trim();
  const email = body.email?.trim();
  const phone = body.phone?.trim();
  const discomfort = body.discomfort_situation?.trim();

  if (!name) return "Name is required.";
  if (!email) return "Email is required.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return "Enter a valid email.";
  if (!phone) return "Phone number is required.";
  if (!discomfort) return "Please select an option.";
  if (!DISCOMFORT_OPTIONS.includes(discomfort as (typeof DISCOMFORT_OPTIONS)[number])) {
    return "Invalid selection.";
  }
  return null;
}

export async function POST(request: Request) {
  let body: Body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON." }, { status: 400 });
  }

  const validationError = validate(body);
  if (validationError) {
    return NextResponse.json({ error: validationError }, { status: 400 });
  }

  const name = body.name!.trim();
  const email = body.email!.trim();
  const phone = body.phone!.trim();
  const discomfort_situation = body.discomfort_situation!.trim();
  const timestamp = new Date().toISOString();

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const key = serviceKey || anonKey;

  if (!url || !key) {
    console.log("[waitlist] Supabase not configured — payload:", {
      name,
      email,
      phone,
      discomfort_situation,
      timestamp,
    });
    return NextResponse.json({ ok: true, mode: "console" });
  }

  const supabase = createClient(url, key);
  const { error } = await supabase.from("waitlist").insert({
    name,
    email,
    phone,
    discomfort_situation,
    timestamp,
  });

  if (error) {
    console.error("[waitlist] Supabase insert error:", error.message);
    return NextResponse.json(
      { error: "Could not save your signup. Please try again." },
      { status: 500 }
    );
  }

  return NextResponse.json({ ok: true, mode: "supabase" });
}
