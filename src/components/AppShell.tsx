import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { useCart } from "@/lib/cart";
import { CartDrawer } from "./CartDrawer";
import { WHATSAPP_NUMBER } from "@/lib/products";

export function AppShell({ children }: { children: ReactNode }) {
  const { count, open } = useCart();

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-[520px] flex-col bg-background">
      <header className="sticky top-0 z-40 border-b border-border bg-card/95 backdrop-blur">
        <div className="flex h-16 items-center justify-between px-4">
          <Link to="/" className="font-display text-xl font-bold text-primary">
            🍰 Empadas & Cia
          </Link>
          <button
            onClick={open}
            aria-label="Abrir carrinho"
            className="relative rounded-full gradient-warm px-4 py-2 text-sm font-semibold text-primary-foreground"
          >
            🛒
            {count > 0 && (
              <span className="absolute -right-1 -top-1 grid size-5 place-items-center rounded-full bg-accent text-[11px] font-bold text-accent-foreground">
                {count}
              </span>
            )}
          </button>
        </div>
      </header>

      <main className="flex-1 pb-24">{children}</main>

      <nav className="fixed bottom-0 left-1/2 z-40 w-full max-w-[520px] -translate-x-1/2 border-t border-border bg-card/95 backdrop-blur">
        <div className="grid grid-cols-3 py-2 text-xs font-medium">
          <Link
            to="/"
            className="flex flex-col items-center gap-1 py-1 text-muted-foreground"
            activeProps={{ className: "text-primary" }}
            activeOptions={{ exact: true }}
          >
            <span className="text-lg">🏠</span>
            Início
          </Link>
          <Link
            to="/cardapio"
            className="flex flex-col items-center gap-1 py-1 text-muted-foreground"
            activeProps={{ className: "text-primary" }}
          >
            <span className="text-lg">📖</span>
            Cardápio
          </Link>
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noreferrer"
            className="flex flex-col items-center gap-1 py-1 text-muted-foreground"
          >
            <span className="text-lg">💬</span>
            Contato
          </a>
        </div>
      </nav>

      <CartDrawer />
    </div>
  );
}
