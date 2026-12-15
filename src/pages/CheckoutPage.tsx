import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  Banknote,
  CreditCard,
  Info,
  Loader2,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { PaymentMethod } from '../types';
import {
  formatINR,
  isValidDemoCardNumber,
  isValidEmail,
  isValidExpiry,
  isValidIndianPhone,
  isValidPostalCode,
  isValidUpiId,
} from '../utils/format';
import { ProductVisual } from '../components/ProductVisual';

export function CheckoutPage() {
  const { user } = useAuth();
  const { items, subtotal, shippingFee, total, placeOrder } = useCart();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [stateName, setStateName] = useState('');
  const [postalCode, setPostalCode] = useState('');

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('cod');
  const [upiId, setUpiId] = useState('');
  const [demoCardNumber, setDemoCardNumber] = useState('');
  const [demoCardName, setDemoCardName] = useState('');
  const [demoExpiry, setDemoExpiry] = useState('');
  const [demoCvv, setDemoCvv] = useState('');

  const [error, setError] = useState('');
  const [processing, setProcessing] = useState(false);

  if (items.length === 0) {
    return (
      <div className="bg-[#FAF8F5] min-h-[70vh] flex items-center justify-center px-4 py-16">
        <div className="bg-white border border-[#E5DFD3] p-10 text-center max-w-md w-full">
          <h1 className="font-display text-3xl font-semibold text-[#141413]">
            No Items to Checkout
          </h1>
          <p className="mt-3 text-sm text-[#5C574F]">
            Your shopping bag is currently empty. Add pieces before proceeding
            to checkout.
          </p>
          <Link
            to="/explore"
            className="mt-6 inline-block px-6 py-3 text-sm font-medium bg-[#141413] text-[#FAF8F5]"
          >
            Explore Products
          </Link>
        </div>
      </div>
    );
  }

  const fillDemoTestCard = () => {
    setDemoCardNumber('4111 1111 1111 4242');
    setDemoCardName(fullName || user?.name || 'Demo Cardholder');
    setDemoExpiry('12/28');
    setDemoCvv('123');
    setError('');
  };

  const handleCheckoutSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (fullName.trim().length < 2) {
      setError('Please enter the recipient full name.');
      return;
    }
    if (!isValidEmail(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!isValidIndianPhone(phone)) {
      setError('Please enter a valid 10-digit Indian mobile number.');
      return;
    }
    if (address.trim().length < 8) {
      setError('Please enter a complete street delivery address.');
      return;
    }
    if (city.trim().length < 2 || stateName.trim().length < 2) {
      setError('Please enter both city and state.');
      return;
    }
    if (!isValidPostalCode(postalCode)) {
      setError('Please enter a valid 6-digit PIN code.');
      return;
    }

    let paymentSummary = 'Cash on Delivery (Demo)';
    if (paymentMethod === 'upi') {
      if (!isValidUpiId(upiId)) {
        setError(
          'Please enter a valid demo UPI ID (for example: name@okaxis).'
        );
        return;
      }
      paymentSummary = `UPI Payment (Demo · ${upiId.trim()})`;
    } else if (paymentMethod === 'card') {
      if (!isValidDemoCardNumber(demoCardNumber)) {
        setError('Please enter a 16-digit simulated demo card number.');
        return;
      }
      if (demoCardName.trim().length < 2) {
        setError('Please enter the cardholder name for the demo card.');
        return;
      }
      if (!isValidExpiry(demoExpiry)) {
        setError('Please enter a valid expiry date in MM/YY format.');
        return;
      }
      if (!/^\d{3,4}$/.test(demoCvv.trim())) {
        setError('Please enter a 3 or 4 digit demo CVV.');
        return;
      }
      const digits = demoCardNumber.replace(/\s+/g, '');
      paymentSummary = `Card Payment (Demo · •••• ${digits.slice(-4)})`;
    }

    setProcessing(true);
    await new Promise((resolve) => setTimeout(resolve, 950));

    const createdOrder = placeOrder({
      userId: user?.uid || 'guest',
      shipping: {
        fullName: fullName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        address: address.trim(),
        city: city.trim(),
        state: stateName.trim(),
        postalCode: postalCode.trim(),
      },
      paymentMethod,
      paymentSummary,
    });

    setProcessing(false);
    showToast(`Order ${createdOrder.id} confirmed.`);
    navigate(`/order-success/${createdOrder.id}`, { replace: true });
  };

  return (
    <div className="bg-[#FAF8F5] min-h-[80vh]">
      <section className="border-b border-[#E5DFD3] bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <p className="text-xs uppercase tracking-[0.16em] text-[#937542] font-medium">
            Protected Checkout
          </p>
          <h1 className="mt-2 font-display text-4xl font-semibold text-[#141413]">
            Delivery &amp; Demo Payment
          </h1>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Explicit Demo Payment Disclosure */}
        <div className="mb-8 p-4 bg-[#F2EDE4] border border-[#B5945B] flex items-start gap-3 text-sm text-[#141413]">
          <Info className="w-5 h-5 text-[#937542] shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold">
              Simulated Demo Payment Environment
            </p>
            <p className="text-xs sm:text-sm text-[#5C574F] mt-0.5">
              All payment methods on this page are clearly labelled DEMO
              interfaces for practical demonstration. No real money is charged
              and no real card credentials are stored.
            </p>
          </div>
        </div>

        <form
          onSubmit={handleCheckoutSubmit}
          noValidate
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
        >
          {/* Left: Shipping + Payment Options */}
          <div className="lg:col-span-7 space-y-8">
            {error && (
              <div
                role="alert"
                className="p-4 bg-red-50 border border-red-200 flex items-start gap-2.5 text-sm text-red-800"
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            {/* Shipping Details */}
            <div className="bg-white border border-[#E5DFD3] p-6 sm:p-8 space-y-5">
              <h2 className="font-display text-2xl font-semibold text-[#141413]">
                1. Delivery Information
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="checkout-name"
                    className="block text-xs font-medium uppercase tracking-[0.08em] text-[#5C574F] mb-1.5"
                  >
                    Customer Name
                  </label>
                  <input
                    id="checkout-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Ananya Sharma"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#E5DFD3] text-[#141413] focus:outline-none focus:border-[#141413]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="checkout-email"
                    className="block text-xs font-medium uppercase tracking-[0.08em] text-[#5C574F] mb-1.5"
                  >
                    Email Address
                  </label>
                  <input
                    id="checkout-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#E5DFD3] text-[#141413] focus:outline-none focus:border-[#141413]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="checkout-phone"
                    className="block text-xs font-medium uppercase tracking-[0.08em] text-[#5C574F] mb-1.5"
                  >
                    Phone Number (10 Digits)
                  </label>
                  <input
                    id="checkout-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="9876543210"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#E5DFD3] text-[#141413] tabular-nums focus:outline-none focus:border-[#141413]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="checkout-pin"
                    className="block text-xs font-medium uppercase tracking-[0.08em] text-[#5C574F] mb-1.5"
                  >
                    PIN Code
                  </label>
                  <input
                    id="checkout-pin"
                    type="text"
                    maxLength={6}
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    placeholder="400001"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#E5DFD3] text-[#141413] tabular-nums focus:outline-none focus:border-[#141413]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="checkout-address"
                  className="block text-xs font-medium uppercase tracking-[0.08em] text-[#5C574F] mb-1.5"
                >
                  Delivery Address
                </label>
                <textarea
                  id="checkout-address"
                  rows={2}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Apartment, Street, Landmark"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#E5DFD3] text-[#141413] focus:outline-none focus:border-[#141413]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="checkout-city"
                    className="block text-xs font-medium uppercase tracking-[0.08em] text-[#5C574F] mb-1.5"
                  >
                    City
                  </label>
                  <input
                    id="checkout-city"
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Mumbai"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#E5DFD3] text-[#141413] focus:outline-none focus:border-[#141413]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="checkout-state"
                    className="block text-xs font-medium uppercase tracking-[0.08em] text-[#5C574F] mb-1.5"
                  >
                    State
                  </label>
                  <input
                    id="checkout-state"
                    type="text"
                    value={stateName}
                    onChange={(e) => setStateName(e.target.value)}
                    placeholder="Maharashtra"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#E5DFD3] text-[#141413] focus:outline-none focus:border-[#141413]"
                  />
                </div>
              </div>
            </div>

            {/* Demo Payment Method Selector */}
            <div className="bg-white border border-[#E5DFD3] p-6 sm:p-8 space-y-5">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-2xl font-semibold text-[#141413]">
                  2. Payment Option (Demo)
                </h2>
                <span className="text-xs uppercase tracking-[0.12em] text-[#937542] font-semibold">
                  Simulated Only
                </span>
              </div>

              <div className="space-y-3">
                {/* Option 1: Cash on Delivery */}
                <label
                  className={`block border p-4 cursor-pointer transition-colors ${
                    paymentMethod === 'cod'
                      ? 'border-[#141413] bg-[#FAF8F5]'
                      : 'border-[#E5DFD3] hover:border-[#B5945B]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="paymentMethod"
                        checked={paymentMethod === 'cod'}
                        onChange={() => setPaymentMethod('cod')}
                        className="accent-[#141413]"
                      />
                      <Banknote className="w-4 h-4 text-[#937542]" />
                      <div>
                        <p className="text-sm font-semibold text-[#141413]">
                          Cash on Delivery (Demo)
                        </p>
                        <p className="text-xs text-[#5C574F]">
                          Pay upon white-glove courier arrival
                        </p>
                      </div>
                    </div>
                  </div>
                </label>

                {/* Option 2: UPI Payment Demo */}
                <div
                  className={`border p-4 transition-colors ${
                    paymentMethod === 'upi'
                      ? 'border-[#141413] bg-[#FAF8F5]'
                      : 'border-[#E5DFD3] hover:border-[#B5945B]'
                  }`}
                >
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="radio"
                      name="paymentMethod"
                      checked={paymentMethod === 'upi'}
                      onChange={() => setPaymentMethod('upi')}
                      className="accent-[#141413]"
                    />
                    <Smartphone className="w-4 h-4 text-[#937542]" />
                    <div>
                      <p className="text-sm font-semibold text-[#141413]">
                        UPI Payment · Demo Interface
                      </p>
                      <p className="text-xs text-[#5C574F]">
                        Simulated UPI VPA verification (no real debit)
                      </p>
                    </div>
                  </label>

                  {paymentMethod === 'upi' && (
                    <div className="mt-4 pt-4 border-t border-[#E5DFD3] space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <label
                          htmlFor="demo-upi-id"
                          className="text-xs font-medium uppercase tracking-[0.08em] text-[#5C574F]"
                        >
                          Demo UPI ID
                        </label>
                        <button
                          type="button"
                          onClick={() => setUpiId('demo@luxoraupi')}
                          className="text-xs font-medium text-[#937542] underline underline-offset-4 cursor-pointer"
                        >
                          Use demo@luxoraupi
                        </button>
                      </div>
                      <input
                        id="demo-upi-id"
                        type="text"
                        value={upiId}
                        onChange={(e) => setUpiId(e.target.value)}
                        placeholder="yourname@okaxis"
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E5DFD3] text-[#141413] focus:outline-none focus:border-[#141413]"
                      />
                    </div>
                  )}
                </div>

                {/* Option 3: Card Payment Demo */}
                <div
                  className={`border p-4 transition-colors ${
                    paymentMethod === 'card'
                      ? 'border-[#141413] bg-[#FAF8F5]'
                      : 'border-[#E5DFD3] hover:border-[#B5945B]'
                  }`}
                >
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="radio"
                      name="paymentMethod"
                      checked={paymentMethod === 'card'}
                      onChange={() => setPaymentMethod('card')}
                      className="accent-[#141413]"
                    />
                    <CreditCard className="w-4 h-4 text-[#937542]" />
                    <div>
                      <p className="text-sm font-semibold text-[#141413]">
                        Card Payment · Demo Interface
                      </p>
                      <p className="text-xs text-[#5C574F]">
                        Simulated test card validation only — never enter real
                        card data
                      </p>
                    </div>
                  </label>

                  {paymentMethod === 'card' && (
                    <div className="mt-4 pt-4 border-t border-[#E5DFD3] space-y-3">
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="text-[#5C574F]">
                          Test Card Input (Simulated)
                        </span>
                        <button
                          type="button"
                          onClick={fillDemoTestCard}
                          className="font-medium text-[#937542] underline underline-offset-4 cursor-pointer"
                        >
                          Fill Demo Test Card
                        </button>
                      </div>

                      <input
                        type="text"
                        inputMode="numeric"
                        maxLength={19}
                        value={demoCardNumber}
                        onChange={(e) => setDemoCardNumber(e.target.value)}
                        placeholder="4111 1111 1111 4242 (Demo Test Only)"
                        aria-label="Demo test card number"
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E5DFD3] text-[#141413] tabular-nums focus:outline-none focus:border-[#141413]"
                      />
                      <input
                        type="text"
                        value={demoCardName}
                        onChange={(e) => setDemoCardName(e.target.value)}
                        placeholder="Cardholder Name (Demo)"
                        aria-label="Demo cardholder name"
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E5DFD3] text-[#141413] focus:outline-none focus:border-[#141413]"
                      />
                      <div className="grid grid-cols-2 gap-3">
                        <input
                          type="text"
                          maxLength={5}
                          value={demoExpiry}
                          onChange={(e) => setDemoExpiry(e.target.value)}
                          placeholder="MM/YY"
                          aria-label="Demo expiry"
                          className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E5DFD3] text-[#141413] tabular-nums focus:outline-none focus:border-[#141413]"
                        />
                        <input
                          type="password"
                          maxLength={4}
                          value={demoCvv}
                          onChange={(e) => setDemoCvv(e.target.value)}
                          placeholder="Demo CVV (123)"
                          aria-label="Demo CVV"
                          className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E5DFD3] text-[#141413] tabular-nums focus:outline-none focus:border-[#141413]"
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Right: Order Summary */}
          <aside className="lg:col-span-5 bg-white border border-[#E5DFD3] p-6 sm:p-8 space-y-6 lg:sticky lg:top-24">
            <h2 className="font-display text-2xl font-semibold text-[#141413]">
              Order Summary
            </h2>

            <div className="divide-y divide-[#E5DFD3] max-h-80 overflow-y-auto pr-1">
              {items.map((item) => (
                <div
                  key={`${item.product.id}-${item.selectedVariant}`}
                  className="py-3.5 flex items-center gap-3.5"
                >
                  <div className="w-16 h-16 bg-[#EFE9DE] shrink-0 overflow-hidden">
                    <ProductVisual product={item.product} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-[#141413] truncate">
                      {item.product.name}
                    </p>
                    <p className="text-xs text-[#5C574F] mt-0.5 tabular-nums">
                      {item.selectedVariant} · Qty {item.quantity}
                    </p>
                  </div>
                  <p className="text-sm font-semibold text-[#141413] tabular-nums shrink-0">
                    {formatINR(item.product.price * item.quantity)}
                  </p>
                </div>
              ))}
            </div>

            <div className="space-y-2.5 text-sm border-t border-[#E5DFD3] pt-4">
              <div className="flex justify-between text-[#5C574F]">
                <span>Subtotal</span>
                <span className="tabular-nums text-[#141413]">
                  {formatINR(subtotal)}
                </span>
              </div>
              <div className="flex justify-between text-[#5C574F]">
                <span>Insured Shipping</span>
                <span className="tabular-nums text-[#141413]">
                  {shippingFee === 0 ? 'Complimentary' : formatINR(shippingFee)}
                </span>
              </div>
              <div className="flex justify-between text-lg font-semibold text-[#141413] pt-3 border-t border-[#E5DFD3]">
                <span>Final Total</span>
                <span className="tabular-nums">{formatINR(total)}</span>
              </div>
            </div>

            <button
              type="submit"
              disabled={processing}
              className="w-full inline-flex items-center justify-center gap-2 py-4 px-6 text-sm font-medium bg-[#141413] text-[#FAF8F5] hover:bg-[#2B2927] disabled:opacity-60 transition-colors cursor-pointer"
            >
              {processing ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-[#C5A46D]" />
                  <span>Confirming Demo Order...</span>
                </>
              ) : (
                <>
                  <ShieldCheck className="w-4 h-4 text-[#C5A46D]" />
                  <span>Place Demo Order · {formatINR(total)}</span>
                </>
              )}
            </button>
          </aside>
        </form>
      </div>
    </div>
  );
}
