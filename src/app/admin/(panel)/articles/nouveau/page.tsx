import { PostEditor } from "@/components/admin/PostEditor";
import { requireUser } from "@/lib/dal";

export const metadata = { title: "Nouvel article" };

export default async function NewArticlePage() {
  await requireUser();
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-extrabold">Nouvel article</h1>
      <PostEditor />
    </div>
  );
}
