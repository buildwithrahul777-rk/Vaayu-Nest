import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { PRODUCT_CATEGORIES, PRODUCTS, type Product } from '../data/catalog';
import {
  buildProductWhatsAppUrl,
  filterProducts,
  type ProductCategoryFilter,
} from '../utils/enquiry';
import { SafeImage } from './SafeImage';
import { WhatsAppIcon } from './WhatsAppIcon';

interface ProductShowcaseSectionProps {
  onSelectProduct: (slug: string) => void;
}

export const ProductShowcaseSection: React.FC<ProductShowcaseSectionProps> = ({
  onSelectProduct,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<ProductCategoryFilter>('All');

  const visibleProducts: Product[] = filterProducts(PRODUCTS, selectedCategory, '');

  return (
    <section
      id="products"
      aria-labelledby="products-heading"
      className="py-14 sm:py-20 bg-[#FAF6EC] border-y border-[#E5DAC4]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading with Botanical Flourish */}
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs font-semibold tracking-[0.16em] text-[#8A6820] mb-2">
            Vaayu Nest Collection
          </p>
          <div className="flex items-center justify-center gap-3">
            <span
              className="hidden sm:inline-block h-px w-10 bg-[#CFA037]"
              aria-hidden="true"
            />
            <h2
              id="products-heading"
              className="font-display text-3xl sm:text-4xl font-bold text-[#0F3B26] text-balance"
            >
              Our Products
            </h2>
            <span
              className="hidden sm:inline-block h-px w-10 bg-[#CFA037]"
              aria-hidden="true"
            />
          </div>
          <p className="mt-3 text-sm sm:text-base text-[#465A4E] leading-relaxed">
            Discover our four wellness offerings. Select any product for details or
            enquire directly on WhatsApp for pricing and Pan India delivery.
          </p>
        </div>

        {/* Interactive Category Segmented Filter */}
        <div
          role="group"
          aria-label="Filter products by category"
          className="mt-7 flex flex-wrap items-center justify-center gap-2"
        >
          {PRODUCT_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                aria-pressed={isActive}
                className={`min-h-[42px] px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#13442A] ${
                  isActive
                    ? 'bg-[#13442A] text-[#FAF6EC] shadow-xs'
                    : 'bg-[#FFFDF8] text-[#32463B] border border-[#E1D4BB] hover:border-[#185735] hover:text-[#0F3B26]'
                }`}
              >
                {category === 'All' ? 'All Products' : category}
              </button>
            );
          })}
        </div>

        {/* Uniform Product Cards Grid */}
        <div
          data-testid="product-grid"
          className="mt-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6"
        >
          {visibleProducts.map((product) => {
            const whatsappHref = buildProductWhatsAppUrl(product.name);
            return (
              <article
                key={product.id}
                className="group bg-[#FFFDF8] border border-[#E5DAC4] rounded-2xl overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:shadow-[#0F3B26]/8"
              >
                {/* Product Photography */}
                <button
                  type="button"
                  onClick={() => onSelectProduct(product.slug)}
                  aria-label={`Open ${product.name} product page`}
                  className="block w-full aspect-[4/3] overflow-hidden bg-[#F7F1E3] cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#13442A]"
                >
                  <SafeImage
                    src={product.image}
                    alt={product.imageAlt}
                    fallbackLabel={product.name}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </button>

                {/* Uniform Card Body */}
                <div className="p-5 flex-1 flex flex-col">
                  <p className="text-[11px] font-semibold tracking-[0.12em] text-[#8A6820]">
                    {product.category}
                  </p>
                  <h3 className="mt-1 font-display text-xl font-bold text-[#0F3B26] leading-snug">
                    {product.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#465A4E] flex-1">
                    {product.shortDescription}
                  </p>

                  {/* Action Buttons */}
                  <div className="mt-5 pt-4 border-t border-[#EFE6D4] flex flex-col gap-2.5">
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product.slug)}
                      aria-label={`View Details for ${product.name}`}
                      className="w-full min-h-[44px] px-4 py-2.5 rounded-full bg-[#13442A] text-[#FAF6EC] text-sm font-semibold inline-flex items-center justify-center gap-2 hover:bg-[#0D311E] active:scale-[0.99] transition-all whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#CFA037]"
                    >
                      <span>View Details</span>
                      <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </button>

                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`WhatsApp Enquiry for ${product.name}`}
                      className="w-full min-h-[44px] px-4 py-2.5 rounded-full bg-[#FAF6EC] border border-[#185735]/35 text-[#13442A] text-sm font-semibold inline-flex items-center justify-center gap-2 hover:bg-[#EFE6D2] hover:border-[#13442A] active:scale-[0.99] transition-all whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#13442A]"
                    >
                      <WhatsAppIcon className="w-4 h-4 text-[#185735] shrink-0" />
                      <span>WhatsApp Enquiry</span>
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
