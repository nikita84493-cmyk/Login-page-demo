import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Truck,
} from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { formatINR } from '../utils/format';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { ProductVisual } from '../components/ProductVisual';
import { ProductCard } from '../components/ProductCard';

export function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart, openDrawer } = useCart();
  const { showToast } = useToast();

  const product = PRODUCTS.find((p) => p.id === id || p.slug === id);
  const [selectedVariant, setSelectedVariant] = useState(
    product?.variants[0] || ''
  );
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (product) {
      setSelectedVariant(product.variants[0] || 'Standard');
      setQuantity(1);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [product]);

  if (!product) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center">
        <h1 className="font-display text-4xl font-semibold text-[#141413]">
          Product Not Found
        </h1>
        <p className="mt-3 text-sm text-[#5C574F]">
          The piece you requested is not available in our current archive.
        </p>
        <Link
          to="/explore"
          className="mt-6 inline-block px-6 py-3 text-sm font-medium bg-[#141413] text-[#FAF8F5]"
        >
          Return to Explore
        </Link>
      </div>
    );
  }

  const relatedProducts = PRODUCTS.filter(
    (p) => p.id !== product.id && p.category === product.category
  ).slice(0, 3);

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedVariant);
    showToast(`${quantity} × ${product.name} added to your bag.`);
    openDrawer();
  };

  const handleBuyNow = () => {
    addToCart(product, quantity, selectedVariant);
    navigate('/checkout');
  };

  return (
    <div className="bg-[#FAF8F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <Link
          to="/explore"
          className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.12em] text-[#5C574F] hover:text-[#141413] transition-colors mb-8"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Explore</span>
        </Link>

        {/* Contiguous Purchase Module */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Sticky Studio Visual */}
          <div className="lg:col-span-7 lg:sticky lg:top-24">
            <div className="aspect-[4/3] w-full bg-[#EFE9DE] border border-[#E5DFD3] overflow-hidden">
              <ProductVisual product={product} />
            </div>
          </div>

          {/* Purchase & Specifications Panel */}
          <div className="lg:col-span-5 bg-white border border-[#E5DFD3] p-6 sm:p-8 space-y-6">
            <div>
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.12em] text-[#5C574F]">
                <span>{product.category}</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#937542] font-medium">
                  {product.availability}
                </span>
              </div>
              <h1 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#141413] leading-tight">
                {product.name}
              </h1>
              <p className="mt-3 text-2xl font-semibold text-[#141413] tabular-nums">
                {formatINR(product.price)}
              </p>
              <p className="mt-1 text-xs text-[#5C574F]">
                Inclusive of all taxes · Complimentary insured shipping above
                ₹15,000
              </p>
            </div>

            <p className="text-sm sm:text-base text-[#5C574F] leading-relaxed border-t border-[#E5DFD3] pt-5">
              {product.description}
            </p>

            {/* Variant Selection */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#141413] mb-2.5">
                Select Edition / Size
              </p>
              <div className="flex flex-wrap gap-2">
                {product.variants.map((variant) => {
                  const active = selectedVariant === variant;
                  return (
                    <button
                      key={variant}
                      type="button"
                      onClick={() => setSelectedVariant(variant)}
                      className={`px-3.5 py-2 text-xs font-medium border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#141413] text-[#FAF8F5] border-[#141413]'
                          : 'bg-[#FAF8F5] text-[#141413] border-[#E5DFD3] hover:border-[#141413]'
                      }`}
                    >
                      {variant}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity & Primary Actions */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-3">
                <div className="inline-flex items-center border border-[#E5DFD3] bg-[#FAF8F5]">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="p-3 text-[#141413] hover:bg-[#EFE9DE] transition-colors cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="px-4 text-sm font-semibold tabular-nums text-[#141413]">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                    aria-label="Increase quantity"
                    className="p-3 text-[#141413] hover:bg-[#EFE9DE] transition-colors cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleAddToCart}
                  className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 px-6 text-sm font-medium bg-[#141413] text-[#FAF8F5] hover:bg-[#2B2927] transition-colors cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4 text-[#C5A46D]" />
                  <span>Add to Cart</span>
                </button>
              </div>

              <button
                type="button"
                onClick={handleBuyNow}
                className="w-full py-3.5 px-6 text-sm font-medium border border-[#141413] text-[#141413] hover:bg-[#F2EDE4] transition-colors cursor-pointer"
              >
                Buy Now · Express Checkout
              </button>
            </div>

            {/* Craftsmanship & Provenance */}
            <dl className="border-t border-[#E5DFD3] pt-5 space-y-3 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-[#5C574F]">Material</dt>
                <dd className="text-[#141413] font-medium text-right">
                  {product.material}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#5C574F]">Origin</dt>
                <dd className="text-[#141413] font-medium text-right">
                  {product.origin}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#5C574F]">Assurance</dt>
                <dd className="text-[#141413] font-medium text-right">
                  {product.warranty}
                </dd>
              </div>
            </dl>

            <div className="border-t border-[#E5DFD3] pt-5 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#5C574F]">
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-[#937542] shrink-0" />
                <span>48h Metro Insured Dispatch</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#937542] shrink-0" />
                <span>Authenticated Atelier Piece</span>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-16 sm:mt-20 pt-12 border-t border-[#E5DFD3]">
            <h2 className="font-display text-3xl font-semibold text-[#141413] mb-8">
              More in {product.category}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedProducts.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
