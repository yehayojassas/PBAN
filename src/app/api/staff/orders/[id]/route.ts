import { NextResponse } from "next/server";
import { getSession, restoAutorise } from "@/lib/staff/auth";
import { getOrder, transitionOrder } from "@/lib/staff/store";
import type { OrderAction } from "@/lib/staff/types";

const ACTIONS: OrderAction[] = ["accept", "refuse", "ready", "out_for_delivery", "complete", "reprint"];

export async function POST(
  req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Non authentifié." }, { status: 401 });

  const { id } = await params;
  const { action } = (await req.json().catch(() => ({}))) as { action?: OrderAction };
  if (!action || !ACTIONS.includes(action)) {
    return NextResponse.json({ error: "Action inconnue." }, { status: 400 });
  }

  // Scoping : le membre ne peut agir que sur une commande de son resto.
  const order = getOrder(id);
  if (!order) return NextResponse.json({ error: "Commande introuvable." }, { status: 404 });
  const slug = restoAutorise(session, order.restaurantSlug);
  if (slug !== order.restaurantSlug) {
    return NextResponse.json({ error: "Accès refusé à cette commande." }, { status: 403 });
  }

  const res = transitionOrder(id, action, session.email);
  if (!res.ok) return NextResponse.json({ error: res.error }, { status: 409 });
  return NextResponse.json({ order: res.order });
}
