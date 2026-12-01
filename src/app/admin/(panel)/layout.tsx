import { count, eq } from "drizzle-orm";
import { Sidebar } from "@/components/admin/Sidebar";
import { db } from "@/db";
import { contactMessages } from "@/db/schema";
import { requireUser } from "@/lib/dal";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser();
  const [{ unread }] = await db
    .select({ unread: count() })
    .from(contactMessages)
    .where(eq(contactMessages.isRead, false));
  return (
    <div className="flex-1 lg:pl-64">
      <Sidebar userName={user.name} unread={unread} />
      <main id="contenu" className="mx-auto max-w-6xl p-4 sm:p-8">{children}</main>
    </div>
  );
}
