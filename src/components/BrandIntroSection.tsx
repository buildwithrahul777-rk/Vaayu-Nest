import React from 'react';
import { ArrowRight, MapPin } from 'lucide-react';
import { ABOUT_MEDIA, BRAND_INFO } from '../data/catalog';
import { SafeImage } from './SafeImage';

interface BrandIntroSectionProps {
  onExploreProducts: () => void;
}

export const BrandIntroSection: React.FC<BrandIntroSectionProps> = ({
  onExploreProducts,
}) => {
  return (
    <section
      id="about"
      aria-labelledby="about-brand-heading"
      className="py-14 sm:py-20 bg-[#F7F1E3]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#FFFDF8] border border-[#E5DAC4] rounded-3xl overflow-hidden shadow-xs">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Editorial Botanical Mortar & Pestle Image */}
            <div className="lg:col-span-5 relative min-h-[260px] sm:min-h-[320px] lg:min-h-full">
              <SafeImage
                src={ABOUT_MEDIA.image}
                alt={ABOUT_MEDIA.alt}
                fallbackLabel="Traditional Ayurvedic Wellness"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Editorial Brand Story */}
            <div className="lg:col-span-7 p-6 sm:p-10 lg:p-14 flex flex-col justify-center">
              <div className="flex items-center gap-3 text-xs font-semibold tracking-[0.16em] text-[#8A6820] mb-3">
                <span>Our Heritage</span>
                <span aria-hidden="true">·</span>
                <span>{BRAND_INFO.shortName}</span>
              </div>

              <h2
                id="about-brand-heading"
                className="font-display text-3xl sm:text-4xl font-bold text-[#0F3B26] leading-tight text-balance"
              >
                Welcome to Vaayu Nest Naturals
              </h2>

              {/* Botanical divider */}
              <div className="mt-4 mb-6 flex items-center gap-3" aria-hidden="true">
                <span className="h-px w-12 bg-[#CFA037]" />
                <svg width="20" height="14" viewBox="0 0 24 16" fill="none">
                  <path
                    d="M12 14C12 14 10 6 2 4C4 11 9 14 12 14Z"
                    fill="#185735"
                  />
                  <path
                    d="M12 14C12 14 14 6 22 4C20 11 15 14 12 14Z"
                    fill="#2E7D4B"
                  />
                </svg>
                <span className="h-px w-12 bg-[#CFA037]" />
              </div>

              <p className="text-[15px] sm:text-base leading-relaxed text-[#364A3E] max-w-2xl">
                Vaayu Nest Naturals Ayurvedic (VNN) is an Ayurvedic wellness brand
                bringing the calm wisdom of nature and traditional Ayurvedic lifestyle
                practices into modern daily living.
              </p>

              <p className="mt-4 text-[15px] sm:text-base leading-relaxed text-[#465A4E] max-w-2xl">
                Based in {BRAND_INFO.location}, we focus on clear product communication
                and responsive personal support—so you can ask questions, review
                verified pack information, and place orders directly via WhatsApp or
                phone with {BRAND_INFO.deliveryCoverage} delivery.
              </p>

              <div className="mt-7 pt-6 border-t border-[#EDE3CE] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="inline-flex items-center gap-2 text-sm font-medium text-[#2A3F33]">
                  <MapPin className="w-4 h-4 text-[#8A6820] shrink-0" aria-hidden="true" />
                  <span>{BRAND_INFO.location} · Serving Customers Across India</span>
                </div>

                <button
                  type="button"
                  onClick={onExploreProducts}
                  className="min-h-[44px] inline-flex items-center gap-2 text-sm font-semibold text-[#13442A] hover:text-[#092115] transition-colors whitespace-nowrap cursor-pointer self-start sm:self-auto"
                >
                  <span>Browse Our Products</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
