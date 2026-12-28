import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "../../../../lib/supabase/server";

export const runtime = "nodejs";

export async function GET() {
  try {
    const supabase = await createSupabaseServerClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ error: "Please sign in." }, { status: 401 });
    const { data, error } = await supabase.from("quiz_attempts").select("id,quiz_key,score,total,completed_at")
      .eq("user_id", user.id).order("completed_at", { ascending: false }).limit(50);
    if (error) return NextResponse.json({ error: "Could not load practice history." }, { status: 500 });
    return NextResponse.json({ attempts: data || [] });
  } catch { return NextResponse.json({ error: "Something went wrong." }, { status: 500 }); }
}

export async function POST(request: Request) {
  try {
    const supabase = await createSupabaseServerClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ error: "Please sign in." }, { status: 401 });
    const body = await request.json().catch(() => ({}));
    const quiz_key = typeof body.quiz_key === "string" ? body.quiz_key.trim() : "";
    const score = body.score;
    const total = body.total;
    if (!/^[a-z0-9_-]{1,80}$/i.test(quiz_key) || !Number.isInteger(score) || !Number.isInteger(total) || total < 1 || total > 100 || score < 0 || score > total) {
      return NextResponse.json({ error: "Valid quiz_key, score and total are required." }, { status: 400 });
    }
    const { data, error } = await supabase.from("quiz_attempts").insert({ user_id: user.id, quiz_key, score, total })
      .select("id,quiz_key,score,total,completed_at").single();
    if (error) return NextResponse.json({ error: "Could not save practice result." }, { status: 500 });
    return NextResponse.json({ attempt: data }, { status: 201 });
  } catch { return NextResponse.json({ error: "Something went wrong." }, { status: 500 }); }
}
