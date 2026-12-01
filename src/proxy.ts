import { NextResponse, type NextRequest } from "next/server";
import { decrypt, SESSION_COOKIE } from "@/lib/session";

/**
 * Vérification « optimiste » : redirige vers la connexion si aucune session valide.
 * La vraie autorisation est refaite côté serveur (DAL) dans chaque page et action.
 */
export async function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const session = await decrypt(req.cookies.get(SESSION_COOKIE)?.value);
  const isLogin = pathname === "/admin/login";

  if (!session?.userId && !isLogin) {
    const url = new URL("/admin/login", req.nextUrl);
    url.searchParams.set("next", pathname);
    return NextResponse.redirect(url);
  }
  if (session?.userId && isLogin) {
    return NextResponse.redirect(new URL("/admin", req.nextUrl));
  }
  const res = NextResponse.next();
  res.headers.set("X-Robots-Tag", "noindex, nofollow");
  return res;
}

export const config = { matcher: ["/admin", "/admin/:path*"] };
