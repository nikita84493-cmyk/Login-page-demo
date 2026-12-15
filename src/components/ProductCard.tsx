import { Link } from 'react-router-dom';
import { ArrowUpRight, ShoppingBag } from 'lucide-react';
import { Product } from '../types';
import { formatINR } from '../utils/format';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { ProductVisual } from './ProductVisual';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart, openDrawer } = useCart();
  const { showToast } = useToast();

  const handleAdd = () => {
    addToCart(product, 1, product.variants[0]);
    showToast(`${product.name} added to your bag.`);
    openDrawer();
  };

  return (
    <article className="group flex flex-col bg-white border border-[#E5DFD3] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_34px_rgba(20,20,19,0.06)]">
      <Link
        to={`/product/${product.id}`}
        className="relative aspect-[4/3] w-full overflow-hidden bg-[#EFE9DE] block"
      >
        <ProductVisual product={product} />
      </Link>

      <div className="flex-1 flex flex-col justify-between p-5">
        <div>
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.1em] text-[#5C574F]">
            <span>{product.category}</span>
            <span aria-hidden="true">·</span>
            <span
              className={
                product.availability === 'Limited Run'
                  ? 'text-[#937542] font-medium'
                  : ''
              }
            >
              {product.availability}
            </span>
          </div>

          <div className="mt-2 flex items-baseline justify-between gap-3">
            <Link
              to={`/product/${product.id}`}
              className="text-base font-semibold text-[#141413] hover:text-[#937542] transition-colors leading-snug"
            >
              {product.name}
            </Link>
            <span className="text-[15px] font-semibold text-[#141413] tabular-nums shrink-0">
              {formatINR(product.price)}
            </span>
          </div>

          <p className="mt-2 text-sm text-[#5C574F] leading-relaxed line-clamp-2">
            {product.shortDescription}
          </p>
        </div>

        <div className="mt-5 pt-4 border-t border-[#E5DFD3] flex items-center gap-2.5">
          <button
            type="button"
            onClick={handleAdd}
            className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-medium bg-[#141413] text-[#FAF8F5] hover:bg-[#2B2927] transition-colors whitespace-nowrap cursor-pointer"
          >
            <ShoppingBag className="w-3.5 h-3.5 text-[#C5A46D]" />
            <span>Add to Cart</span>
          </button>
          <Link
            to={`/product/${product.id}`}
            className="inline-flex items-center justify-center gap-1 px-3.5 py-2.5 text-xs sm:text-sm font-medium border border-[#E5DFD3] text-[#141413] hover:border-[#141413] transition-colors whitespace-nowrap"
          >
            <span>Details</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
