import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";

export async function middleware(request: NextRequest) {
  const token = await getToken({
    req: request,
    secret: process.env.NEXTAUTH_SECRET,
  });

  const { pathname } = request.nextUrl;

  if (!token) {
    const loginUrl = new URL("/login", request.url);
    return NextResponse.redirect(loginUrl);
  }

  // CA07: Bloqueia acesso de usuários não-ADMIN às rotas administrativas
  if (pathname.startsWith("/admin") && token.tipoUsuario !== "ADMIN") {
    const homeUrl = new URL("/colecao?erro=acesso-negado", request.url);
    return NextResponse.redirect(homeUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/colecao/:path*", "/admin/:path*"],
};
