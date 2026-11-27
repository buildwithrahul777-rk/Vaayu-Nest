import React from 'react';
import { ArrowRight, Leaf } from 'lucide-react';
import { BRAND_INFO, HERO_MEDIA, PRODUCTS } from '../data/catalog';
import { buildWhatsAppUrl } from '../utils/enquiry';
import { SafeImage } from './SafeImage';
import { WhatsAppIcon } from './WhatsAppIcon';

interface HeroSectionProps {
  onExploreProducts: () => void;
  onSelectProduct: (slug: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreProducts,
  onSelectProduct,
}) => {
  const whatsappUrl = buildWhatsAppUrl(
    'Hello Vaayu Nest Naturals (VNN), I would like to learn more about your Ayurvedic wellness products.'
  );

  const featuredProduct = PRODUCTS[0];
  const companionProducts = PRODUCTS.slice(1);

  return (
    <section
      aria-label="Vaayu Nest Naturals Ayurvedic Introduction"
      className="relative overflow-hidden bg-[#0A2517] text-[#FAF6EC]"
    >
      {/* Full-width Himalayan nature backdrop with measured evergreen scrim for high text contrast */}
      <div className="absolute inset-0">
        <SafeImage
          src={HERO_MEDIA.image}
          alt={HERO_MEDIA.alt}
          loading="eager"
          fallbackLabel="Vaayu Nest Naturals Ayurvedic"
          className="w-full h-full object-cover object-[72%_40%] lg:object-right scale-105 opacity-45 lg:opacity-60"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#092115]/92 via-[#0A2718]/86 to-[#092115]/95 lg:bg-gradient-to-r lg:from-[#092115]/96 lg:via-[#0A2618]/88 lg:to-[#092115]/68"
        />
      </div>

      {/* Mobile-first layout: Text first, Product Showcase below on mobile; Text left, Products right on desktop */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-7 pb-8 sm:py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-7 lg:gap-10">
          {/* Text & Full-Width Mobile CTAs */}
          <div className="lg:col-span-6 animate-fade-up min-w-0">
            <p className="text-xs sm:text-sm font-medium tracking-[0.14em] text-[#E4BD5A] mb-2.5">
              {BRAND_INFO.name} · {BRAND_INFO.location}
            </p>

            <h1 className="font-display text-[34px] min-[390px]:text-[37px] sm:text-5xl lg:text-[3.35rem] leading-[1.12] font-bold tracking-tight text-balance">
              <span className="block text-[#FAF6EC]">Ancient Ayurveda.</span>
              <span className="block italic text-[#E8C466] mt-0.5">
                A Healthier Tomorrow.
              </span>
            </h1>

            <p className="mt-3.5 sm:mt-4 text-[15.5px] sm:text-[17px] leading-[1.58] text-[#E6ECE7] max-w-lg">
              {BRAND_INFO.heroDescription}
            </p>

            {/* Full-width touch-friendly buttons on mobile; inline row on sm+ */}
            <div className="mt-6 flex flex-col sm:flex-row sm:items-center gap-3">
              <button
                type="button"
                onClick={onExploreProducts}
                className="w-full sm:w-auto min-h-[48px] px-7 py-3 rounded-full bg-gradient-to-r from-[#E8C466] via-[#DFB44D] to-[#CFA037] text-[#0D2B1B] font-semibold text-[15px] inline-flex items-center justify-center gap-2.5 shadow-lg shadow-black/25 hover:brightness-105 active:scale-[0.98] transition-all whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2D37D]"
              >
                <Leaf className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Explore Products</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto min-h-[48px] px-7 py-3 rounded-full bg-[#0F3B26]/90 border border-[#E4BD5A]/65 text-[#FAF6EC] font-semibold text-[15px] inline-flex items-center justify-center gap-2.5 hover:bg-[#144B30] hover:border-[#E4BD5A] active:scale-[0.98] transition-all whitespace-nowrap backdrop-blur-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E4BD5A]"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#E4BD5A] shrink-0" />
                <span>WhatsApp Us</span>
              </a>
            </div>

            <div className="mt-5 pt-4 border-t border-[#FAF6EC]/15 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-[#D5E0D8]">
              <span>WhatsApp Ordering</span>
              <span aria-hidden="true" className="text-[#CFA037]">·</span>
              <span>{BRAND_INFO.location}</span>
              <span aria-hidden="true" className="text-[#CFA037]">·</span>
              <span>{BRAND_INFO.deliveryCoverage} Delivery</span>
            </div>
          </div>

          {/* Product Showcase (Below text on Mobile, Right column on Desktop) */}
          <div className="lg:col-span-6 min-w-0">
            <div className="rounded-2xl bg-[#0F3220]/75 backdrop-blur-xs border border-[#E4BD5A]/25 p-3 sm:p-4 shadow-xl shadow-black/30">
              {/* Flagship Product Spotlight (16:10 edge-to-edge crop preserves natural proportions with zero letterboxing) */}
              <button
                type="button"
                onClick={() => onSelectProduct(featuredProduct.slug)}
                aria-label={`Explore flagship product ${featuredProduct.name}`}
                className="group relative block w-full aspect-[16/10] rounded-xl overflow-hidden bg-[#F4ECDC] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E4BD5A]"
              >
                <SafeImage
                  src={featuredProduct.image}
                  alt={featuredProduct.imageAlt}
                  loading="eager"
                  fallbackLabel={featuredProduct.name}
                  className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#092115]/90 via-[#092115]/50 to-transparent px-3.5 py-2.5 text-left flex items-center justify-between gap-2">
                  <span className="font-display text-sm sm:text-base font-bold text-[#FAF6EC] truncate">
                    {featuredProduct.name}
                  </span>
                  <span className="text-xs font-semibold text-[#E8C466] inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                    <span>Details</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </div>
              </button>

              {/* Companion VNN Products Strip (3 uniform 4:3 cards, zero distortion) */}
              <div className="mt-3 grid grid-cols-3 gap-2 sm:gap-3">
                {companionProducts.map((product) => (
                  <button
                    key={product.id}
                    type="button"
                    onClick={() => onSelectProduct(product.slug)}
                    aria-label={`View ${product.name}`}
                    className="group rounded-xl overflow-hidden bg-[#FAF6EC] border border-[#E5DAC4]/40 text-left flex flex-col cursor-pointer transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E4BD5A]"
                  >
                    <div className="w-full aspect-[4/3] bg-[#FAF6EC] overflow-hidden">
                      <SafeImage
                        src={product.image}
                        alt={product.imageAlt}
                        loading="eager"
                        fallbackLabel={product.name}
                        className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <div className="px-2 py-1.5 bg-[#0D2E1D] border-t border-[#E4BD5A]/20">
                      <p className="text-[11px] sm:text-xs font-semibold text-[#FAF6EC] truncate leading-tight">
                        {product.name}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
