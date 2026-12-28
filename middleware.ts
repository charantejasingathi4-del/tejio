import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

export async function middleware(request: NextRequest) {
  let response = NextResponse.next({ request });
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return response;

  const supabase = createServerClient(url, key, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
      },
    },
  });

  const { data: { user } } = await supabase.auth.getUser();
  const protectedPath = ["/dashboard", "/tutor", "/learn", "/practice", "/career", "/research", "/profile"].some(
    (path) => request.nextUrl.pathname === path || request.nextUrl.pathname.startsWith(path + "/")
  );
  if (protectedPath && !user) {
    const login = request.nextUrl.clone();
    login.pathname = "/login";
    login.searchParams.set("next", request.nextUrl.pathname);
    return NextResponse.redirect(login);
  }
  if (request.nextUrl.pathname === "/login" && user) {
    const target = request.nextUrl.searchParams.get("next");
    const safeTarget = target?.startsWith("/") && !target.startsWith("//") ? target : "/dashboard";
    return NextResponse.redirect(new URL(safeTarget, request.url));
  }
  return response;
}

export const config = {
  matcher: ["/dashboard/:path*", "/tutor/:path*", "/learn/:path*", "/practice/:path*", "/career/:path*", "/research/:path*", "/profile/:path*", "/login"],
};
