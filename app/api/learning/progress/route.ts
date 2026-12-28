import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "../../../../lib/supabase/server";

export const runtime = "nodejs";

export async function GET(request: Request) {
  try {
    const supabase = await createSupabaseServerClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ error: "Please sign in." }, { status: 401 });
    const pathKey = new URL(request.url).searchParams.get("path");
    let query = supabase.from("learning_progress").select("id,path_key,topic_key,completed,updated_at").eq("user_id", user.id);
    if (pathKey) query = query.eq("path_key", pathKey);
    const { data, error } = await query.order("updated_at", { ascending: false }).limit(500);
    if (error) return NextResponse.json({ error: "Could not load learning progress." }, { status: 500 });
    return NextResponse.json({ progress: data || [] });
  } catch { return NextResponse.json({ error: "Something went wrong." }, { status: 500 }); }
}

export async function PUT(request: Request) {
  try {
    const supabase = await createSupabaseServerClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ error: "Please sign in." }, { status: 401 });
    const body = await request.json().catch(() => ({}));
    const path_key = typeof body.path_key === "string" ? body.path_key.trim() : "";
    const topic_key = typeof body.topic_key === "string" ? body.topic_key.trim() : "";
    if (!/^[a-z0-9_-]{1,80}$/i.test(path_key) || !/^[a-z0-9_-]{1,100}$/i.test(topic_key) || typeof body.completed !== "boolean") {
      return NextResponse.json({ error: "Valid path_key, topic_key and completed fields are required." }, { status: 400 });
    }
    const { data, error } = await supabase.from("learning_progress").upsert(
      { user_id: user.id, path_key, topic_key, completed: body.completed, updated_at: new Date().toISOString() },
      { onConflict: "user_id,path_key,topic_key" }
    ).select("id,path_key,topic_key,completed,updated_at").single();
    if (error) return NextResponse.json({ error: "Could not save learning progress." }, { status: 500 });
    return NextResponse.json({ progress: data });
  } catch { return NextResponse.json({ error: "Something went wrong." }, { status: 500 }); }
}
