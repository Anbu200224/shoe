import { useState } from 'react';
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { ACCENTS, COLORWAYS, PRODUCT_NAME } from '../data/product';
import { useProduct } from '../context/ProductContext';

export function CartDrawer() {
  const {
    cart,
    subtotal,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeItem,
    clearCart,
  } = useProduct();
  const [checkedOut, setCheckedOut] = useState(false);

  const handleCheckout = () => {
    setCheckedOut(true);
    setTimeout(() => {
      clearCart();
    }, 300);
  };

  const handleClose = () => {
    setIsCartOpen(false);
    setTimeout(() => setCheckedOut(false), 300);
  };

  return (
    <div
      className={`fixed inset-0 z-50 transition-opacity duration-300 ${
        isCartOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}
      aria-hidden={!isCartOpen}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/45 backdrop-blur-sm"
        onClick={handleClose}
      />

      {/* Slide-over panel */}
      <aside
        className={`absolute top-0 right-0 h-full w-full max-w-md bg-[#FAFAFA] text-[#111112] shadow-2xl flex flex-col transition-transform duration-300 ease-out ${
          isCartOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between px-6 py-5 border-b border-black/10 bg-white">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-4 w-4 text-black" />
            <h2 className="font-display text-sm font-bold uppercase tracking-[0.16em]">
              Your Bag
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close bag"
            className="rounded-full p-1.5 text-black/60 hover:bg-black/5 hover:text-black transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {checkedOut ? (
            <div className="flex h-full flex-col items-center justify-center text-center py-12">
              <CheckCircle2 className="h-12 w-12 text-[#0B46C8] mb-4" strokeWidth={1.6} />
              <h3 className="font-display text-xl font-bold tracking-tight">
                Order Confirmed
              </h3>
              <p className="mt-2 text-sm text-black/60 max-w-xs">
                Your custom {PRODUCT_NAME} build is queued for production. Expect tracking details shortly.
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="mt-6 rounded-full bg-black px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-white hover:bg-black/85 transition-colors"
              >
                Continue Exploring
              </button>
            </div>
          ) : cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center py-12">
              <ShoppingBag className="h-10 w-10 text-black/20 mb-3" strokeWidth={1.5} />
              <p className="font-display text-base font-semibold text-black/80">
                Your bag is empty
              </p>
              <p className="mt-1 text-xs text-black/50 max-w-[220px]">
                Customize your colorway, tune the feel, and add a pair when ready.
              </p>
            </div>
          ) : (
            <ul className="space-y-4">
              {cart.map((item) => {
                const colorway = COLORWAYS.find((c) => c.id === item.colorwayId) ?? COLORWAYS[0];
                const accent = ACCENTS.find((a) => a.id === item.accentId) ?? ACCENTS[0];
                return (
                  <li
                    key={item.id}
                    className="rounded-2xl border border-black/10 bg-white p-4 shadow-sm"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-black/10 bg-[#F2F2F0] flex items-center justify-center">
                          <span
                            className="h-8 w-8 rounded-full shadow-inner border border-black/10"
                            style={{ backgroundColor: colorway.hex }}
                          />
                          <span
                            className="absolute bottom-1.5 right-1.5 h-3.5 w-3.5 rounded-full border border-black/20"
                            style={{ backgroundColor: accent.hex }}
                          />
                        </div>
                        <div>
                          <h3 className="font-display text-sm font-bold text-black">
                            {PRODUCT_NAME}
                          </h3>
                          <p className="text-xs text-black/60">{colorway.name}</p>
                          <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] text-black/50">
                            <span>Size US {item.size}</span>
                            <span>•</span>
                            <span>Accent: {accent.name}</span>
                          </div>
                          <div className="mt-1 text-[10px] text-black/45">
                            Energy {item.energyReturn}% · Cushion {item.cushionFirmness}% · Tension {item.laceTension}%
                          </div>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        aria-label="Remove item"
                        className="text-black/35 hover:text-red-600 transition-colors p-1"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-black/5 pt-3">
                      <div className="inline-flex items-center gap-2 rounded-full border border-black/15 px-2 py-1">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, -1)}
                          aria-label="Decrease quantity"
                          className="p-0.5 text-black/70 hover:text-black"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="min-w-[18px] text-center text-xs font-semibold">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, 1)}
                          aria-label="Increase quantity"
                          className="p-0.5 text-black/70 hover:text-black"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <span className="font-display text-sm font-bold text-black">
                        ${(item.unitPrice * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {!checkedOut && cart.length > 0 && (
          <div className="border-t border-black/10 bg-white px-6 py-5 space-y-4">
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-black/60">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-black/60">
                <span>Express Shipping</span>
                <span className="text-emerald-700 font-medium">Free</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-black/10 font-display text-base font-bold text-black">
                <span>Total</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCheckout}
              className="w-full rounded-full bg-black py-3.5 text-xs font-bold uppercase tracking-[0.2em] text-white hover:bg-[#1f1f22] transition-colors"
            >
              Checkout — ${subtotal.toFixed(2)}
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
