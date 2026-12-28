import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "../../../lib/supabase/server";

export const runtime = "nodejs";

export async function GET() {
  try {
    const supabase = await createSupabaseServerClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ error: "Please sign in." }, { status: 401 });
    const { data, error } = await supabase.from("profiles").select("id,full_name,avatar_url,created_at,updated_at").eq("id", user.id).maybeSingle();
    if (error) return NextResponse.json({ error: "Could not load profile." }, { status: 500 });
    return NextResponse.json({ profile: { id: user.id, email: user.email, full_name: data?.full_name ?? user.user_metadata?.full_name ?? "", avatar_url: data?.avatar_url ?? null, created_at: data?.created_at ?? user.created_at } });
  } catch { return NextResponse.json({ error: "Something went wrong." }, { status: 500 }); }
}

export async function PATCH(request: Request) {
  try {
    const supabase = await createSupabaseServerClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ error: "Please sign in." }, { status: 401 });
    const body = await request.json().catch(() => ({}));
    if (typeof body.full_name !== "string" || body.full_name.trim().length < 1 || body.full_name.trim().length > 80) {
      return NextResponse.json({ error: "Name must be between 1 and 80 characters." }, { status: 400 });
    }
    const full_name = body.full_name.trim();
    const { error: authError } = await supabase.auth.updateUser({ data: { full_name } });
    if (authError) return NextResponse.json({ error: "Could not update account details." }, { status: 400 });
    const { data, error } = await supabase.from("profiles").upsert({ id: user.id, full_name, updated_at: new Date().toISOString() }).select("id,full_name,avatar_url,created_at,updated_at").single();
    if (error) return NextResponse.json({ error: "Account updated, but profile storage failed. Check the profiles table." }, { status: 500 });
    return NextResponse.json({ profile: data });
  } catch { return NextResponse.json({ error: "Something went wrong." }, { status: 500 }); }
}
