import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import {
  FREE_SHIPPING_THRESHOLD,
  useCart,
} from '../context/CartContext';
import { formatINR } from '../utils/format';
import { ProductVisual } from './ProductVisual';

export function CartDrawer() {
  const {
    items,
    cartCount,
    subtotal,
    shippingFee,
    total,
    isDrawerOpen,
    closeDrawer,
    updateQuantity,
    removeFromCart,
  } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isDrawerOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeDrawer();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isDrawerOpen, closeDrawer]);

  if (!isDrawerOpen) return null;

  const remainingForFreeShipping = Math.max(
    0,
    FREE_SHIPPING_THRESHOLD - subtotal
  );

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
    >
      <div
        className="fixed inset-0 bg-[#141413]/45 backdrop-blur-[2px] transition-opacity"
        onClick={closeDrawer}
      />

      <aside className="relative z-10 w-full max-w-md bg-[#FAF8F5] h-full flex flex-col border-l border-[#E5DFD3] shadow-2xl">
        <div className="px-6 py-5 border-b border-[#E5DFD3] flex items-center justify-between">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[#141413]">
              Your Shopping Bag
            </h2>
            <p className="text-xs text-[#5C574F] mt-0.5 tabular-nums">
              {cartCount} {cartCount === 1 ? 'item' : 'items'} selected
            </p>
          </div>
          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Close shopping bag"
            className="p-2 text-[#5C574F] hover:text-[#141413] hover:bg-[#F2EDE4] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {items.length > 0 && (
          <div className="px-6 py-2.5 bg-[#F2EDE4] border-b border-[#E5DFD3] text-xs text-[#5C574F]">
            {remainingForFreeShipping === 0 ? (
              <span className="text-[#141413] font-medium">
                Complimentary insured white-glove delivery unlocked.
              </span>
            ) : (
              <span>
                Add{' '}
                <strong className="text-[#141413] tabular-nums">
                  {formatINR(remainingForFreeShipping)}
                </strong>{' '}
                more for complimentary insured shipping.
              </span>
            )}
          </div>
        )}

        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-14 h-14 border border-[#E5DFD3] bg-[#F2EDE4] flex items-center justify-center mb-4">
                <ShoppingBag className="w-6 h-6 text-[#937542]" />
              </div>
              <p className="font-display text-2xl font-medium text-[#141413]">
                Your bag is empty
              </p>
              <p className="text-sm text-[#5C574F] mt-2 max-w-xs">
                Explore our curated fashion, electronics, accessories, and
                lifestyle collections.
              </p>
              <button
                type="button"
                onClick={() => {
                  closeDrawer();
                  navigate('/explore');
                }}
                className="mt-6 px-6 py-3 text-sm font-medium bg-[#141413] text-[#FAF8F5] hover:bg-[#2B2927] transition-colors cursor-pointer"
              >
                Explore Products
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={`${item.product.id}-${item.selectedVariant}`}
                className="flex gap-4 pb-5 border-b border-[#E5DFD3]"
              >
                <Link
                  to={`/product/${item.product.id}`}
                  onClick={closeDrawer}
                  className="w-20 h-20 shrink-0 bg-[#EFE9DE] overflow-hidden block"
                >
                  <ProductVisual product={item.product} />
                </Link>
                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        to={`/product/${item.product.id}`}
                        onClick={closeDrawer}
                        className="text-sm font-semibold text-[#141413] hover:text-[#937542] transition-colors line-clamp-1"
                      >
                        {item.product.name}
                      </Link>
                      <button
                        type="button"
                        onClick={() =>
                          removeFromCart(item.product.id, item.selectedVariant)
                        }
                        aria-label={`Remove ${item.product.name}`}
                        className="text-[#5C574F] hover:text-red-700 p-1 shrink-0 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-xs text-[#5C574F] mt-0.5 truncate">
                      {item.selectedVariant}
                    </p>
                  </div>

                  <div className="flex items-center justify-between mt-3">
                    <div className="inline-flex items-center border border-[#E5DFD3] bg-white">
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(
                            item.product.id,
                            item.selectedVariant,
                            item.quantity - 1
                          )
                        }
                        aria-label="Decrease quantity"
                        className="p-1.5 text-[#141413] hover:bg-[#F2EDE4] transition-colors cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="px-3 text-xs font-medium tabular-nums text-[#141413]">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(
                            item.product.id,
                            item.selectedVariant,
                            item.quantity + 1
                          )
                        }
                        aria-label="Increase quantity"
                        className="p-1.5 text-[#141413] hover:bg-[#F2EDE4] transition-colors cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <span className="text-sm font-semibold tabular-nums text-[#141413]">
                      {formatINR(item.product.price * item.quantity)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="p-6 border-t border-[#E5DFD3] bg-white space-y-4">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-[#5C574F]">
                <span>Subtotal</span>
                <span className="tabular-nums text-[#141413]">
                  {formatINR(subtotal)}
                </span>
              </div>
              <div className="flex justify-between text-[#5C574F]">
                <span>Insured Delivery</span>
                <span className="tabular-nums text-[#141413]">
                  {shippingFee === 0 ? 'Complimentary' : formatINR(shippingFee)}
                </span>
              </div>
              <div className="flex justify-between text-base font-semibold text-[#141413] pt-2 border-t border-[#E5DFD3]">
                <span>Total</span>
                <span className="tabular-nums">{formatINR(total)}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <Link
                to="/cart"
                onClick={closeDrawer}
                className="py-3 px-4 text-center text-sm font-medium border border-[#141413] text-[#141413] hover:bg-[#F2EDE4] transition-colors whitespace-nowrap"
              >
                View Cart
              </Link>
              <button
                type="button"
                onClick={() => {
                  closeDrawer();
                  navigate('/checkout');
                }}
                className="py-3 px-4 text-center text-sm font-medium bg-[#141413] text-[#FAF8F5] hover:bg-[#2B2927] transition-colors whitespace-nowrap cursor-pointer"
              >
                Checkout
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
