import React from 'react';
import { Phone, MapPin, Instagram, Truck } from 'lucide-react';
import { BRAND_INFO, PRODUCTS } from '../data/catalog';
import { buildWhatsAppUrl } from '../utils/enquiry';
import { BrandLogo } from './BrandLogo';
import { WhatsAppIcon } from './WhatsAppIcon';

interface FooterProps {
  onNavigateHome: (sectionId?: string) => void;
  onNavigateProduct: (slug: string) => void;
  onNavigateLegal: (page: 'privacy' | 'terms') => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigateHome,
  onNavigateProduct,
  onNavigateLegal,
}) => {
  const whatsappUrl = buildWhatsAppUrl(
    'Hello Vaayu Nest Naturals (VNN), I would like to connect regarding your Ayurvedic products.'
  );

  return (
    <footer className="bg-[#0B2919] text-[#DCE6DF] border-t border-[#CFA037]/25 pb-20 md:pb-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigateHome();
              }}
              aria-label={`${BRAND_INFO.name} Home`}
              className="inline-block"
            >
              <BrandLogo variant="light" />
            </a>

            <p className="font-display italic text-base text-[#E4BD5A]">
              {BRAND_INFO.tagline}
            </p>

            <p className="text-sm leading-relaxed text-[#C4D3C9] max-w-sm">
              Vaayu Nest Naturals Ayurvedic ({BRAND_INFO.shortName}) brings Ayurvedic
              wellness products for your everyday lifestyle, dispatched from{' '}
              {BRAND_INFO.location} with {BRAND_INFO.deliveryCoverage} delivery.
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h2 className="font-display text-base font-bold text-[#FAF6EC] mb-4">
              Quick Links
            </h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateHome()}
                  className="text-[#C8D7CD] hover:text-[#E4BD5A] transition-colors cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateHome('about')}
                  className="text-[#C8D7CD] hover:text-[#E4BD5A] transition-colors cursor-pointer"
                >
                  About Brand
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateHome('products')}
                  className="text-[#C8D7CD] hover:text-[#E4BD5A] transition-colors cursor-pointer"
                >
                  Our Products
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateHome('why-choose-us')}
                  className="text-[#C8D7CD] hover:text-[#E4BD5A] transition-colors cursor-pointer"
                >
                  Why Choose Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateHome('delivery')}
                  className="text-[#C8D7CD] hover:text-[#E4BD5A] transition-colors cursor-pointer"
                >
                  Pan India Delivery
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateHome('contact')}
                  className="text-[#C8D7CD] hover:text-[#E4BD5A] transition-colors cursor-pointer"
                >
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          {/* Product Categories */}
          <div className="lg:col-span-3">
            <h2 className="font-display text-base font-bold text-[#FAF6EC] mb-4">
              Product Range
            </h2>
            <ul className="space-y-2.5 text-sm">
              {PRODUCTS.map((product) => (
                <li key={product.id}>
                  <button
                    type="button"
                    onClick={() => onNavigateProduct(product.slug)}
                    className="text-[#C8D7CD] hover:text-[#E4BD5A] transition-colors text-left cursor-pointer"
                  >
                    {product.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social */}
          <div className="lg:col-span-3">
            <h2 className="font-display text-base font-bold text-[#FAF6EC] mb-4">
              Contact Information
            </h2>
            <ul className="space-y-3 text-sm text-[#C8D7CD]">
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#E4BD5A] shrink-0 mt-0.5" aria-hidden="true" />
                <a
                  href={BRAND_INFO.phoneHref}
                  className="hover:text-[#FAF6EC] transition-colors tabular-nums"
                >
                  {BRAND_INFO.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#E4BD5A] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{BRAND_INFO.location}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Truck className="w-4 h-4 text-[#E4BD5A] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{BRAND_INFO.deliveryCoverage} Delivery</span>
              </li>
            </ul>

            <div className="mt-5 flex items-center gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp Vaayu Nest Naturals"
                className="min-h-[42px] px-4 py-2 rounded-full bg-[#13442A] border border-[#E4BD5A]/40 text-[#FAF6EC] text-xs font-semibold inline-flex items-center gap-2 hover:bg-[#185735] transition-colors whitespace-nowrap"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#E4BD5A]" />
                <span>WhatsApp</span>
              </a>

              <a
                href={BRAND_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram Vaayu Nest Naturals Ayurvedic"
                className="min-h-[42px] px-4 py-2 rounded-full bg-[#13442A] border border-[#E4BD5A]/40 text-[#FAF6EC] text-xs font-semibold inline-flex items-center gap-2 hover:bg-[#185735] transition-colors whitespace-nowrap"
              >
                <Instagram className="w-4 h-4 text-[#E4BD5A]" aria-hidden="true" />
                <span>Instagram</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="mt-10 pt-6 border-t border-[#FAF6EC]/12 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A7BDB0]">
          <p>
            &copy; {new Date().getFullYear()} {BRAND_INFO.name} ({BRAND_INFO.shortName}).
            All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => onNavigateLegal('privacy')}
              className="hover:text-[#E4BD5A] transition-colors cursor-pointer py-1"
            >
              Privacy Policy
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => onNavigateLegal('terms')}
              className="hover:text-[#E4BD5A] transition-colors cursor-pointer py-1"
            >
              Terms and Conditions
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
