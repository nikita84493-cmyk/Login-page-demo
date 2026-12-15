import { Link } from 'react-router-dom';
import { ArrowRight, Award, Globe2, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { HERO_EDITORIAL_IMAGE, TESTIMONIALS } from '../data/products';

export function AboutPage() {
  return (
    <div className="bg-[#FAF8F5]">
      <section className="border-b border-[#E5DFD3] bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
          <p className="text-xs uppercase tracking-[0.16em] text-[#937542] font-medium">
            The House of LUXORA
          </p>
          <h1 className="mt-3 font-display text-4xl sm:text-5xl font-semibold text-[#141413] max-w-3xl text-balance leading-tight">
            Architectural Minimalism Meets Artisanal Permanence
          </h1>
          <p className="mt-5 text-base text-[#5C574F] max-w-2xl leading-relaxed">
            LUXORA was created with a singular discipline: to curate garments,
            acoustics, horology, and architectural home objects defined by honest
            materials, quiet proportion, and enduring craftsmanship.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-6 border border-[#E5DFD3] bg-[#EFE9DE] overflow-hidden min-h-[300px]">
            <img
              src={HERO_EDITORIAL_IMAGE}
              alt="LUXORA flagship architectural salon"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-6 flex flex-col justify-between bg-white border border-[#E5DFD3] p-8">
            <div className="space-y-5">
              <h2 className="font-display text-3xl font-semibold text-[#141413]">
                Why Discerning Patrons Choose LUXORA
              </h2>
              <p className="text-sm sm:text-base text-[#5C574F] leading-relaxed">
                Rather than overwhelming shoppers with thousands of disposable
                listings, our curatorial board selects twelve foundational
                editions each season. Each item undergoes material verification,
                acoustic or structural testing, and bespoke archival packaging.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-[#E5DFD3]">
                <div>
                  <Award className="w-5 h-5 text-[#937542] mb-2" />
                  <p className="text-sm font-semibold text-[#141413]">
                    Pure Materials
                  </p>
                  <p className="text-xs text-[#5C574F] mt-1">
                    Inner Mongolian cashmere, titanium, and full-grain Italian
                    leather.
                  </p>
                </div>
                <div>
                  <ShieldCheck className="w-5 h-5 text-[#937542] mb-2" />
                  <p className="text-sm font-semibold text-[#141413]">
                    Verified Origin
                  </p>
                  <p className="text-xs text-[#5C574F] mt-1">
                    Serialized authenticity and manufacturer care coverage.
                  </p>
                </div>
                <div>
                  <Globe2 className="w-5 h-5 text-[#937542] mb-2" />
                  <p className="text-sm font-semibold text-[#141413]">
                    Pan-India Care
                  </p>
                  <p className="text-xs text-[#5C574F] mt-1">
                    Insured 48-hour metro delivery and white-glove support.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <Link
                to="/explore"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium bg-[#141413] text-[#FAF8F5] hover:bg-[#2B2927] transition-colors"
              >
                <span>Explore the Collection</span>
                <ArrowRight className="w-4 h-4 text-[#C5A46D]" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-[#E5DFD3] bg-white py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-semibold text-[#141413] mb-8">
            Patron Testimonials
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t) => (
              <blockquote
                key={t.id}
                className="bg-[#FAF8F5] border border-[#E5DFD3] p-6 flex flex-col justify-between"
              >
                <p className="text-sm text-[#141413] leading-relaxed">
                  “{t.quote}”
                </p>
                <footer className="mt-5 pt-4 border-t border-[#E5DFD3]">
                  <p className="text-sm font-semibold text-[#141413]">
                    {t.name}
                  </p>
                  <p className="text-xs text-[#5C574F]">
                    {t.role} · {t.city}
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>

          <div className="mt-12 bg-[#F2EDE4] border border-[#E5DFD3] p-6 sm:p-8 grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-[#937542] shrink-0 mt-1" />
              <div>
                <p className="font-semibold text-[#141413]">Mumbai Atelier</p>
                <p className="text-[#5C574F]">
                  14 Kala Ghoda Precinct, Fort, Mumbai 400001
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Phone className="w-4 h-4 text-[#937542] shrink-0 mt-1" />
              <div>
                <p className="font-semibold text-[#141413]">Client Concierge</p>
                <p className="text-[#5C574F] tabular-nums">+91 22 4890 2100</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Mail className="w-4 h-4 text-[#937542] shrink-0 mt-1" />
              <div>
                <p className="font-semibold text-[#141413]">Electronic Mail</p>
                <p className="text-[#5C574F]">concierge@luxora.in</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
