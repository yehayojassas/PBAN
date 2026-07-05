import { NextResponse } from "next/server";
import { getSession, restoAutorise } from "@/lib/staff/auth";
import { getOrders, creerCommandeDemo, getSettings } from "@/lib/staff/store";

export async function GET(req: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Non authentifié." }, { status: 401 });

  const demande = new URL(req.url).searchParams.get("resto");
  const slug = restoAutorise(session, demande);
  if (!slug) return NextResponse.json({ error: "Aucun restaurant sélectionné." }, { status: 400 });

  return NextResponse.json({
    orders: getOrders(slug),
    settings: getSettings(slug),
    serverTime: Date.now(),
  });
}

/** Démo : simule une commande entrante (Telegram / site). */
export async function POST(req: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Non authentifié." }, { status: 401 });

  const demande = new URL(req.url).searchParams.get("resto");
  const slug = restoAutorise(session, demande);
  if (!slug) return NextResponse.json({ error: "Aucun restaurant sélectionné." }, { status: 400 });

  const order = creerCommandeDemo(slug);
  return NextResponse.json({ order });
}
