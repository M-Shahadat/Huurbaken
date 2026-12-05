import Link from "next/link";
import { Logo } from "@/components/Logo";

export default function RootPage() {
  return (
    <main className="grid min-h-svh place-items-center p-6">
      <div className="text-center">
        <Logo className="mx-auto h-8 w-auto" />
        <p className="mt-8 flex justify-center gap-3">
          <Link href="/nl/" className="btn btn-primary">Nederlands</Link>
          <Link href="/en/" className="btn btn-ghost">English</Link>
        </p>
      </div>
    </main>
  );
}
