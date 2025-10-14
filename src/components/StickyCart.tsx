'use client';

import { useCart } from '@/context/CartContext';
import { formatIDR } from '@/utils/formatCurrency';
import { ShoppingCart, X } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function StickyCart() {
  const { items, cartCount, cartTotal, removeItem } = useCart();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(cartCount > 0);
  }, [cartCount]);

  if (!isVisible) return null;

  const displayItems = items.slice(0, 3); // Show max 3 items

  return (
    <div
      className="fixed bottom-14 left-4 right-4 z-50 bg-card border border-border rounded-lg shadow-lg p-4 md:hidden animate-in slide-in-from-bottom-2 duration-300"
      role="region"
      aria-label="Cart summary"
      aria-live="polite"
    >
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <ShoppingCart size={20} className="text-primary" />
          <span className="font-semibold text-card-foreground">
            Keranjang ({cartCount})
          </span>
        </div>
        <button
          onClick={() => setIsVisible(false)}
          className="text-muted-foreground hover:text-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 rounded"
          aria-label="Tutup ringkasan keranjang"
        >
          <X size={16} />
        </button>
      </div>

      {displayItems.length > 0 && (
        <div className="space-y-1 mb-3">
          {displayItems.map((item) => (
            <div key={item.id} className="flex items-center justify-between text-sm">
              <span className="truncate flex-1 mr-2">{item.title} (x{item.qty})</span>
              <button
                onClick={() => removeItem(item.id)}
                className="text-destructive hover:text-destructive/80 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 rounded"
                aria-label={`Hapus ${item.title} dari keranjang`}
              >
                <X size={14} />
              </button>
            </div>
          ))}
          {items.length > 3 && (
            <p className="text-xs text-muted-foreground">+{items.length - 3} item lainnya</p>
          )}
        </div>
      )}

      <div className="flex items-center justify-between mb-3">
        <span className="font-semibold text-card-foreground">Total:</span>
        <span className="font-bold text-primary">{formatIDR(cartTotal)}</span>
      </div>

      <button
        className="w-full bg-primary text-primary-foreground py-3 rounded-md font-medium hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 min-h-[44px]"
        aria-label="Lanjut ke checkout"
      >
        Checkout
      </button>
    </div>
  );
}
