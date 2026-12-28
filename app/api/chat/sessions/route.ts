import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "../../../../lib/supabase/server";

export const runtime = "nodejs";

export async function GET() {
  try {
    const supabase = await createSupabaseServerClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ error: "Please sign in." }, { status: 401 });
    const { data, error } = await supabase.from("chat_sessions")
      .select("id,title,mode,created_at,updated_at")
      .eq("user_id", user.id).order("updated_at", { ascending: false }).limit(100);
    if (error) return NextResponse.json({ error: "Could not load conversations." }, { status: 500 });
    return NextResponse.json({ sessions: data || [] });
  } catch { return NextResponse.json({ error: "Something went wrong." }, { status: 500 }); }
}

export async function POST(request: Request) {
  try {
    const supabase = await createSupabaseServerClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ error: "Please sign in." }, { status: 401 });
    const body = await request.json().catch(() => ({}));
    const title = typeof body.title === "string" ? body.title.trim().slice(0, 100) : "New conversation";
    const mode = ["tutor", "research", "career", "general"].includes(body.mode) ? body.mode : "tutor";
    const { data, error } = await supabase.from("chat_sessions")
      .insert({ user_id: user.id, title: title || "New conversation", mode })
      .select("id,title,mode,created_at,updated_at").single();
    if (error) return NextResponse.json({ error: "Could not create conversation." }, { status: 500 });
    return NextResponse.json({ session: data }, { status: 201 });
  } catch { return NextResponse.json({ error: "Something went wrong." }, { status: 500 }); }
}

export async function DELETE(request: Request) {
  try {
    const supabase = await createSupabaseServerClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ error: "Please sign in." }, { status: 401 });
    const id = new URL(request.url).searchParams.get("id");
    if (!id) return NextResponse.json({ error: "Conversation id is required." }, { status: 400 });
    const { error } = await supabase.from("chat_sessions").delete().eq("id", id).eq("user_id", user.id);
    if (error) return NextResponse.json({ error: "Could not delete conversation." }, { status: 500 });
    return NextResponse.json({ success: true });
  } catch { return NextResponse.json({ error: "Something went wrong." }, { status: 500 }); }
}
