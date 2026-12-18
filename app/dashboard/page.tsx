import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import DashboardClient from "./dashboard-client";

export default async function DashboardPage() {
  let user;
  try {
    const supabase = await createClient();
    const { data, error } = await supabase.auth.getUser();
    if (error || !data.user) redirect("/login");
    user = data.user;
  } catch (error) {
    if (error instanceof Error && error.message.includes("NEXT_REDIRECT")) throw error;
    return (
      <main className="min-h-screen bg-[#f7f6ff] p-8 text-slate-900">
        <div className="mx-auto max-w-3xl rounded-3xl bg-white p-8 shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-widest text-violet-600">TEJIO AI setup</p>
          <h1 className="mt-3 text-3xl font-bold">Connect your learning space</h1>
          <p className="mt-3 text-slate-600">Add your Supabase project URL and anon key to the Vercel environment variables, then redeploy.</p>
          <Link className="mt-6 inline-block rounded-full bg-violet-600 px-5 py-3 font-semibold text-white" href="/login">Go to sign in</Link>
        </div>
      </main>
    );
  }

  return <DashboardClient name={user.user_metadata?.full_name || user.email?.split("@")[0] || "Learner"} email={user.email || ""} />;
}
