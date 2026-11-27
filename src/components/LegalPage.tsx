import React from 'react';
import { ArrowLeft } from 'lucide-react';
import {
  BRAND_INFO,
  PRIVACY_POLICY_SECTIONS,
  TERMS_SECTIONS,
} from '../data/catalog';

interface LegalPageProps {
  page: 'privacy' | 'terms';
  onNavigateHome: () => void;
}

export const LegalPage: React.FC<LegalPageProps> = ({ page, onNavigateHome }) => {
  const isPrivacy = page === 'privacy';
  const title = isPrivacy ? 'Privacy Policy' : 'Terms and Conditions';
  const sections = isPrivacy ? PRIVACY_POLICY_SECTIONS : TERMS_SECTIONS;

  return (
    <div className="bg-[#F7F1E3] py-10 sm:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={onNavigateHome}
          className="min-h-[44px] inline-flex items-center gap-2 text-sm font-semibold text-[#13442A] hover:text-[#092115] mb-6 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Back to Home</span>
        </button>

        <article className="bg-[#FFFDF8] border border-[#E5DAC4] rounded-3xl p-6 sm:p-10 lg:p-12">
          <p className="text-xs font-semibold tracking-[0.16em] text-[#8A6820]">
            {BRAND_INFO.name} ({BRAND_INFO.shortName})
          </p>
          <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#0F3B26]">
            {title}
          </h1>
          <p className="mt-2 text-xs text-[#5A6D61]">
            Location: {BRAND_INFO.location} · Contact: {BRAND_INFO.phoneDisplay}
          </p>

          <div className="mt-8 space-y-7">
            {sections.map((section) => (
              <section key={section.heading} className="space-y-2.5">
                <h2 className="font-display text-xl font-bold text-[#0F3B26]">
                  {section.heading}
                </h2>
                {section.body.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className="text-sm sm:text-[15px] leading-relaxed text-[#3F5247]"
                  >
                    {paragraph}
                  </p>
                ))}
              </section>
            ))}
          </div>
        </article>
      </div>
    </div>
  );
};
