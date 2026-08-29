import { createFileRoute, Link } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { ProductCard } from "@/components/ProductCard";
import { products, WHATSAPP_NUMBER } from "@/lib/products";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Empadas & Cia | Bolos, Tortas, Doces e Salgados" },
      {
        name: "description",
        content:
          "Bolos, tortas, doces e salgados artesanais feitos com carinho. Peça pelo celular e finalize no WhatsApp.",
      },
      { property: "og:title", content: "Empadas & Cia | Delícias artesanais" },
      {
        property: "og:description",
        content: "Monte seu pedido no carrinho e receba tudo feito com carinho.",
      },
    ],
  }),
  component: Index,
});

const destaques = products.filter((p) => p.category === "kits");

function Index() {
  return (
    <AppShell>
      <section className="gradient-soft px-4 pb-8 pt-8">
        <span className="inline-block rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">
          Feito com muito carinho ❤️
        </span>
        <h1 className="mt-3 font-display text-3xl font-bold leading-tight text-primary">
          Empadas, Bolos, Tortas, Doces e Salgados Artesanais
        </h1>
        <p className="mt-3 text-sm text-muted-foreground">
          Cada receita é preparada artesanalmente, pensando em surpreender você em cada detalhe.
        </p>
        <Link
          to="/cardapio"
          className="mt-5 block rounded-2xl gradient-warm py-4 text-center text-base font-semibold text-primary-foreground shadow-soft"
        >
          🍰 Explorar produtos
        </Link>
        <div className="mt-5 grid grid-cols-3 gap-2 text-center text-[11px] font-medium text-primary">
          {[
            ["❤️", "Artesanal"],
            ["🎂", "Sob encomenda"],
            ["🚚", "Entrega rápida"],
          ].map(([icon, label]) => (
            <div key={label} className="rounded-2xl bg-card px-2 py-3 shadow-soft">
              <div className="text-lg">{icon}</div>
              {label}
            </div>
          ))}
        </div>
      </section>

      <section className="px-4 py-8">
        <h2 className="font-display text-2xl font-bold text-primary">Kits em destaque</h2>
        <p className="mt-1 text-sm text-muted-foreground">Escolha o que vai melhorar seu dia!</p>
        <div className="mt-4 space-y-3">
          {destaques.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        <Link
          to="/cardapio"
          className="mt-4 block rounded-2xl border-2 border-primary py-3 text-center text-sm font-semibold text-primary"
        >
          Ver cardápio completo
        </Link>
      </section>

      <section className="bg-card px-4 py-8">
        <h2 className="font-display text-2xl font-bold text-primary">Quem somos</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Somos apaixonados por transformar momentos especiais em lembranças inesquecíveis através
          da confeitaria. Trabalhamos com bolos, tortas, doces e salgados preparados
          artesanalmente, com ingredientes selecionados e muito carinho.
        </p>
        <div className="mt-5 grid grid-cols-2 gap-3">
          {[
            ["❤️", "Feito com amor"],
            ["🌱", "Ingredientes selecionados"],
            ["🚚", "Entrega rápida"],
            ["🎈", "Eventos e festas"],
          ].map(([icon, label]) => (
            <div
              key={label}
              className="rounded-2xl border border-border p-3 text-sm font-medium text-primary"
            >
              <div className="text-xl">{icon}</div>
              {label}
            </div>
          ))}
        </div>
      </section>

      <section className="px-4 py-8">
        <h2 className="font-display text-2xl font-bold text-primary">Fale conosco</h2>
        <div className="mt-4 space-y-3">
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noreferrer"
            className="block rounded-2xl bg-card p-4 shadow-soft"
          >
            <p className="text-sm font-semibold text-primary">💬 WhatsApp</p>
            <p className="text-sm text-muted-foreground">+55 11 97083-7749</p>
          </a>
          <a
            href="https://www.instagram.com/empadascias"
            target="_blank"
            rel="noreferrer"
            className="block rounded-2xl bg-card p-4 shadow-soft"
          >
            <p className="text-sm font-semibold text-primary">📸 Instagram</p>
            <p className="text-sm text-muted-foreground">@Empadas&Cia</p>
          </a>
        </div>
        <p className="mt-8 text-center text-xs text-muted-foreground">
          © 2026 Empadas & Cia. Todos os direitos reservados.
        </p>
      </section>
    </AppShell>
  );
}
