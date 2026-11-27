import React from 'react';
import { Truck, ArrowRight } from 'lucide-react';
import { BRAND_INFO, DELIVERY_MEDIA } from '../data/catalog';
import { buildWhatsAppUrl } from '../utils/enquiry';
import { SafeImage } from './SafeImage';
import { WhatsAppIcon } from './WhatsAppIcon';

export const DeliveryBannerSection: React.FC = () => {
  const deliveryEnquiryUrl = buildWhatsAppUrl(
    'Hello Vaayu Nest Naturals (VNN), I would like to check Pan India delivery availability for my location.'
  );

  return (
    <section
      id="delivery"
      aria-labelledby="delivery-heading"
      className="py-14 sm:py-18 bg-[#F7F1E3]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl overflow-hidden bg-[#0D311E] border border-[#CFA037]/30 shadow-lg shadow-[#092115]/10">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Left Evergreen Typography Panel */}
            <div className="lg:col-span-7 p-7 sm:p-10 lg:p-14 flex flex-col justify-center text-[#FAF6EC]">
              <div className="inline-flex items-center gap-2.5 text-xs sm:text-sm font-semibold tracking-[0.14em] text-[#E4BD5A] mb-3">
                <Truck className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Pan India Delivery Available</span>
              </div>

              <h2
                id="delivery-heading"
                className="font-display text-3xl sm:text-4xl font-bold leading-tight text-balance text-[#FAF6EC]"
              >
                Bringing Ayurvedic Wellness Across India
              </h2>

              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#DCE6DF] max-w-xl">
                Every order from {BRAND_INFO.name} is carefully packed and dispatched
                from {BRAND_INFO.location}. Whether you are in a metro city or a town
                anywhere in India, our team coordinates shipping directly with you on
                WhatsApp.
              </p>

              <div className="mt-7 flex flex-col sm:flex-row sm:items-center gap-3.5">
                <a
                  href={deliveryEnquiryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[48px] px-6 py-3 rounded-full bg-gradient-to-r from-[#E8C466] to-[#CFA037] text-[#0D2B1B] text-sm font-semibold inline-flex items-center justify-center gap-2 hover:brightness-105 transition-all whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2D37D]"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>Check Delivery on WhatsApp</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>

                <a
                  href={BRAND_INFO.phoneHref}
                  className="min-h-[48px] px-6 py-3 rounded-full border border-[#E4BD5A]/55 text-[#FAF6EC] text-sm font-semibold inline-flex items-center justify-center hover:bg-[#13442A] transition-colors whitespace-nowrap"
                >
                  Call {BRAND_INFO.phoneDisplay}
                </a>
              </div>
            </div>

            {/* Right Clean Cropped Vaayu Nest Kraft Parcel Visual */}
            <div className="lg:col-span-5 relative min-h-[240px] sm:min-h-[300px] lg:min-h-[360px] overflow-hidden bg-[#0D311E]">
              <SafeImage
                src={DELIVERY_MEDIA.image}
                alt={DELIVERY_MEDIA.alt}
                fallbackLabel="Pan India Delivery"
                className="w-full h-full object-cover object-[100%_55%] scale-[1.68] origin-right"
              />
              <div
                aria-hidden="true"
                className="absolute inset-y-0 left-0 w-24 sm:w-28 bg-gradient-to-r from-[#0D311E] via-[#0D311E]/75 to-transparent"
              />
              <div
                aria-hidden="true"
                className="lg:hidden absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#0D311E] to-transparent"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
