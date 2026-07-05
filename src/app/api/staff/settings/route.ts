import { NextResponse } from "next/server";
import { getSession, restoAutorise } from "@/lib/staff/auth";
import { getSettings, setSettings } from "@/lib/staff/store";

export async function GET(req: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Non authentifié." }, { status: 401 });
  const slug = restoAutorise(session, new URL(req.url).searchParams.get("resto"));
  if (!slug) return NextResponse.json({ error: "Aucun restaurant." }, { status: 400 });
  return NextResponse.json({ settings: getSettings(slug) });
}

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Non authentifié." }, { status: 401 });
  const slug = restoAutorise(session, new URL(req.url).searchParams.get("resto"));
  if (!slug) return NextResponse.json({ error: "Aucun restaurant." }, { status: 400 });

  const patch = (await req.json().catch(() => ({}))) as {
    ouvertAujourdhui?: boolean;
    tempsPreparation?: string;
  };
  return NextResponse.json({ settings: setSettings(slug, patch) });
}
