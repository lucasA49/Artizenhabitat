import { PasswordForm } from "@/components/admin/PasswordForm";
import { requireUser } from "@/lib/dal";

export const metadata = { title: "Mon compte" };

export default async function AccountPage() {
  const user = await requireUser();
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-extrabold">Mon compte</h1>
      <p className="text-taupe-600">{user.name} — {user.email}</p>
      <PasswordForm />
    </div>
  );
}
