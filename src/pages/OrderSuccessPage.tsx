import { Link, useParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2, PackageCheck } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatINR } from '../utils/format';
import { ProductVisual } from '../components/ProductVisual';

export function OrderSuccessPage() {
  const { orderId } = useParams<{ orderId: string }>();
  const { getOrderById } = useCart();

  const order = orderId ? getOrderById(orderId) : undefined;

  if (!order) {
    return (
      <div className="bg-[#FAF8F5] min-h-[70vh] flex items-center justify-center px-4 py-16">
        <div className="bg-white border border-[#E5DFD3] p-10 text-center max-w-md w-full">
          <h1 className="font-display text-3xl font-semibold text-[#141413]">
            Order Record Not Found
          </h1>
          <p className="mt-3 text-sm text-[#5C574F]">
            We could not find an order matching ID {orderId}.
          </p>
          <Link
            to="/explore"
            className="mt-6 inline-block px-6 py-3 text-sm font-medium bg-[#141413] text-[#FAF8F5]"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#FAF8F5] min-h-[80vh] py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto bg-white border border-[#E5DFD3] p-6 sm:p-10">
        <div className="text-center pb-8 border-b border-[#E5DFD3]">
          <div className="w-14 h-14 bg-[#F2EDE4] border border-[#B5945B] flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 className="w-7 h-7 text-[#937542]" />
          </div>
          <p className="text-xs uppercase tracking-[0.16em] text-[#937542] font-semibold">
            Demo Order Confirmed
          </p>
          <h1 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#141413]">
            Thank You, {order.shipping.fullName}
          </h1>
          <p className="mt-2 text-sm text-[#5C574F]">
            Your demonstration order has been recorded and a summary is shown
            below.
          </p>

          <div className="mt-5 inline-flex items-center gap-2 px-4 py-2 bg-[#FAF8F5] border border-[#E5DFD3] text-sm">
            <PackageCheck className="w-4 h-4 text-[#937542]" />
            <span className="text-[#5C574F]">Order ID:</span>
            <strong className="text-[#141413] tabular-nums">{order.id}</strong>
          </div>
        </div>

        {/* Shipping & Payment Metadata */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 py-6 border-b border-[#E5DFD3] text-sm">
          <div>
            <p className="text-xs uppercase tracking-[0.12em] text-[#5C574F] mb-1.5">
              Delivery Destination
            </p>
            <p className="font-semibold text-[#141413]">
              {order.shipping.fullName}
            </p>
            <p className="text-[#5C574F] mt-0.5">{order.shipping.address}</p>
            <p className="text-[#5C574F]">
              {order.shipping.city}, {order.shipping.state} –{' '}
              <span className="tabular-nums">{order.shipping.postalCode}</span>
            </p>
            <p className="text-[#5C574F] mt-1 tabular-nums">
              +91 {order.shipping.phone} · {order.shipping.email}
            </p>
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.12em] text-[#5C574F] mb-1.5">
              Order &amp; Payment Details
            </p>
            <p className="font-semibold text-[#141413]">
              {order.paymentSummary}
            </p>
            <p className="text-[#5C574F] mt-1">Status: {order.status}</p>
            <p className="text-[#5C574F] mt-0.5 tabular-nums">
              Placed on{' '}
              {new Date(order.createdAt).toLocaleString('en-IN', {
                dateStyle: 'medium',
                timeStyle: 'short',
              })}
            </p>
          </div>
        </div>

        {/* Purchased Products */}
        <div className="py-6 border-b border-[#E5DFD3]">
          <h2 className="font-display text-2xl font-semibold text-[#141413] mb-4">
            Purchased Pieces
          </h2>
          <div className="divide-y divide-[#E5DFD3]">
            {order.items.map((item) => (
              <div
                key={`${item.product.id}-${item.selectedVariant}`}
                className="py-3.5 flex items-center gap-4"
              >
                <div className="w-16 h-16 bg-[#EFE9DE] shrink-0 overflow-hidden">
                  <ProductVisual product={item.product} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-[#141413] truncate">
                    {item.product.name}
                  </p>
                  <p className="text-xs text-[#5C574F] mt-0.5 tabular-nums">
                    {item.selectedVariant} · Qty {item.quantity} ×{' '}
                    {formatINR(item.product.price)}
                  </p>
                </div>
                <p className="text-sm font-semibold text-[#141413] tabular-nums">
                  {formatINR(item.product.price * item.quantity)}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Totals */}
        <div className="py-6 space-y-2 text-sm">
          <div className="flex justify-between text-[#5C574F]">
            <span>Subtotal</span>
            <span className="tabular-nums text-[#141413]">
              {formatINR(order.subtotal)}
            </span>
          </div>
          <div className="flex justify-between text-[#5C574F]">
            <span>Insured Delivery</span>
            <span className="tabular-nums text-[#141413]">
              {order.shippingFee === 0
                ? 'Complimentary'
                : formatINR(order.shippingFee)}
            </span>
          </div>
          <div className="flex justify-between text-lg font-semibold text-[#141413] pt-3 border-t border-[#E5DFD3]">
            <span>Total Amount</span>
            <span className="tabular-nums">{formatINR(order.total)}</span>
          </div>
        </div>

        <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <Link
            to="/account"
            className="w-full sm:w-auto text-center px-6 py-3 text-sm font-medium border border-[#E5DFD3] text-[#141413] hover:border-[#141413] transition-colors"
          >
            View Order History
          </Link>
          <Link
            to="/explore"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-medium bg-[#141413] text-[#FAF8F5] hover:bg-[#2B2927] transition-colors"
          >
            <span>Continue Shopping</span>
            <ArrowRight className="w-4 h-4 text-[#C5A46D]" />
          </Link>
        </div>
      </div>
    </div>
  );
}
