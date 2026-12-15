import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
} from 'lucide-react';
import {
  FREE_SHIPPING_THRESHOLD,
  useCart,
} from '../context/CartContext';
import { formatINR } from '../utils/format';
import { ProductVisual } from '../components/ProductVisual';

export function CartPage() {
  const {
    items,
    cartCount,
    subtotal,
    shippingFee,
    total,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useCart();
  const navigate = useNavigate();

  const remainingForFreeShipping = Math.max(
    0,
    FREE_SHIPPING_THRESHOLD - subtotal
  );

  return (
    <div className="bg-[#FAF8F5] min-h-[75vh]">
      <section className="border-b border-[#E5DFD3] bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <p className="text-xs uppercase tracking-[0.16em] text-[#937542] font-medium">
            Order Selection
          </p>
          <div className="mt-2 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#141413]">
              Shopping Bag
            </h1>
            <p className="text-sm text-[#5C574F] tabular-nums">
              {cartCount} {cartCount === 1 ? 'item' : 'items'} saved in your
              bag
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        {items.length === 0 ? (
          <div className="bg-white border border-[#E5DFD3] p-12 sm:p-16 text-center max-w-2xl mx-auto">
            <div className="w-16 h-16 border border-[#E5DFD3] bg-[#FAF8F5] flex items-center justify-center mx-auto mb-5">
              <ShoppingBag className="w-7 h-7 text-[#937542]" />
            </div>
            <h2 className="font-display text-3xl font-semibold text-[#141413]">
              Your Shopping Bag is Empty
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#5C574F] max-w-md mx-auto">
              You have not added any pieces yet. Explore our Fashion,
              Electronics, Accessories, and Lifestyle collections.
            </p>
            <Link
              to="/explore"
              className="mt-7 inline-flex items-center gap-2 px-7 py-3.5 text-sm font-medium bg-[#141413] text-[#FAF8F5] hover:bg-[#2B2927] transition-colors"
            >
              <span>Explore Collection</span>
              <ArrowRight className="w-4 h-4 text-[#C5A46D]" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Cart Items List */}
            <div className="lg:col-span-8 space-y-4">
              <div className="bg-[#F2EDE4] border border-[#E5DFD3] px-5 py-3 text-xs sm:text-sm text-[#141413]">
                {remainingForFreeShipping === 0 ? (
                  <span>
                    Complimentary insured delivery is applied to your order.
                  </span>
                ) : (
                  <span>
                    Add{' '}
                    <strong className="tabular-nums">
                      {formatINR(remainingForFreeShipping)}
                    </strong>{' '}
                    more to unlock complimentary insured shipping.
                  </span>
                )}
              </div>

              <div className="bg-white border border-[#E5DFD3] divide-y divide-[#E5DFD3]">
                {items.map((item) => (
                  <div
                    key={`${item.product.id}-${item.selectedVariant}`}
                    className="p-5 sm:p-6 flex flex-col sm:flex-row gap-5"
                  >
                    <Link
                      to={`/product/${item.product.id}`}
                      className="w-full sm:w-32 aspect-[4/3] bg-[#EFE9DE] shrink-0 overflow-hidden block"
                    >
                      <ProductVisual product={item.product} />
                    </Link>

                    <div className="flex-1 flex flex-col justify-between">
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                        <div>
                          <p className="text-xs uppercase tracking-[0.1em] text-[#5C574F]">
                            {item.product.category} · {item.selectedVariant}
                          </p>
                          <Link
                            to={`/product/${item.product.id}`}
                            className="mt-1 block text-lg font-semibold text-[#141413] hover:text-[#937542] transition-colors"
                          >
                            {item.product.name}
                          </Link>
                          <p className="mt-1 text-sm text-[#5C574F] tabular-nums">
                            Unit Price: {formatINR(item.product.price)}
                          </p>
                        </div>

                        <p className="text-lg font-semibold text-[#141413] tabular-nums">
                          {formatINR(item.product.price * item.quantity)}
                        </p>
                      </div>

                      <div className="mt-5 flex items-center justify-between">
                        <div className="inline-flex items-center border border-[#E5DFD3] bg-[#FAF8F5]">
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(
                                item.product.id,
                                item.selectedVariant,
                                item.quantity - 1
                              )
                            }
                            aria-label={`Decrease quantity of ${item.product.name}`}
                            className="p-2 text-[#141413] hover:bg-[#EFE9DE] transition-colors cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="px-4 text-sm font-medium tabular-nums text-[#141413]">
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
                            aria-label={`Increase quantity of ${item.product.name}`}
                            className="p-2 text-[#141413] hover:bg-[#EFE9DE] transition-colors cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() =>
                            removeFromCart(
                              item.product.id,
                              item.selectedVariant
                            )
                          }
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5C574F] hover:text-red-700 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Remove</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between pt-2">
                <Link
                  to="/explore"
                  className="text-sm font-medium text-[#141413] underline underline-offset-4 hover:text-[#937542]"
                >
                  Continue Shopping
                </Link>
                <button
                  type="button"
                  onClick={clearCart}
                  className="text-xs font-medium text-[#5C574F] hover:text-red-700 cursor-pointer"
                >
                  Clear Bag
                </button>
              </div>
            </div>

            {/* Order Summary */}
            <aside className="lg:col-span-4 bg-white border border-[#E5DFD3] p-6 sm:p-7 space-y-5 lg:sticky lg:top-24">
              <h2 className="font-display text-2xl font-semibold text-[#141413]">
                Order Summary
              </h2>

              <div className="space-y-3 text-sm border-t border-[#E5DFD3] pt-4">
                <div className="flex justify-between text-[#5C574F]">
                  <span>Subtotal ({cartCount} items)</span>
                  <span className="tabular-nums text-[#141413]">
                    {formatINR(subtotal)}
                  </span>
                </div>
                <div className="flex justify-between text-[#5C574F]">
                  <span>Insured Shipping</span>
                  <span className="tabular-nums text-[#141413]">
                    {shippingFee === 0
                      ? 'Complimentary'
                      : formatINR(shippingFee)}
                  </span>
                </div>
                <div className="flex justify-between text-base font-semibold text-[#141413] pt-3 border-t border-[#E5DFD3]">
                  <span>Estimated Total</span>
                  <span className="tabular-nums">{formatINR(total)}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => navigate('/checkout')}
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 text-sm font-medium bg-[#141413] text-[#FAF8F5] hover:bg-[#2B2927] transition-colors cursor-pointer"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4 text-[#C5A46D]" />
              </button>

              <p className="text-xs text-[#5C574F] leading-relaxed">
                Demo checkout supports Cash on Delivery, UPI (Demo), and Card
                (Demo). Account sign-in is required before placing an order.
              </p>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
