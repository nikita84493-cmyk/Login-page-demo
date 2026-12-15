import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#141413] text-[#FAF8F5] border-t border-[#2A2825]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-[#2A2825]">
          <div className="space-y-4">
            <Link
              to="/"
              className="font-display text-2xl font-semibold tracking-[0.16em] text-[#FAF8F5] inline-block"
            >
              LUXORA
            </Link>
            <p className="text-sm text-[#B8B2A6] leading-relaxed max-w-xs">
              The Art of Modern Shopping. Curating architectural fashion,
              precision acoustics, fine accessories, and timeless lifestyle
              objects.
            </p>
          </div>

          <div>
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#C5A46D] mb-4">
              Collections
            </h3>
            <ul className="space-y-2.5 text-sm text-[#D6D0C4]">
              <li>
                <Link
                  to="/explore?category=Fashion"
                  className="hover:text-[#C5A46D] transition-colors"
                >
                  Fashion &amp; Tailoring
                </Link>
              </li>
              <li>
                <Link
                  to="/explore?category=Electronics"
                  className="hover:text-[#C5A46D] transition-colors"
                >
                  Studio Electronics
                </Link>
              </li>
              <li>
                <Link
                  to="/explore?category=Accessories"
                  className="hover:text-[#C5A46D] transition-colors"
                >
                  Fine Accessories
                </Link>
              </li>
              <li>
                <Link
                  to="/explore?category=Lifestyle"
                  className="hover:text-[#C5A46D] transition-colors"
                >
                  Architectural Lifestyle
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#C5A46D] mb-4">
              House &amp; Client Care
            </h3>
            <ul className="space-y-2.5 text-sm text-[#D6D0C4]">
              <li>
                <Link to="/about" className="hover:text-[#C5A46D] transition-colors">
                  About LUXORA
                </Link>
              </li>
              <li>
                <Link to="/cart" className="hover:text-[#C5A46D] transition-colors">
                  Shopping Bag
                </Link>
              </li>
              <li>
                <Link to="/account" className="hover:text-[#C5A46D] transition-colors">
                  Account &amp; Orders
                </Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-[#C5A46D] transition-colors">
                  Client Sign In
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#C5A46D] mb-4">
              Flagship Atelier
            </h3>
            <ul className="space-y-3 text-sm text-[#D6D0C4]">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C5A46D] shrink-0 mt-0.5" />
                <span>14 Kala Ghoda Precinct, Fort, Mumbai 400001</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#C5A46D] shrink-0" />
                <a
                  href="tel:+912248902100"
                  className="hover:text-[#C5A46D] transition-colors tabular-nums"
                >
                  +91 22 4890 2100
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#C5A46D] shrink-0" />
                <a
                  href="mailto:concierge@luxora.in"
                  className="hover:text-[#C5A46D] transition-colors"
                >
                  concierge@luxora.in
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A8A29E]">
          <p>
            © {new Date().getFullYear()} LUXORA Retail Atelier. All rights
            reserved.
          </p>
          <div className="flex items-center gap-6">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#FAF8F5] transition-colors"
            >
              Instagram
            </a>
            <a
              href="https://x.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#FAF8F5] transition-colors"
            >
              X / Twitter
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#FAF8F5] transition-colors"
            >
              LinkedIn
            </a>
            <a
              href="https://pinterest.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#FAF8F5] transition-colors"
            >
              Pinterest
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
