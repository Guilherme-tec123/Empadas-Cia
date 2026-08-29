import { useState } from "react";
import { useCart } from "@/lib/cart";
import { WHATSAPP_NUMBER, formatBRL } from "@/lib/products";

export function CartDrawer() {
  const { items, total, isOpen, close, increment, decrement, remove, clear } = useCart();
  const [name, setName] = useState("");
  const [note, setNote] = useState("");
  const [error, setError] = useState(false);

  if (!isOpen) return null;

  const sendOrder = () => {
    if (!name.trim()) {
      setError(true);
      return;
    }
    const lines = items.map(
      (i) => `• ${i.qty}x ${i.name} — ${formatBRL(i.qty * i.price)}`,
    );
    const message =
      `*Novo pedido — Empadas & Cia*\n\n` +
      `*Nome:* ${name.trim()}\n\n` +
      `*Itens:*\n${lines.join("\n")}\n\n` +
      `*Total:* ${formatBRL(total)}` +
      (note.trim() ? `\n\n*Observações:* ${note.trim()}` : "");
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
      "_blank",
    );
    clear();
    setName("");
    setNote("");
    close();
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col justify-end bg-foreground/40 backdrop-blur-[2px]">
      <button aria-label="Fechar carrinho" className="flex-1" onClick={close} />
      <div className="max-h-[88vh] overflow-y-auto rounded-t-3xl bg-card p-5 pb-8 shadow-soft">
        <div className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-border" />
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-primary">🛒 Meu carrinho</h2>
          <button
            onClick={close}
            className="rounded-full bg-muted px-3 py-1 text-sm text-muted-foreground"
          >
            Fechar
          </button>
        </div>

        {items.length === 0 ? (
          <p className="py-10 text-center text-sm text-muted-foreground">
            Seu carrinho está vazio 🧁
          </p>
        ) : (
          <>
            <ul className="space-y-3">
              {items.map((item) => (
                <li
                  key={item.id}
                  className="flex items-center gap-3 rounded-2xl border border-border p-3"
                >
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold">{item.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {formatBRL(item.price)} · {formatBRL(item.price * item.qty)}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => decrement(item.id)}
                      className="size-8 rounded-full bg-muted text-lg leading-none text-primary"
                    >
                      −
                    </button>
                    <span className="w-5 text-center text-sm font-semibold">{item.qty}</span>
                    <button
                      onClick={() => increment(item.id)}
                      className="size-8 rounded-full gradient-warm text-lg leading-none text-primary-foreground"
                    >
                      +
                    </button>
                  </div>
                  <button
                    onClick={() => remove(item.id)}
                    aria-label={`Remover ${item.name}`}
                    className="text-muted-foreground"
                  >
                    ✕
                  </button>
                </li>
              ))}
            </ul>

            <div className="mt-5 space-y-3">
              <div>
                <label htmlFor="cart-name" className="text-sm font-medium">
                  Seu nome *
                </label>
                <input
                  id="cart-name"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    setError(false);
                  }}
                  placeholder="Ex.: Maria Silva"
                  className="mt-1 w-full rounded-xl border border-border bg-background px-4 py-3 text-base outline-none focus:border-secondary"
                />
                {error && (
                  <p className="mt-1 text-xs text-destructive">
                    Informe seu nome para identificarmos o pedido.
                  </p>
                )}
              </div>
              <div>
                <label htmlFor="cart-note" className="text-sm font-medium">
                  Observações (opcional)
                </label>
                <textarea
                  id="cart-note"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  rows={2}
                  placeholder="Sabores, horário de entrega..."
                  className="mt-1 w-full resize-none rounded-xl border border-border bg-background px-4 py-3 text-base outline-none focus:border-secondary"
                />
              </div>

              <div className="flex items-center justify-between rounded-2xl bg-muted px-4 py-3">
                <span className="text-sm text-muted-foreground">Total</span>
                <strong className="text-lg text-primary">{formatBRL(total)}</strong>
              </div>

              <button
                onClick={sendOrder}
                className="w-full rounded-2xl gradient-warm py-4 text-base font-semibold text-primary-foreground shadow-soft active:scale-[0.99]"
              >
                Finalizar pedido no WhatsApp
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
