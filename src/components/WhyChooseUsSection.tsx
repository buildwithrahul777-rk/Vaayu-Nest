import React from 'react';
import { Leaf, FileCheck2, Headphones, Truck } from 'lucide-react';
import { WHY_CHOOSE_US, type WhyChooseUsItem } from '../data/catalog';

const iconMap: Record<WhyChooseUsItem['iconKey'], React.ReactNode> = {
  wellness: <Leaf className="w-6 h-6 text-[#185735]" aria-hidden="true" />,
  quality: <FileCheck2 className="w-6 h-6 text-[#185735]" aria-hidden="true" />,
  support: <Headphones className="w-6 h-6 text-[#185735]" aria-hidden="true" />,
  delivery: <Truck className="w-6 h-6 text-[#185735]" aria-hidden="true" />,
};

export const WhyChooseUsSection: React.FC = () => {
  return (
    <section
      id="why-choose-us"
      aria-labelledby="why-choose-us-heading"
      className="bg-[#FAF6EC] border-b border-[#E5DAC4]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
          <p className="text-xs font-semibold tracking-[0.16em] text-[#8A6820] mb-2">
            Why Choose VNN
          </p>
          <h2
            id="why-choose-us-heading"
            className="font-display text-2xl sm:text-3xl font-bold text-[#0F3B26] text-balance"
          >
            Rooted in Care, Clarity &amp; Direct Support
          </h2>
        </div>

        <div
          data-testid="benefits-grid"
          className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 lg:gap-6"
        >
          {WHY_CHOOSE_US.map((item) => (
            <div
              key={item.id}
              className="bg-[#FFFDF8] border border-[#E6DAC3] rounded-2xl p-4 sm:p-6 flex flex-col items-start transition-transform duration-200 hover:-translate-y-0.5 min-w-0"
            >
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-[#F3EBD8] border border-[#E6DAC3] flex items-center justify-center mb-3 sm:mb-4 shrink-0">
                {iconMap[item.iconKey]}
              </div>
              <h3 className="font-display text-[15px] sm:text-lg font-bold text-[#0F3B26] leading-snug">
                {item.title}
              </h3>
              <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm leading-relaxed text-[#42554A]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
