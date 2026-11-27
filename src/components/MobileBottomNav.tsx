import React from 'react';
import { Home, LayoutGrid, MessageSquareText, PhoneCall } from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/enquiry';

interface MobileBottomNavProps {
  activeTab: 'home' | 'products' | 'enquiry' | 'contact';
  onNavigateHome: (sectionId?: string) => void;
}

/**
 * Compact 56px fixed mobile bottom navigation matching the reference design.
 * Combined with the 56px mobile header = 112px (~13.2% of an 844px mobile viewport),
 * respecting the 15% aggregate mobile sticky cap.
 */
export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  activeTab,
  onNavigateHome,
}) => {
  const enquiryUrl = buildWhatsAppUrl(
    'Hello Vaayu Nest Naturals (VNN), I would like to enquire about your products.'
  );

  return (
    <nav
      aria-label="Mobile quick navigation"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 h-14 bg-[#0D311E]/98 backdrop-blur-md border-t border-[#CFA037]/30 grid grid-cols-4 items-center"
    >
      <button
        type="button"
        onClick={() => onNavigateHome()}
        className={`h-full min-h-[44px] flex flex-col items-center justify-center gap-0.5 transition-colors ${
          activeTab === 'home' ? 'text-[#E4BD5A]' : 'text-[#DCE6DF]'
        }`}
      >
        <Home className="w-5 h-5" aria-hidden="true" />
        <span className="text-[10px] font-medium leading-none whitespace-nowrap">Home</span>
      </button>

      <button
        type="button"
        onClick={() => onNavigateHome('products')}
        className={`h-full min-h-[44px] flex flex-col items-center justify-center gap-0.5 transition-colors ${
          activeTab === 'products' ? 'text-[#E4BD5A]' : 'text-[#DCE6DF]'
        }`}
      >
        <LayoutGrid className="w-5 h-5" aria-hidden="true" />
        <span className="text-[10px] font-medium leading-none whitespace-nowrap">Products</span>
      </button>

      <a
        href={enquiryUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`h-full min-h-[44px] flex flex-col items-center justify-center gap-0.5 transition-colors ${
          activeTab === 'enquiry' ? 'text-[#E4BD5A]' : 'text-[#DCE6DF]'
        }`}
      >
        <MessageSquareText className="w-5 h-5" aria-hidden="true" />
        <span className="text-[10px] font-medium leading-none whitespace-nowrap">Enquiry</span>
      </a>

      <button
        type="button"
        onClick={() => onNavigateHome('contact')}
        className={`h-full min-h-[44px] flex flex-col items-center justify-center gap-0.5 transition-colors ${
          activeTab === 'contact' ? 'text-[#E4BD5A]' : 'text-[#DCE6DF]'
        }`}
      >
        <PhoneCall className="w-5 h-5" aria-hidden="true" />
        <span className="text-[10px] font-medium leading-none whitespace-nowrap">Contact</span>
      </button>
    </nav>
  );
};
