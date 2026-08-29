import { useCart } from "../lib/cart";
import type { Product } from "../lib/products";

export function ProductCard({ product }: { product: Product }) {
  const { add, open } = useCart();

  return (
    <article className="flex gap-3 rounded-3xl border border-border bg-card p-3 shadow-soft">
      
      <div className="size-24 shrink-0 overflow-hidden rounded-2xl">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover"
        />
      </div>

      <div className="flex min-w-0 flex-1 flex-col">
        <h3 className="font-display text-base font-semibold text-primary">
          {product.name}
        </h3>

        <p className="mt-0.5 line-clamp-2 text-xs text-muted-foreground">
          {product.description}
        </p>

        <div className="mt-auto flex items-center justify-between gap-2 pt-2">
          <span className="text-sm font-bold text-secondary">
            {product.priceLabel}
          </span>

          <button
            onClick={() => {
              add(product);
              open();
            }}
            className="rounded-full gradient-warm px-4 py-2 text-xs font-semibold text-primary-foreground active:scale-95"
          >
            + Adicionar
          </button>
        </div>
      </div>

    </article>
  );
}