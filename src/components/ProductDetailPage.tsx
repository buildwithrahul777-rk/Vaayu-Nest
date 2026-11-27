import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Phone, Truck, MapPin, ShieldCheck } from 'lucide-react';
import { BRAND_INFO, PRODUCTS, type Product } from '../data/catalog';
import { buildProductWhatsAppUrl } from '../utils/enquiry';
import { SafeImage } from './SafeImage';
import { WhatsAppIcon } from './WhatsAppIcon';

interface ProductDetailPageProps {
  product: Product;
  onBackToProducts: () => void;
  onSelectProduct: (slug: string) => void;
  onNavigateHome: (sectionId?: string) => void;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({
  product,
  onBackToProducts,
  onSelectProduct,
  onNavigateHome,
}) => {
  const [enquiryNote, setEnquiryNote] = useState('');

  const otherProducts = PRODUCTS.filter((item) => item.id !== product.id);
  const whatsappUrl = buildProductWhatsAppUrl(product.name, enquiryNote);

  const infoRows: Array<{ label: string; value: string }> = [
    { label: 'Brand', value: `${BRAND_INFO.name} (${BRAND_INFO.shortName})` },
    { label: 'Category', value: product.category },
    {
      label: 'Pricing & Pack Options',
      value: product.editableInfo.priceLabel ?? 'Shared directly on WhatsApp or phone enquiry',
    },
    ...(product.editableInfo.packSize
      ? [{ label: 'Pack Size', value: product.editableInfo.packSize }]
      : []),
    ...(product.editableInfo.ingredientsSummary
      ? [{ label: 'Ingredients', value: product.editableInfo.ingredientsSummary }]
      : []),
    ...(product.editableInfo.usageDirections
      ? [{ label: 'Usage Notes', value: product.editableInfo.usageDirections }]
      : []),
    {
      label: 'Label & Quality Details',
      value:
        product.editableInfo.qualityDocumentation ??
        'Complete product label details provided prior to order confirmation',
    },
    { label: 'Dispatch Location', value: BRAND_INFO.location },
    { label: 'Delivery Coverage', value: `${BRAND_INFO.deliveryCoverage} Delivery Available` },
  ];

  return (
    <div
      key={product.slug}
      className="bg-[#F7F1E3] py-8 sm:py-12 animate-fade-up"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb & Back Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <button
            type="button"
            onClick={onBackToProducts}
            className="min-h-[44px] inline-flex items-center gap-2 text-sm font-semibold text-[#13442A] hover:text-[#092115] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Back to All Products</span>
          </button>

          <nav aria-label="Breadcrumb" className="text-xs sm:text-sm text-[#54675B] flex items-center gap-2">
            <button
              type="button"
              onClick={() => onNavigateHome()}
              className="hover:text-[#0F3B26] cursor-pointer"
            >
              Home
            </button>
            <span aria-hidden="true">/</span>
            <button
              type="button"
              onClick={onBackToProducts}
              className="hover:text-[#0F3B26] cursor-pointer"
            >
              Products
            </button>
            <span aria-hidden="true">/</span>
            <span className="font-semibold text-[#0F3B26]">{product.name}</span>
          </nav>
        </div>

        {/* Contiguous Product Detail Module */}
        <div className="bg-[#FFFDF8] border border-[#E5DAC4] rounded-3xl overflow-hidden shadow-xs">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Left Studio Photography */}
            <div className="lg:col-span-6 bg-[#F6EFE0] p-4 sm:p-8 flex items-center justify-center">
              <div className="w-full aspect-[4/3] rounded-2xl overflow-hidden border border-[#E5DAC4] bg-[#FAF6EC]">
                <SafeImage
                  src={product.image}
                  alt={product.imageAlt}
                  loading="eager"
                  fallbackLabel={product.name}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Right Contiguous Product Info & WhatsApp Enquiry Module */}
            <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold tracking-[0.16em] text-[#8A6820]">
                  {product.category}
                </p>

                <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#0F3B26] leading-tight text-balance">
                  {product.name}
                </h1>

                <p className="mt-4 text-base leading-relaxed text-[#364A3E]">
                  {product.overviewDescription}
                </p>

                <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#4E6155]">
                  {product.lifestyleContext}
                </p>

                {/* Transparent Product Information Table */}
                <div className="mt-6 pt-5 border-t border-[#EDE3CE]">
                  <h2 className="font-display text-lg font-bold text-[#0F3B26] mb-3">
                    Product Information
                  </h2>
                  <dl className="divide-y divide-[#F0E7D5] text-sm">
                    {infoRows.map((row) => (
                      <div
                        key={row.label}
                        className="py-2.5 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-4"
                      >
                        <dt className="font-semibold text-[#2A3F33] shrink-0">
                          {row.label}
                        </dt>
                        <dd className="text-[#4B5F53] sm:text-right">{row.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>

                {/* Optional Note for WhatsApp Enquiry */}
                <div className="mt-6">
                  <label
                    htmlFor="product-enquiry-note"
                    className="block text-xs font-semibold text-[#2A3F33] mb-1.5"
                  >
                    Optional note or delivery city for your WhatsApp enquiry
                  </label>
                  <input
                    id="product-enquiry-note"
                    type="text"
                    value={enquiryNote}
                    onChange={(e) => setEnquiryNote(e.target.value)}
                    placeholder="e.g., Delivery to Mumbai, share pack size and price"
                    className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-[#FAF6EC] border border-[#DDD0B6] text-sm text-[#162B1F] placeholder:text-[#738379] focus:outline-none focus:border-[#13442A] focus:ring-2 focus:ring-[#13442A]/15"
                  />
                </div>
              </div>

              {/* Primary Ordering CTAs (WhatsApp Primary + Phone Call) */}
              <div className="mt-6 pt-5 border-t border-[#EDE3CE]">
                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 min-h-[48px] px-6 py-3 rounded-full bg-[#13442A] text-[#FAF6EC] text-sm sm:text-[15px] font-semibold inline-flex items-center justify-center gap-2.5 hover:bg-[#0D311E] active:scale-[0.99] transition-all whitespace-nowrap shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#CFA037]"
                  >
                    <WhatsAppIcon className="w-5 h-5 text-[#E4BD5A] shrink-0" />
                    <span>WhatsApp Enquiry</span>
                  </a>

                  <a
                    href={BRAND_INFO.phoneHref}
                    className="min-h-[48px] px-6 py-3 rounded-full bg-[#FAF6EC] border border-[#13442A] text-[#13442A] text-sm sm:text-[15px] font-semibold inline-flex items-center justify-center gap-2 hover:bg-[#EFE6D2] transition-colors whitespace-nowrap"
                  >
                    <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Call: {BRAND_INFO.phoneDisplay}</span>
                  </a>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#54675B]">
                  <span className="inline-flex items-center gap-1.5">
                    <Truck className="w-3.5 h-3.5 text-[#185735]" aria-hidden="true" />
                    Pan India delivery
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#185735]" aria-hidden="true" />
                    Dispatched from {BRAND_INFO.location}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#185735]" aria-hidden="true" />
                    Direct brand support
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Responsible Lifestyle Notice */}
        <p className="mt-5 text-xs leading-relaxed text-[#5D6E63] max-w-4xl">
          Please review the physical product packaging upon delivery and consult a
          qualified healthcare professional for personal health questions. Current pack
          pricing and complete label specifications are confirmed directly by Vaayu Nest
          Naturals Ayurvedic (VNN) via WhatsApp or phone.
        </p>

        {/* Explore Other VNN Products */}
        <section aria-labelledby="other-products-heading" className="mt-12 sm:mt-16">
          <div className="flex items-center justify-between gap-4 mb-6">
            <h2
              id="other-products-heading"
              className="font-display text-2xl sm:text-3xl font-bold text-[#0F3B26]"
            >
              Explore Other VNN Products
            </h2>
            <button
              type="button"
              onClick={onBackToProducts}
              className="text-sm font-semibold text-[#13442A] hover:underline whitespace-nowrap cursor-pointer"
            >
              View all
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {otherProducts.map((item) => (
              <article
                key={item.id}
                className="bg-[#FFFDF8] border border-[#E5DAC4] rounded-2xl overflow-hidden flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => onSelectProduct(item.slug)}
                  className="block w-full aspect-[4/3] overflow-hidden bg-[#F7F1E3] cursor-pointer"
                >
                  <SafeImage
                    src={item.image}
                    alt={item.imageAlt}
                    fallbackLabel={item.name}
                    className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-300"
                  />
                </button>
                <div className="p-5 flex-1 flex flex-col">
                  <p className="text-[11px] font-semibold tracking-[0.12em] text-[#8A6820]">
                    {item.category}
                  </p>
                  <h3 className="mt-1 font-display text-lg font-bold text-[#0F3B26]">
                    {item.name}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#4B5F53] flex-1">
                    {item.shortDescription}
                  </p>
                  <button
                    type="button"
                    onClick={() => onSelectProduct(item.slug)}
                    className="mt-4 min-h-[42px] w-full px-4 py-2 rounded-full bg-[#13442A] text-[#FAF6EC] text-sm font-semibold inline-flex items-center justify-center gap-2 hover:bg-[#0D311E] transition-colors cursor-pointer"
                  >
                    <span>View Details</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
