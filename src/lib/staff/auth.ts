import { cookies } from "next/headers";
import { STAFF } from "./store";
import { COOKIE } from "./cookie";
import type { StaffMember, StaffSession } from "./types";

/**
 * Auth staff — version démo (cookie de session signé-léger).
 * À remplacer par Auth.js (rôle `staff`, scoping resto) sans toucher l'UI :
 * `getSession()` reste l'unique point de lecture côté serveur.
 */
export { COOKIE };

export function verifierIdentifiants(email: string, password: string): StaffMember | null {
  const m = STAFF.find((s) => s.email.toLowerCase() === email.toLowerCase());
  if (!m || m.password !== password) return null;
  return m;
}

export function encoderSession(m: StaffMember): string {
  const s: StaffSession = {
    email: m.email,
    nom: m.nom,
    role: m.role,
    restaurantSlug: m.restaurantSlug,
  };
  return Buffer.from(JSON.stringify(s)).toString("base64url");
}

export function decoderSession(value: string | undefined): StaffSession | null {
  if (!value) return null;
  try {
    return JSON.parse(Buffer.from(value, "base64url").toString()) as StaffSession;
  } catch {
    return null;
  }
}

/** Session courante (server components / routes). */
export async function getSession(): Promise<StaffSession | null> {
  const c = await cookies();
  return decoderSession(c.get(COOKIE)?.value);
}

/**
 * Restaurant sur lequel agit le membre pour cette requête.
 * Un manager multi-restos peut cibler un resto via `demande` ; un staff est
 * verrouillé sur le sien (rejet si tentative sur un autre).
 */
export function restoAutorise(session: StaffSession, demande?: string | null): string | null {
  if (session.role === "manager") return demande ?? null;
  // staff : verrouillé sur son resto
  if (demande && demande !== session.restaurantSlug) return null;
  return session.restaurantSlug;
}
