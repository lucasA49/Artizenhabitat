import Image from "next/image";
import { LoginForm } from "@/components/admin/LoginForm";
import logo from "../../../../public/logo-artizen.png";

export const metadata = { title: "Connexion" };

export default async function LoginPage({ searchParams }: PageProps<"/admin/login">) {
  const next = (await searchParams).next;
  return (
    <main id="contenu" className="grid min-h-dvh flex-1 place-items-center bg-ink px-4 py-12">
      <div className="w-full max-w-md">
        <Image src={logo} alt="Artizen Habitat" loading="eager" fetchPriority="high" className="mask-edges mx-auto h-auto w-64" />
        <div className="mt-6 border border-white/10 bg-ink-800 p-8">
          <h1 className="text-center text-2xl font-semibold text-white">Espace administrateur</h1>
          <p className="mt-2 text-center text-sm text-white/60">Connectez-vous pour gérer votre site.</p>
          <LoginForm next={typeof next === "string" ? next : ""} />
        </div>
      </div>
    </main>
  );
}
