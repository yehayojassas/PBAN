import { getSession } from "@/lib/staff/auth";
import { StaffProvider } from "@/components/staff/StaffProvider";
import { StaffShell } from "@/components/staff/StaffShell";

export const metadata = { title: "Espace staff", robots: { index: false } };

export default async function StaffLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getSession();

  // Pas de session → page de login (le middleware protège déjà les autres routes).
  if (!session) return <>{children}</>;

  return (
    <StaffProvider session={session}>
      <StaffShell>{children}</StaffShell>
    </StaffProvider>
  );
}
