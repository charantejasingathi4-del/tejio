import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "../../../lib/supabase/server";

export const runtime = "nodejs";

type ChatMessage = { role: "user" | "assistant" | "system"; content: string };

export async function POST(request: Request) {
  try {
    const supabase = await createSupabaseServerClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ error: "Please sign in to use TEJIO AI." }, { status: 401 });

    const body = await request.json();
    const messages = Array.isArray(body.messages) ? body.messages as ChatMessage[] : [];
    const mode = typeof body.mode === "string" ? body.mode : "tutor";
    if (!messages.length || messages.length > 30) return NextResponse.json({ error: "Send between 1 and 30 messages." }, { status: 400 });
    if (messages.some((m) => !["user", "assistant"].includes(m.role) || typeof m.content !== "string" || m.content.length > 12000)) {
      return NextResponse.json({ error: "One or more messages are invalid." }, { status: 400 });
    }

    const apiKey = process.env.AI_GATEWAY_API_KEY;
    if (!apiKey) return NextResponse.json({ error: "AI is not configured yet. Add AI_GATEWAY_API_KEY in Vercel." }, { status: 503 });
    const instructions: Record<string, string> = {
      tutor: "You are TEJIO AI Tutor, a patient expert teacher. Explain concepts clearly, step by step, with examples. Ask a short check-for-understanding question when useful. Be accurate and admit uncertainty.",
      research: "You are TEJIO AI Research Assistant. Help structure research, explain concepts, compare evidence, and suggest search terms. Never fabricate citations, papers, URLs, or data. Clearly label unverified claims.",
      career: "You are TEJIO AI Career Coach. Give practical, ethical career guidance, skill roadmaps, project ideas, and interview practice. Avoid promising jobs or outcomes.",
      general: "You are TEJIO AI, a helpful learning and productivity companion. Be clear, supportive, practical, and accurate.",
    };
    const upstream = await fetch("https://ai-gateway.vercel.sh/v1/chat/completions", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: process.env.TEJIO_AI_MODEL || "openai/gpt-4o-mini",
        messages: [{ role: "system", content: instructions[mode] || instructions.tutor }, ...messages],
        temperature: 0.5,
      }),
    });
    const payload = await upstream.json().catch(() => ({}));
    if (!upstream.ok) return NextResponse.json({ error: payload?.error?.message || "The AI service could not complete that request." }, { status: upstream.status >= 400 && upstream.status < 600 ? upstream.status : 502 });
    const answer = payload?.choices?.[0]?.message?.content;
    if (typeof answer !== "string" || !answer.trim()) return NextResponse.json({ error: "The AI returned an empty response. Please try again." }, { status: 502 });
    return NextResponse.json({ answer });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Something went wrong." }, { status: 500 });
  }
}
