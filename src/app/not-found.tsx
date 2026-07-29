import { SearchX } from "lucide-react";
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-[65vh] items-center justify-center px-5 text-center">
      <div>
        <SearchX className="mx-auto h-14 w-14 text-blue-600" />
        <h1 className="mt-5 text-4xl font-bold">Página não encontrada</h1>
        <p className="mt-3 text-muted-foreground">A ferramenta ou página que você procura não existe.</p>
        <Link
          href="/"
          className="mt-7 inline-flex h-12 items-center rounded-lg bg-blue-600 px-6 font-semibold text-white hover:bg-blue-700"
        >
          Voltar para o início
        </Link>
      </div>
    </main>
  );
}
