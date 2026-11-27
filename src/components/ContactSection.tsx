import React, { useState } from 'react';
import { Phone, Instagram, MapPin, CheckCircle2, RotateCcw, Send } from 'lucide-react';
import { BRAND_INFO, PRODUCTS } from '../data/catalog';
import {
  buildContactEnquiryWhatsAppUrl,
  buildWhatsAppUrl,
  validateEnquiryForm,
  type EnquiryFormErrors,
  type EnquiryFormValues,
} from '../utils/enquiry';
import { WhatsAppIcon } from './WhatsAppIcon';

const INITIAL_FORM_VALUES: EnquiryFormValues = {
  name: '',
  phone: '',
  product: 'General Enquiry',
  city: '',
  message: '',
};

export const ContactSection: React.FC = () => {
  const [values, setValues] = useState<EnquiryFormValues>(INITIAL_FORM_VALUES);
  const [errors, setErrors] = useState<EnquiryFormErrors>({});
  const [submittedEnquiry, setSubmittedEnquiry] = useState<{
    values: EnquiryFormValues;
    whatsappUrl: string;
  } | null>(null);

  const directWhatsAppUrl = buildWhatsAppUrl(
    'Hello Vaayu Nest Naturals (VNN), I have a question about your products and ordering.'
  );

  const handleFieldChange = (
    field: keyof EnquiryFormValues,
    value: string
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field as keyof EnquiryFormErrors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateEnquiryForm(values);

    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    const cleanedValues: EnquiryFormValues = {
      name: values.name.trim(),
      phone: validation.normalizedPhone,
      product: values.product,
      city: values.city.trim(),
      message: values.message.trim(),
    };

    setErrors({});
    setSubmittedEnquiry({
      values: cleanedValues,
      whatsappUrl: buildContactEnquiryWhatsAppUrl(cleanedValues),
    });
  };

  const handleReset = () => {
    setValues(INITIAL_FORM_VALUES);
    setErrors({});
    setSubmittedEnquiry(null);
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-14 sm:py-20 bg-[#FAF6EC] border-t border-[#E5DAC4]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <p className="text-xs font-semibold tracking-[0.16em] text-[#8A6820] mb-2">
            Direct Support &amp; Ordering
          </p>
          <h2
            id="contact-heading"
            className="font-display text-3xl sm:text-4xl font-bold text-[#0F3B26] text-balance"
          >
            Get in Touch
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#465A4E]">
            Have a question or want to place an order? Connect directly on WhatsApp,
            call our Delhi team, or send an enquiry below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left Direct Channels Column */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-[#FFFDF8] border border-[#E5DAC4] rounded-2xl p-6 sm:p-7">
              <h3 className="font-display text-xl font-bold text-[#0F3B26]">
                Order &amp; Enquiry Channels
              </h3>
              <p className="mt-2 text-sm text-[#4B5F53] leading-relaxed">
                WhatsApp is our fastest way to share current product details, answer
                questions, and confirm Pan India dispatch.
              </p>

              <div className="mt-6 space-y-3">
                <a
                  href={directWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[48px] px-5 py-3 rounded-full bg-[#13442A] text-[#FAF6EC] text-sm sm:text-[15px] font-semibold flex items-center justify-center gap-2.5 hover:bg-[#0D311E] transition-colors shadow-xs"
                >
                  <WhatsAppIcon className="w-5 h-5 text-[#E4BD5A] shrink-0" />
                  <span>Chat on WhatsApp</span>
                </a>

                <a
                  href={BRAND_INFO.phoneHref}
                  className="w-full min-h-[48px] px-5 py-3 rounded-full bg-[#FAF6EC] border border-[#13442A] text-[#13442A] text-sm sm:text-[15px] font-semibold flex items-center justify-center gap-2.5 hover:bg-[#EFE6D2] transition-colors"
                >
                  <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span className="tabular-nums">Call: {BRAND_INFO.phoneDisplay}</span>
                </a>

                <a
                  href={BRAND_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[48px] px-5 py-3 rounded-full bg-[#FAF6EC] border border-[#D8C8A8] text-[#2A3F33] text-sm font-semibold flex items-center justify-center gap-2.5 hover:border-[#8A6820] hover:text-[#0F3B26] transition-colors"
                >
                  <Instagram className="w-4 h-4 text-[#8A6820] shrink-0" aria-hidden="true" />
                  <span className="truncate">Instagram: {BRAND_INFO.instagramHandle}</span>
                </a>
              </div>

              <div className="mt-6 pt-5 border-t border-[#EFE6D4] flex items-start gap-3 text-sm text-[#42554A]">
                <MapPin className="w-5 h-5 text-[#185735] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#0F3B26]">{BRAND_INFO.location}</p>
                  <p className="text-xs text-[#5A6D61] mt-0.5">
                    {BRAND_INFO.deliveryCoverage} delivery coordinated directly upon
                    enquiry confirmation.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Validated Contact & Enquiry Form */}
          <div className="lg:col-span-7 bg-[#FFFDF8] border border-[#E5DAC4] rounded-2xl p-6 sm:p-8">
            {submittedEnquiry ? (
              <div
                data-testid="enquiry-confirmation"
                className="py-4 text-left space-y-5"
              >
                <div className="flex items-start gap-3">
                  <div className="w-11 h-11 rounded-full bg-[#E8F3EC] text-[#13442A] flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-2xl font-bold text-[#0F3B26]">
                      Enquiry Ready to Send
                    </h3>
                    <p className="mt-1 text-sm text-[#465A4E]">
                      Thank you, {submittedEnquiry.values.name}. Your enquiry summary is
                      prepared below—tap the button to send it directly to Vaayu Nest
                      Naturals on WhatsApp, or call us at {BRAND_INFO.phoneDisplay}.
                    </p>
                  </div>
                </div>

                <dl className="bg-[#FAF6EC] border border-[#E6DAC3] rounded-xl p-4 sm:p-5 divide-y divide-[#EAE0CB] text-sm">
                  <div className="py-2 flex justify-between gap-4">
                    <dt className="font-semibold text-[#2A3F33]">Name</dt>
                    <dd className="text-[#42554A] text-right">{submittedEnquiry.values.name}</dd>
                  </div>
                  <div className="py-2 flex justify-between gap-4">
                    <dt className="font-semibold text-[#2A3F33]">Mobile</dt>
                    <dd className="text-[#42554A] tabular-nums text-right">
                      {submittedEnquiry.values.phone}
                    </dd>
                  </div>
                  <div className="py-2 flex justify-between gap-4">
                    <dt className="font-semibold text-[#2A3F33]">Product</dt>
                    <dd className="text-[#42554A] text-right">
                      {submittedEnquiry.values.product}
                    </dd>
                  </div>
                  {submittedEnquiry.values.city && (
                    <div className="py-2 flex justify-between gap-4">
                      <dt className="font-semibold text-[#2A3F33]">City / State</dt>
                      <dd className="text-[#42554A] text-right">
                        {submittedEnquiry.values.city}
                      </dd>
                    </div>
                  )}
                  <div className="py-2 flex flex-col gap-1">
                    <dt className="font-semibold text-[#2A3F33]">Message</dt>
                    <dd className="text-[#42554A]">{submittedEnquiry.values.message}</dd>
                  </div>
                </dl>

                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href={submittedEnquiry.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 min-h-[48px] px-6 py-3 rounded-full bg-[#13442A] text-[#FAF6EC] text-sm font-semibold inline-flex items-center justify-center gap-2 hover:bg-[#0D311E] transition-colors whitespace-nowrap"
                  >
                    <WhatsAppIcon className="w-4 h-4 text-[#E4BD5A] shrink-0" />
                    <span>Send Enquiry on WhatsApp</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="min-h-[48px] px-5 py-3 rounded-full bg-[#FAF6EC] border border-[#D8C8A8] text-[#2A3F33] text-sm font-semibold inline-flex items-center justify-center gap-2 hover:bg-[#EFE6D2] transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>New Enquiry</span>
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div>
                  <h3 className="font-display text-xl font-bold text-[#0F3B26]">
                    Send an Enquiry
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-[#54675B]">
                    Fill in your details below and we will prepare your enquiry for
                    instant WhatsApp submission.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="enquiry-name"
                      className="block text-sm font-semibold text-[#24392D] mb-1.5"
                    >
                      Your Name <span className="text-[#9E2A2B]">*</span>
                    </label>
                    <input
                      id="enquiry-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={values.name}
                      onChange={(e) => handleFieldChange('name', e.target.value)}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'enquiry-name-error' : undefined}
                      placeholder="Enter your full name"
                      className={`w-full min-h-[46px] px-4 py-2.5 rounded-xl bg-[#FAF6EC] border text-sm text-[#162B1F] placeholder:text-[#738379] focus:outline-none focus:ring-2 ${
                        errors.name
                          ? 'border-[#B42318] focus:border-[#B42318] focus:ring-[#B42318]/15'
                          : 'border-[#DDD0B6] focus:border-[#13442A] focus:ring-[#13442A]/15'
                      }`}
                    />
                    {errors.name && (
                      <p
                        id="enquiry-name-error"
                        role="alert"
                        className="mt-1.5 text-xs font-medium text-[#B42318]"
                      >
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-phone"
                      className="block text-sm font-semibold text-[#24392D] mb-1.5"
                    >
                      Your Mobile Number <span className="text-[#9E2A2B]">*</span>
                    </label>
                    <input
                      id="enquiry-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      inputMode="tel"
                      value={values.phone}
                      onChange={(e) => handleFieldChange('phone', e.target.value)}
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'enquiry-phone-error' : undefined}
                      placeholder="10-digit mobile number"
                      className={`w-full min-h-[46px] px-4 py-2.5 rounded-xl bg-[#FAF6EC] border text-sm text-[#162B1F] placeholder:text-[#738379] focus:outline-none focus:ring-2 ${
                        errors.phone
                          ? 'border-[#B42318] focus:border-[#B42318] focus:ring-[#B42318]/15'
                          : 'border-[#DDD0B6] focus:border-[#13442A] focus:ring-[#13442A]/15'
                      }`}
                    />
                    {errors.phone && (
                      <p
                        id="enquiry-phone-error"
                        role="alert"
                        className="mt-1.5 text-xs font-medium text-[#B42318]"
                      >
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="enquiry-product"
                      className="block text-sm font-semibold text-[#24392D] mb-1.5"
                    >
                      Product of Interest
                    </label>
                    <select
                      id="enquiry-product"
                      name="product"
                      value={values.product}
                      onChange={(e) => handleFieldChange('product', e.target.value)}
                      className="w-full min-h-[46px] px-4 py-2.5 rounded-xl bg-[#FAF6EC] border border-[#DDD0B6] text-sm text-[#162B1F] focus:outline-none focus:border-[#13442A] focus:ring-2 focus:ring-[#13442A]/15"
                    >
                      <option value="General Enquiry">General Enquiry</option>
                      {PRODUCTS.map((product) => (
                        <option key={product.id} value={product.name}>
                          {product.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-city"
                      className="block text-sm font-semibold text-[#24392D] mb-1.5"
                    >
                      City / State <span className="text-xs font-normal text-[#68796E]">(Optional)</span>
                    </label>
                    <input
                      id="enquiry-city"
                      name="city"
                      type="text"
                      autoComplete="address-level2"
                      value={values.city}
                      onChange={(e) => handleFieldChange('city', e.target.value)}
                      placeholder="e.g., Delhi, Pune, Bengaluru"
                      className="w-full min-h-[46px] px-4 py-2.5 rounded-xl bg-[#FAF6EC] border border-[#DDD0B6] text-sm text-[#162B1F] placeholder:text-[#738379] focus:outline-none focus:border-[#13442A] focus:ring-2 focus:ring-[#13442A]/15"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="enquiry-message"
                    className="block text-sm font-semibold text-[#24392D] mb-1.5"
                  >
                    Your Message <span className="text-[#9E2A2B]">*</span>
                  </label>
                  <textarea
                    id="enquiry-message"
                    name="message"
                    rows={4}
                    value={values.message}
                    onChange={(e) => handleFieldChange('message', e.target.value)}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'enquiry-message-error' : undefined}
                    placeholder="Ask about product details, pack options, or Pan India delivery..."
                    className={`w-full px-4 py-3 rounded-xl bg-[#FAF6EC] border text-sm text-[#162B1F] placeholder:text-[#738379] focus:outline-none focus:ring-2 resize-y ${
                      errors.message
                        ? 'border-[#B42318] focus:border-[#B42318] focus:ring-[#B42318]/15'
                        : 'border-[#DDD0B6] focus:border-[#13442A] focus:ring-[#13442A]/15'
                    }`}
                  />
                  {errors.message && (
                    <p
                      id="enquiry-message-error"
                      role="alert"
                      className="mt-1.5 text-xs font-medium text-[#B42318]"
                    >
                      {errors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full min-h-[48px] px-6 py-3 rounded-full bg-[#13442A] text-[#FAF6EC] text-sm sm:text-[15px] font-semibold inline-flex items-center justify-center gap-2 hover:bg-[#0D311E] active:scale-[0.99] transition-all cursor-pointer shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#CFA037]"
                >
                  <Send className="w-4 h-4 text-[#E4BD5A] shrink-0" aria-hidden="true" />
                  <span>Send Enquiry</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
