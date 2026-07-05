import { NextResponse } from "next/server";
import { verifierIdentifiants, encoderSession, COOKIE } from "@/lib/staff/auth";

export async function POST(req: Request) {
  const { email, password } = (await req.json().catch(() => ({}))) as {
    email?: string;
    password?: string;
  };
  const membre = verifierIdentifiants(email ?? "", password ?? "");
  if (!membre) {
    return NextResponse.json({ error: "Identifiants invalides." }, { status: 401 });
  }

  const res = NextResponse.json({
    ok: true,
    session: {
      email: membre.email,
      nom: membre.nom,
      role: membre.role,
      restaurantSlug: membre.restaurantSlug,
    },
  });
  res.cookies.set(COOKIE, encoderSession(membre), {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 8, // session courte (8 h)
  });
  return res;
}
