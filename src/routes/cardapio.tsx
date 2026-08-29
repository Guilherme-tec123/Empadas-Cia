import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { AppShell } from "@/components/AppShell";
import { ProductCard } from "@/components/ProductCard";
import { categories, products, type Category } from "@/lib/products";

export const Route = createFileRoute("/cardapio")({
  head: () => ({
    meta: [
      { title: "Cardápio | Empadas & Cia" },
      {
        name: "description",
        content:
          "Empadas, bolos, tortas, doces e salgados artesanais. Monte seu pedido e envie direto pelo WhatsApp.",
      },
      { property: "og:title", content: "Cardápio | Empadas & Cia" },
      {
        property: "og:description",
        content: "Escolha suas delícias artesanais e peça pelo WhatsApp.",
      },
    ],
  }),
  component: Cardapio,
});

function Cardapio() {
  const [active, setActive] = useState<Category | "todos">("todos");
  const list = active === "todos" ? products : products.filter((p) => p.category === active);

  return (
    <AppShell>
      <section className="px-4 pt-6">
        <h1 className="font-display text-3xl font-bold text-primary">Nosso Cardápio</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Conheça todas as nossas delícias feitas com carinho.
        </p>

        <div className="-mx-4 mt-5 flex gap-2 overflow-x-auto px-4 pb-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActive(cat.id)}
              className={`shrink-0 rounded-full border-2 border-primary px-4 py-2 text-sm font-semibold transition-colors ${
                active === cat.id
                  ? "bg-primary text-primary-foreground"
                  : "bg-card text-primary"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="mt-4 space-y-3">
          {list.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </AppShell>
  );
}
