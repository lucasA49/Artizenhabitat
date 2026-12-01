"use server";

import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { db } from "@/db";
import { contactMessages } from "@/db/schema";
import { requireUser } from "@/lib/dal";

export async function toggleMessageRead(formData: FormData) {
  await requireUser();
  const id = Number(formData.get("id"));
  const isRead = formData.get("isRead") === "1";
  if (!id) return;
  await db.update(contactMessages).set({ isRead }).where(eq(contactMessages.id, id));
  revalidatePath("/admin", "layout");
}

export async function deleteMessage(formData: FormData) {
  await requireUser();
  const id = Number(formData.get("id"));
  if (!id) return;
  await db.delete(contactMessages).where(eq(contactMessages.id, id));
  revalidatePath("/admin", "layout");
}
