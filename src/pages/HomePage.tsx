import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Check,
  Clock,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import {
  COLLECTION_DETAILS,
  HERO_EDITORIAL_IMAGE,
  PRODUCTS,
  TESTIMONIALS,
} from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { useToast } from '../context/ToastContext';
import { isValidEmail } from '../utils/format';

const WHY_CHOOSE_ITEMS = [
  {
    index: '01.',
    title: 'Curated Craftsmanship',
    description:
      'Every piece is vetted for material provenance, architectural balance, and enduring daily utility.',
    icon: Award,
  },
  {
    index: '02.',
    title: 'Authenticated Provenance',
    description:
      'Direct partnerships with heritage mills, Swiss horology workshops, and independent acoustic labs.',
    icon: ShieldCheck,
  },
  {
    index: '03.',
    title: 'Insured Express Dispatch',
    description:
      'Complimentary insured delivery across India on orders above ₹15,000 with tamper-evident packaging.',
    icon: Truck,
  },
  {
    index: '04.',
    title: 'Private Client Concierge',
    description:
      'Dedicated sizing consultations, product care guidance, and white-glove post-purchase support.',
    icon: Clock,
  },
];

export function HomePage() {
  const { showToast } = useToast();
  const bestSellers = PRODUCTS.filter((p) => p.bestSeller).slice(0, 4);

  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [contactError, setContactError] = useState('');
  const [contactSubmitted, setContactSubmitted] = useState(false);

  const handleContactSubmit = (e: FormEvent) => {
    e.preventDefault();
    setContactError('');

    if (!contactName.trim()) {
      setContactError('Please enter your name.');
      return;
    }
    if (!isValidEmail(contactEmail)) {
      setContactError('Please enter a valid email address.');
      return;
    }
    if (contactMessage.trim().length < 10) {
      setContactError('Please share a brief message (at least 10 characters).');
      return;
    }

    setContactSubmitted(true);
    setContactName('');
    setContactEmail('');
    setContactMessage('');
    showToast('Your concierge inquiry has been received.');
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="border-b border-[#E5DFD3] bg-[#FAF8F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-between py-2 lg:py-6">
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-[#937542] font-medium">
                  Autumn / Winter Archive · Edition 2026
                </p>
                <h1 className="mt-4 font-display text-[clamp(2.5rem,4.5vw,4.1rem)] font-semibold leading-[1.06] tracking-[-0.015em] text-[#141413] text-balance">
                  Discover Your Style. Define Your Lifestyle.
                </h1>
                <p className="mt-5 text-base text-[#5C574F] leading-relaxed max-w-md">
                  LUXORA unites tailored cashmere silhouettes, precision studio
                  acoustics, mechanical horology, and sculptural objects for
                  deliberate modern living.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <Link
                    to="/explore"
                    className="inline-flex items-center gap-2.5 px-7 py-3.5 text-sm font-medium bg-[#141413] text-[#FAF8F5] hover:bg-[#2B2927] transition-colors whitespace-nowrap"
                  >
                    <span>Shop Now</span>
                    <ArrowRight className="w-4 h-4 text-[#C5A46D]" />
                  </Link>
                  <Link
                    to="/about"
                    className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-medium border border-[#D8D0C1] text-[#141413] hover:border-[#141413] transition-colors whitespace-nowrap"
                  >
                    <span>The House</span>
                  </Link>
                </div>
              </div>

              <div className="mt-10 pt-6 border-t border-[#E5DFD3] grid grid-cols-3 gap-4">
                <div>
                  <p className="font-display text-2xl font-semibold text-[#141413] tabular-nums">
                    12
                  </p>
                  <p className="text-xs text-[#5C574F] mt-0.5">
                    Signature Objects
                  </p>
                </div>
                <div>
                  <p className="font-display text-2xl font-semibold text-[#141413] tabular-nums">
                    48h
                  </p>
                  <p className="text-xs text-[#5C574F] mt-0.5">
                    Metro Dispatch
                  </p>
                </div>
                <div>
                  <p className="font-display text-2xl font-semibold text-[#141413] tabular-nums">
                    100%
                  </p>
                  <p className="text-xs text-[#5C574F] mt-0.5">
                    Certified Origin
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="relative h-full min-h-[320px] sm:min-h-[420px] lg:min-h-[540px] bg-[#EFE9DE] border border-[#E5DFD3] overflow-hidden">
                <img
                  src={HERO_EDITORIAL_IMAGE}
                  alt="LUXORA flagship architectural gallery displaying tailored wool coat, wireless headphones, and brass vessel"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 bg-gradient-to-t from-black/75 via-black/30 to-transparent text-[#FAF8F5]">
                  <p className="text-xs uppercase tracking-[0.14em] text-[#E6CE9E]">
                    Flagship Curated Room
                  </p>
                  <p className="mt-1 text-sm sm:text-base font-medium">
                    Tailored Cashmere · Aethel Acoustic Series · Solid Brass
                    Vessels
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Collections */}
      <section className="py-16 sm:py-20 bg-white border-b border-[#E5DFD3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs uppercase tracking-[0.16em] text-[#937542] font-medium">
                Curated Departments
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#141413]">
                Featured Collections
              </h2>
            </div>
            <Link
              to="/explore"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#141413] hover:text-[#937542] transition-colors whitespace-nowrap"
            >
              <span>View All Categories</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {COLLECTION_DETAILS.map((collection) => (
              <Link
                key={collection.category}
                to={`/explore?category=${encodeURIComponent(collection.category)}`}
                className="group flex flex-col bg-[#FAF8F5] border border-[#E5DFD3] overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:border-[#B5945B]"
              >
                <div className="aspect-[4/3] w-full bg-[#EFE9DE] overflow-hidden">
                  <img
                    src={collection.accentImage}
                    alt={`${collection.category} collection`}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-[0.12em] text-[#937542]">
                      {collection.subtitle}
                    </p>
                    <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#141413]">
                      {collection.category}
                    </h3>
                    <p className="mt-2 text-sm text-[#5C574F] leading-relaxed">
                      {collection.description}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.1em] text-[#141413] group-hover:text-[#937542] transition-colors">
                    <span>Explore {collection.category}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Best-Selling Products */}
      <section className="py-16 sm:py-20 bg-[#FAF8F5] border-b border-[#E5DFD3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs uppercase tracking-[0.16em] text-[#937542] font-medium">
                Client Favorites
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#141413]">
                Best-Selling Pieces
              </h2>
            </div>
            <Link
              to="/explore"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#141413] hover:text-[#937542] transition-colors whitespace-nowrap"
            >
              <span>Browse Full Catalog (12)</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {bestSellers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* About LUXORA & Why Choose Us */}
      <section className="py-16 sm:py-20 bg-[#F2EDE4] border-b border-[#E5DFD3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs uppercase tracking-[0.16em] text-[#937542] font-medium">
                About LUXORA
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#141413] leading-tight text-balance">
                Modern Luxury Built on Restraint and Material Integrity
              </h2>
              <p className="mt-4 text-base text-[#5C574F] leading-relaxed">
                Founded in Mumbai with design studios partnering across Milan,
                Sabae, and Bengaluru, LUXORA rejects fleeting seasonal noise in
                favor of quiet permanence—objects engineered to age gracefully
                in your wardrobe, studio, and home.
              </p>
              <Link
                to="/about"
                className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-[#141413] border-b border-[#141413] pb-0.5 hover:text-[#937542] hover:border-[#937542] transition-colors"
              >
                <span>Read Our Philosophy</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {WHY_CHOOSE_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.index}
                    className="bg-[#FAF8F5] border border-[#E5DFD3] p-6"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-xs font-semibold tracking-[0.12em] text-[#937542] tabular-nums">
                        {item.index}
                      </span>
                      <Icon className="w-4 h-4 text-[#141413]" />
                    </div>
                    <h3 className="font-sans text-base font-semibold text-[#141413]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#5C574F] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Customer Testimonials */}
      <section className="py-16 sm:py-20 bg-white border-b border-[#E5DFD3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <p className="text-xs uppercase tracking-[0.16em] text-[#937542] font-medium">
              Client Perspectives
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#141413]">
              Trusted by Discerning Patrons
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t) => (
              <blockquote
                key={t.id}
                className="flex flex-col justify-between bg-[#FAF8F5] border border-[#E5DFD3] p-6 sm:p-7"
              >
                <div>
                  <p className="text-xs uppercase tracking-[0.12em] text-[#937542]">
                    Verified Acquisition · {t.product}
                  </p>
                  <p className="mt-4 text-sm sm:text-base text-[#141413] leading-relaxed">
                    “{t.quote}”
                  </p>
                </div>
                <footer className="mt-6 pt-4 border-t border-[#E5DFD3]">
                  <p className="text-sm font-semibold text-[#141413]">
                    {t.name}
                  </p>
                  <p className="text-xs text-[#5C574F] mt-0.5">
                    {t.role} · {t.city}
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Information & Concierge Inquiry */}
      <section className="py-16 sm:py-20 bg-[#FAF8F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-[#937542] font-medium">
                  Client Concierge
                </p>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#141413]">
                  Visit or Reach Our Ateliers
                </h2>
                <p className="mt-3 text-sm sm:text-base text-[#5C574F] leading-relaxed">
                  Private appointments, corporate gifting inquiries, and
                  dedicated product assistance available Monday through
                  Saturday.
                </p>
              </div>

              <div className="space-y-4 pt-2 border-t border-[#E5DFD3] text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#937542] shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-[#141413]">
                      Mumbai Flagship Gallery
                    </p>
                    <p className="text-[#5C574F]">
                      14 Kala Ghoda Precinct, Fort, Mumbai 400001
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#937542] shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-[#141413]">
                      Concierge Desk
                    </p>
                    <p className="text-[#5C574F] tabular-nums">
                      +91 22 4890 2100 · 10:00 AM – 8:00 PM IST
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#937542] shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-[#141413]">Direct Email</p>
                    <p className="text-[#5C574F]">concierge@luxora.in</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 bg-white border border-[#E5DFD3] p-6 sm:p-8">
              <h3 className="font-display text-2xl font-semibold text-[#141413]">
                Send a Private Inquiry
              </h3>
              <p className="text-sm text-[#5C574F] mt-1">
                Our client advisors respond within one business day.
              </p>

              {contactSubmitted && (
                <div className="mt-5 p-4 bg-[#F2EDE4] border border-[#B5945B] flex items-center gap-3 text-sm text-[#141413]">
                  <Check className="w-4 h-4 text-[#937542] shrink-0" />
                  <span>
                    Thank you. Your inquiry has been logged with the LUXORA
                    concierge desk.
                  </span>
                </div>
              )}

              {contactError && (
                <div
                  role="alert"
                  className="mt-5 p-3.5 bg-red-50 border border-red-200 text-sm text-red-800"
                >
                  {contactError}
                </div>
              )}

              <form onSubmit={handleContactSubmit} className="mt-6 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="home-contact-name"
                      className="block text-xs font-medium uppercase tracking-[0.08em] text-[#5C574F] mb-1.5"
                    >
                      Full Name
                    </label>
                    <input
                      id="home-contact-name"
                      type="text"
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="Aarav Mehta"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#E5DFD3] text-[#141413] focus:outline-none focus:border-[#141413]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="home-contact-email"
                      className="block text-xs font-medium uppercase tracking-[0.08em] text-[#5C574F] mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="home-contact-email"
                      type="email"
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#E5DFD3] text-[#141413] focus:outline-none focus:border-[#141413]"
                    />
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="home-contact-msg"
                    className="block text-xs font-medium uppercase tracking-[0.08em] text-[#5C574F] mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="home-contact-msg"
                    rows={3}
                    value={contactMessage}
                    onChange={(e) => setContactMessage(e.target.value)}
                    placeholder="Ask about sizing, private appointments, or product specifications..."
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#E5DFD3] text-[#141413] focus:outline-none focus:border-[#141413]"
                  />
                </div>
                <button
                  type="submit"
                  className="px-6 py-3 text-sm font-medium bg-[#141413] text-[#FAF8F5] hover:bg-[#2B2927] transition-colors cursor-pointer"
                >
                  Send Inquiry
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
