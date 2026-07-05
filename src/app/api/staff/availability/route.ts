import { NextResponse } from "next/server";
import { getSession, restoAutorise } from "@/lib/staff/auth";
import { getRupture, setAvailability } from "@/lib/staff/store";

export async function GET(req: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Non authentifié." }, { status: 401 });
  const slug = restoAutorise(session, new URL(req.url).searchParams.get("resto"));
  if (!slug) return NextResponse.json({ error: "Aucun restaurant." }, { status: 400 });
  return NextResponse.json({ rupture: getRupture(slug) });
}

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Non authentifié." }, { status: 401 });
  const demande = new URL(req.url).searchParams.get("resto");
  const slug = restoAutorise(session, demande);
  if (!slug) return NextResponse.json({ error: "Aucun restaurant." }, { status: 400 });

  const { itemId, disponible } = (await req.json().catch(() => ({}))) as {
    itemId?: string;
    disponible?: boolean;
  };
  if (!itemId) return NextResponse.json({ error: "Item manquant." }, { status: 400 });

  const rupture = setAvailability(slug, itemId, disponible ?? false);
  return NextResponse.json({ rupture });
}
