import { NextResponse } from "next/server";
import { getSession, restoAutorise } from "@/lib/staff/auth";
import { getHistory, getStats } from "@/lib/staff/store";

export async function GET(req: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Non authentifié." }, { status: 401 });
  const url = new URL(req.url);
  const slug = restoAutorise(session, url.searchParams.get("resto"));
  if (!slug) return NextResponse.json({ error: "Aucun restaurant." }, { status: 400 });

  const q = (url.searchParams.get("q") ?? "").trim().toLowerCase();
  let orders = getHistory(slug);
  if (q) {
    orders = orders.filter(
      (o) => o.id.toLowerCase().includes(q) || o.client.nom.toLowerCase().includes(q),
    );
  }
  return NextResponse.json({ orders, stats: getStats(slug) });
}
