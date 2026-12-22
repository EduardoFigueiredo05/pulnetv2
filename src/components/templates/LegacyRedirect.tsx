import React from "react";
import Link from "next/link";
import type { Metadata } from "next";

// Página de reserva para endereços antigos: redireciona no navegador caso o 301 do servidor
// (public/.htaccess) ainda não esteja ativo. Não é indexada pelos buscadores.
export const legacyMetadata = (to: string): Metadata => ({
  title: "Página movida | Pulnet Tecnologia",
  robots: { index: false, follow: true },
  alternates: { canonical: to },
});

export function LegacyRedirect({ to }: { to: string }) {
  return (
    <main className="min-h-[60vh] flex items-center justify-center px-4 pt-32">
      <meta httpEquiv="refresh" content={`0; url=${to}`} />
      <p className="text-slate-600 text-center">
        Esta página mudou de endereço.{" "}
        <Link href={to} className="text-sky-700 font-bold hover:underline">
          Clique aqui se não for redirecionado.
        </Link>
      </p>
    </main>
  );
}
