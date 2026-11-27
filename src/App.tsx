import { useCallback, useEffect, useMemo, useState } from 'react';
import { PRODUCTS } from './data/catalog';
import { getProductBySlug } from './utils/enquiry';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';
import { BrandIntroSection } from './components/BrandIntroSection';
import { ProductShowcaseSection } from './components/ProductShowcaseSection';
import { DeliveryBannerSection } from './components/DeliveryBannerSection';
import { ContactSection } from './components/ContactSection';
import { ProductDetailPage } from './components/ProductDetailPage';
import { LegalPage } from './components/LegalPage';
import { Footer } from './components/Footer';
import { MobileBottomNav } from './components/MobileBottomNav';

type RouteState =
  | { type: 'home' }
  | { type: 'product'; slug: string }
  | { type: 'privacy' }
  | { type: 'terms' };

function parsePath(pathname: string): RouteState {
  const normalized = pathname.replace(/\/+$/, '') || '/';

  if (normalized === '/privacy-policy') {
    return { type: 'privacy' };
  }
  if (normalized === '/terms-and-conditions') {
    return { type: 'terms' };
  }
  if (normalized.startsWith('/products/')) {
    const slug = normalized.slice('/products/'.length);
    if (getProductBySlug(PRODUCTS, slug)) {
      return { type: 'product', slug };
    }
  }
  return { type: 'home' };
}

export default function App() {
  const [pathname, setPathname] = useState<string>(() => window.location.pathname);
  const [mobileActiveTab, setMobileActiveTab] = useState<
    'home' | 'products' | 'enquiry' | 'contact'
  >('home');

  useEffect(() => {
    const onPopState = () => {
      setPathname(window.location.pathname);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const route = useMemo(() => parsePath(pathname), [pathname]);

  const scrollToSection = useCallback((sectionId?: string) => {
    if (!sectionId) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const navigateToHome = useCallback(
    (sectionId?: string) => {
      const targetUrl = sectionId ? `/#${sectionId}` : '/';
      if (window.location.pathname !== '/') {
        window.history.pushState({}, '', targetUrl);
        setPathname('/');
        window.setTimeout(() => scrollToSection(sectionId), 60);
      } else {
        window.history.replaceState({}, '', targetUrl);
        scrollToSection(sectionId);
      }

      if (sectionId === 'products') {
        setMobileActiveTab('products');
      } else if (sectionId === 'contact') {
        setMobileActiveTab('contact');
      } else {
        setMobileActiveTab('home');
      }
    },
    [scrollToSection]
  );

  const navigateToProduct = useCallback((slug: string) => {
    const nextPath = `/products/${slug}`;
    window.history.pushState({}, '', nextPath);
    setPathname(nextPath);
    setMobileActiveTab('products');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const navigateToLegal = useCallback((page: 'privacy' | 'terms') => {
    const nextPath = page === 'privacy' ? '/privacy-policy' : '/terms-and-conditions';
    window.history.pushState({}, '', nextPath);
    setPathname(nextPath);
    setMobileActiveTab('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const activeProduct =
    route.type === 'product' ? getProductBySlug(PRODUCTS, route.slug) : undefined;

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F1E3] text-[#162B1F]">
      <Header
        currentPath={pathname}
        onNavigateHome={navigateToHome}
        onNavigateProduct={navigateToProduct}
        onNavigateLegal={navigateToLegal}
      />

      <main className="flex-1">
        {route.type === 'product' && activeProduct ? (
          <ProductDetailPage
            product={activeProduct}
            onBackToProducts={() => navigateToHome('products')}
            onSelectProduct={navigateToProduct}
            onNavigateHome={navigateToHome}
          />
        ) : route.type === 'privacy' ? (
          <LegalPage page="privacy" onNavigateHome={() => navigateToHome()} />
        ) : route.type === 'terms' ? (
          <LegalPage page="terms" onNavigateHome={() => navigateToHome()} />
        ) : (
          <>
            <HeroSection
              onExploreProducts={() => navigateToHome('products')}
              onSelectProduct={navigateToProduct}
            />
            <WhyChooseUsSection />
            <BrandIntroSection onExploreProducts={() => navigateToHome('products')} />
            <ProductShowcaseSection onSelectProduct={navigateToProduct} />
            <DeliveryBannerSection />
            <ContactSection />
          </>
        )}
      </main>

      <Footer
        onNavigateHome={navigateToHome}
        onNavigateProduct={navigateToProduct}
        onNavigateLegal={navigateToLegal}
      />

      <MobileBottomNav
        activeTab={mobileActiveTab}
        onNavigateHome={navigateToHome}
      />
    </div>
  );
}
