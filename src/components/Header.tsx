import React, { useEffect, useRef, useState } from 'react';
import { Menu, X, Phone, ChevronRight, Search } from 'lucide-react';
import { BRAND_INFO, PRODUCTS, type Product } from '../data/catalog';
import { buildWhatsAppUrl } from '../utils/enquiry';
import { BrandLogo } from './BrandLogo';
import { WhatsAppIcon } from './WhatsAppIcon';

interface HeaderProps {
  currentPath: string;
  onNavigateHome: (sectionId?: string) => void;
  onNavigateProduct: (slug: string) => void;
  onNavigateLegal: (page: 'privacy' | 'terms') => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentPath,
  onNavigateHome,
  onNavigateProduct,
  onNavigateLegal,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (searchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [searchOpen]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const filteredQuickResults: Product[] = searchTerm.trim()
    ? PRODUCTS.filter((item) =>
        `${item.name} ${item.category} ${item.shortDescription}`
          .toLowerCase()
          .includes(searchTerm.trim().toLowerCase())
      )
    : PRODUCTS;

  const generalWhatsAppLink = buildWhatsAppUrl(
    'Hello Vaayu Nest Naturals (VNN), I would like to explore your Ayurvedic wellness products.'
  );

  const handleSectionLink = (sectionId?: string) => {
    setMobileMenuOpen(false);
    onNavigateHome(sectionId);
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-[#FAF6EC]/95 backdrop-blur-md border-b border-[#E5DAC4]">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-14 md:h-16 grid grid-cols-[44px_1fr_44px] md:flex items-center md:justify-between gap-2 md:gap-8">
          {/* Mobile Hamburger Trigger (Left) */}
          <div className="flex items-center justify-start md:hidden">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileMenuOpen}
              className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg text-[#0F3B26] hover:bg-[#EFE6D2] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
            >
              <Menu className="w-6 h-6" aria-hidden="true" />
            </button>
          </div>

          {/* Zone 1: Brand Wordmark (Centred on mobile, Left on desktop) */}
          <div className="flex items-center justify-center md:justify-start min-w-0">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                handleSectionLink();
              }}
              aria-label={`${BRAND_INFO.name} Home`}
              className="inline-flex items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14532D] rounded-md"
            >
              <BrandLogo variant="dark" compact />
            </a>
          </div>

          {/* Zone 2: Desktop Single-Line Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#2A3F33]"
          >
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                handleSectionLink();
              }}
              className={`py-1 whitespace-nowrap shrink-0 transition-colors hover:text-[#0F3B26] ${
                currentPath === '/' ? 'text-[#0F3B26] font-semibold' : ''
              }`}
            >
              Home
            </a>
            <a
              href="/#about"
              onClick={(e) => {
                e.preventDefault();
                handleSectionLink('about');
              }}
              className="py-1 whitespace-nowrap shrink-0 transition-colors hover:text-[#0F3B26]"
            >
              About
            </a>
            <a
              href="/#products"
              onClick={(e) => {
                e.preventDefault();
                handleSectionLink('products');
              }}
              className={`py-1 whitespace-nowrap shrink-0 transition-colors hover:text-[#0F3B26] ${
                currentPath.startsWith('/products') ? 'text-[#0F3B26] font-semibold' : ''
              }`}
            >
              Products
            </a>
            <a
              href="/#delivery"
              onClick={(e) => {
                e.preventDefault();
                handleSectionLink('delivery');
              }}
              className="py-1 whitespace-nowrap shrink-0 transition-colors hover:text-[#0F3B26]"
            >
              Delivery
            </a>
            <a
              href="/#contact"
              onClick={(e) => {
                e.preventDefault();
                handleSectionLink('contact');
              }}
              className="py-1 whitespace-nowrap shrink-0 transition-colors hover:text-[#0F3B26]"
            >
              Contact
            </a>
          </nav>

          {/* Zone 3: Mobile Search Icon (Right) / Desktop Primary Action */}
          <div className="flex items-center justify-end shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search products"
              className="md:hidden min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg text-[#0F3B26] hover:bg-[#EFE6D2] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
            >
              <Search className="w-5 h-5" aria-hidden="true" />
            </button>

            <a
              href={generalWhatsAppLink}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#13442A] text-[#FAF6EC] text-sm font-semibold hover:bg-[#0D311E] transition-colors whitespace-nowrap shrink-0 shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#CFA037]"
            >
              <WhatsAppIcon className="w-4 h-4 text-[#E4BD5A]" />
              <span>WhatsApp Us</span>
            </a>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
        >
          <div
            className="fixed inset-0 bg-[#092115]/60 backdrop-blur-xs"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="fixed inset-y-0 left-0 w-[84vw] max-w-[320px] bg-[#FAF6EC] shadow-2xl flex flex-col border-r border-[#E5DAC4]">
            <div className="flex items-center justify-between px-5 py-4 border-b border-[#E5DAC4]">
              <BrandLogo variant="dark" />
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close navigation menu"
                className="min-h-[44px] min-w-[44px] -mr-2 flex items-center justify-center rounded-lg text-[#0F3B26] hover:bg-[#EFE6D2] transition-colors"
              >
                <X className="w-6 h-6" aria-hidden="true" />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto px-4 py-4 space-y-1">
              <button
                type="button"
                onClick={() => handleSectionLink()}
                className="w-full min-h-[46px] px-3 rounded-lg text-left text-[15px] font-semibold text-[#162B1F] hover:bg-[#EFE6D2] flex items-center justify-between transition-colors"
              >
                <span>Home</span>
                <ChevronRight className="w-4 h-4 text-[#7C5F1C]" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => handleSectionLink('about')}
                className="w-full min-h-[46px] px-3 rounded-lg text-left text-[15px] font-semibold text-[#162B1F] hover:bg-[#EFE6D2] flex items-center justify-between transition-colors"
              >
                <span>About Vaayu Nest</span>
                <ChevronRight className="w-4 h-4 text-[#7C5F1C]" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => handleSectionLink('products')}
                className="w-full min-h-[46px] px-3 rounded-lg text-left text-[15px] font-semibold text-[#162B1F] hover:bg-[#EFE6D2] flex items-center justify-between transition-colors"
              >
                <span>All Products</span>
                <ChevronRight className="w-4 h-4 text-[#7C5F1C]" aria-hidden="true" />
              </button>

              {/* Quick Product Sub-links */}
              <div className="pl-3 pt-1 pb-2 space-y-1">
                {PRODUCTS.map((product) => (
                  <button
                    key={product.id}
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onNavigateProduct(product.slug);
                    }}
                    className="w-full min-h-[40px] px-3 rounded-md text-left text-sm text-[#3A4D41] hover:bg-[#EFE6D2] hover:text-[#0F3B26] transition-colors flex items-center justify-between"
                  >
                    <span>{product.name}</span>
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => handleSectionLink('why-choose-us')}
                className="w-full min-h-[46px] px-3 rounded-lg text-left text-[15px] font-semibold text-[#162B1F] hover:bg-[#EFE6D2] flex items-center justify-between transition-colors"
              >
                <span>Why Choose Us</span>
                <ChevronRight className="w-4 h-4 text-[#7C5F1C]" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => handleSectionLink('delivery')}
                className="w-full min-h-[46px] px-3 rounded-lg text-left text-[15px] font-semibold text-[#162B1F] hover:bg-[#EFE6D2] flex items-center justify-between transition-colors"
              >
                <span>Pan India Delivery</span>
                <ChevronRight className="w-4 h-4 text-[#7C5F1C]" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => handleSectionLink('contact')}
                className="w-full min-h-[46px] px-3 rounded-lg text-left text-[15px] font-semibold text-[#162B1F] hover:bg-[#EFE6D2] flex items-center justify-between transition-colors"
              >
                <span>Contact Us</span>
                <ChevronRight className="w-4 h-4 text-[#7C5F1C]" aria-hidden="true" />
              </button>

              <div className="pt-3 mt-3 border-t border-[#E5DAC4] flex items-center gap-4 px-3 text-xs text-[#54675B]">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onNavigateLegal('privacy');
                  }}
                  className="py-2 hover:text-[#0F3B26] underline-offset-4 hover:underline"
                >
                  Privacy Policy
                </button>
                <span aria-hidden="true">·</span>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onNavigateLegal('terms');
                  }}
                  className="py-2 hover:text-[#0F3B26] underline-offset-4 hover:underline"
                >
                  Terms &amp; Conditions
                </button>
              </div>
            </nav>

            <div className="p-4 border-t border-[#E5DAC4] bg-[#F4ECDC] space-y-2.5">
              <a
                href={generalWhatsAppLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[44px] px-4 py-2.5 rounded-full bg-[#13442A] text-[#FAF6EC] text-sm font-semibold flex items-center justify-center gap-2 hover:bg-[#0D311E] transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#E4BD5A]" />
                <span>Chat on WhatsApp</span>
              </a>
              <a
                href={BRAND_INFO.phoneHref}
                className="w-full min-h-[44px] px-4 py-2.5 rounded-full bg-[#FFFDF8] border border-[#13442A] text-[#13442A] text-sm font-semibold flex items-center justify-center gap-2 hover:bg-[#EFE6D2] transition-colors"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>Call: {BRAND_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Quick Product Search Modal (Mobile Trigger) */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center pt-16 px-4"
          role="dialog"
          aria-modal="true"
          aria-label="Search VNN products"
        >
          <div
            className="fixed inset-0 bg-[#092115]/60 backdrop-blur-xs"
            onClick={() => setSearchOpen(false)}
          />
          <div className="relative z-10 w-full max-w-md bg-[#FAF6EC] rounded-2xl border border-[#E5DAC4] shadow-2xl overflow-hidden">
            <div className="flex items-center gap-2 px-4 py-3 border-b border-[#E5DAC4]">
              <Search className="w-5 h-5 text-[#185735] shrink-0" aria-hidden="true" />
              <label htmlFor="quick-product-search" className="sr-only">
                Search Vaayu Nest Naturals products
              </label>
              <input
                ref={searchInputRef}
                id="quick-product-search"
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search Shilajit, Energy 365, Powergesic..."
                className="w-full bg-transparent text-sm text-[#162B1F] placeholder:text-[#6B7A70] focus:outline-none py-1"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg text-[#3A4D41] hover:bg-[#EFE6D2]"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
            <div className="max-h-72 overflow-y-auto divide-y divide-[#EDE3CE]">
              {filteredQuickResults.length === 0 ? (
                <div className="p-6 text-center text-sm text-[#54675B]">
                  No products found matching &ldquo;{searchTerm}&rdquo;.
                </div>
              ) : (
                filteredQuickResults.map((product) => (
                  <button
                    key={product.id}
                    type="button"
                    onClick={() => {
                      setSearchOpen(false);
                      setSearchTerm('');
                      onNavigateProduct(product.slug);
                    }}
                    className="w-full px-4 py-3 text-left hover:bg-[#F3EBD8] transition-colors flex items-center justify-between gap-3"
                  >
                    <div>
                      <p className="text-sm font-semibold text-[#162B1F]">{product.name}</p>
                      <p className="text-xs text-[#54675B]">{product.category}</p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-[#7C5F1C] shrink-0" aria-hidden="true" />
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
