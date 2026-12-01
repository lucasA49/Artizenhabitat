import { desc } from "drizzle-orm";
import { deleteMessage, toggleMessageRead } from "@/actions/messages";
import { ConfirmSubmit } from "@/components/admin/ConfirmSubmit";
import { db } from "@/db";
import { contactMessages } from "@/db/schema";
import { requireUser } from "@/lib/dal";

export const metadata = { title: "Messages" };

const dt = new Intl.DateTimeFormat("fr-FR", { dateStyle: "long", timeStyle: "short", timeZone: "Europe/Paris" });

export default async function MessagesPage() {
  await requireUser();
  const messages = await db.select().from(contactMessages).orderBy(desc(contactMessages.createdAt)).limit(200);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-extrabold">Messages reçus</h1>
      {messages.length === 0 && <p className="text-taupe-500">Aucun message pour le moment.</p>}
      <ul className="space-y-4">
        {messages.map((m) => (
          <li key={m.id} className={`rounded-2xl border bg-white p-6 ${m.isRead ? "border-line" : "border-gold-400 shadow-sm"}`}>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="font-display text-lg font-bold">
                  {!m.isRead && <span className="mr-2 inline-block size-2.5 rounded-full bg-gold-500" aria-label="Non lu" />}
                  {m.name}
                </p>
                <p className="text-sm text-taupe-600">{dt.format(m.createdAt)}</p>
              </div>
              <div className="flex items-center gap-2">
                <form action={toggleMessageRead}>
                  <input type="hidden" name="id" value={m.id} />
                  <input type="hidden" name="isRead" value={m.isRead ? "0" : "1"} />
                  <button className="rounded-lg px-3 py-1.5 text-xs font-semibold hover:bg-sand">
                    {m.isRead ? "Marquer non lu" : "Marquer comme lu"}
                  </button>
                </form>
                <form action={deleteMessage}>
                  <input type="hidden" name="id" value={m.id} />
                  <ConfirmSubmit />
                </form>
              </div>
            </div>
            <dl className="mt-4 grid gap-x-6 gap-y-2 text-sm sm:grid-cols-2">
              <div><dt className="inline text-taupe-500">E-mail : </dt><dd className="inline"><a href={`mailto:${m.email}`} className="font-medium text-gold-700 hover:underline">{m.email}</a></dd></div>
              {m.phone && <div><dt className="inline text-taupe-500">Téléphone : </dt><dd className="inline"><a href={`tel:${m.phone.replace(/\s/g, "")}`} className="font-medium text-gold-700 hover:underline">{m.phone}</a></dd></div>}
              {m.postalCode && <div><dt className="inline text-taupe-500">Code postal : </dt><dd className="inline">{m.postalCode}</dd></div>}
              {m.service && <div><dt className="inline text-taupe-500">Projet : </dt><dd className="inline">{m.service}</dd></div>}
            </dl>
            <p className="mt-4 rounded-xl bg-sand/60 p-4 text-sm whitespace-pre-line">{m.message}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
