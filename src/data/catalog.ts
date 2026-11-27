export interface BrandInfo {
  name: string;
  shortName: string;
  wordmarkTop: string;
  wordmarkMiddle: string;
  wordmarkBottom: string;
  tagline: string;
  heroDescription: string;
  phoneDisplay: string;
  phoneHref: string;
  whatsappBaseUrl: string;
  instagramUrl: string;
  instagramHandle: string;
  location: string;
  deliveryCoverage: string;
}

export type ProductCategory = 'Shilajit Range' | 'Daily Energy' | 'Pain Relief Range';

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  shortDescription: string;
  overviewDescription: string;
  lifestyleContext: string;
  image: string;
  imageAlt: string;
  /**
   * Editable unverified product metadata.
   * Keep as null until verified brand specifications are provided;
   * never invent prices, ingredients, certifications, or medical claims.
   */
  editableInfo: {
    priceLabel: string | null;
    packSize: string | null;
    ingredientsSummary: string | null;
    usageDirections: string | null;
    qualityDocumentation: string | null;
  };
}

export interface WhyChooseUsItem {
  id: string;
  title: string;
  description: string;
  iconKey: 'wellness' | 'quality' | 'support' | 'delivery';
}

export interface LegalSection {
  heading: string;
  body: string[];
}

export const BRAND_INFO: BrandInfo = {
  name: 'Vaayu Nest Naturals Ayurvedic',
  shortName: 'VNN',
  wordmarkTop: 'Vaayu Nest',
  wordmarkMiddle: 'NATURALS',
  wordmarkBottom: 'AYURVEDIC',
  tagline: 'Ancient Ayurveda. A Healthier Tomorrow.',
  heroDescription: 'Explore Ayurvedic wellness products for your everyday lifestyle.',
  phoneDisplay: '7290074053',
  phoneHref: 'tel:+917290074053',
  whatsappBaseUrl: 'https://wa.me/917290074053',
  instagramUrl: 'https://www.instagram.com/vaayu_nest_naturals_ayurvedic/',
  instagramHandle: '@vaayu_nest_naturals_ayurvedic',
  location: 'Delhi, India',
  deliveryCoverage: 'Pan India',
};

export const HERO_MEDIA = {
  image: '/src/assets/images/hero_himalayan_shilajit_1795779880612.jpg',
  alt: 'Vaayu Nest Naturals Ayurvedic Shilajit jar resting on a mossy stone beside a Himalayan mountain stream',
};

export const ABOUT_MEDIA = {
  image: '/src/assets/images/about_ayurveda_mortar_1795779878976.jpg',
  alt: 'Hand-carved wooden mortar and pestle with fresh green Ayurvedic herbs and turmeric roots',
};

export const DELIVERY_MEDIA = {
  image: '/src/assets/images/banner_pan_india_delivery_1795779886852.jpg',
  alt: 'Vaayu Nest Naturals eco-friendly kraft delivery parcel box ready for Pan India dispatch',
};

export const WHY_CHOOSE_US: WhyChooseUsItem[] = [
  {
    id: 'ayurvedic-wellness',
    title: 'Ayurvedic Inspired Wellness',
    description:
      'Traditional Ayurvedic lifestyle products curated for everyday balance.',
    iconKey: 'wellness',
  },
  {
    id: 'product-quality-info',
    title: 'Assured Product Quality',
    description:
      'Verified pack details and clear product guidance shared before ordering.',
    iconKey: 'quality',
  },
  {
    id: 'customer-support',
    title: 'Dedicated Customer Support',
    description:
      'Direct WhatsApp and phone assistance from our Delhi support team.',
    iconKey: 'support',
  },
  {
    id: 'pan-india-delivery',
    title: 'Pan India Delivery',
    description:
      'Reliable doorstep dispatch from Delhi to cities and towns across India.',
    iconKey: 'delivery',
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'ayurvedic-shilajit',
    slug: 'ayurvedic-shilajit',
    name: 'Ayurvedic Shilajit',
    category: 'Shilajit Range',
    shortDescription: 'Traditional Ayurvedic wellness product crafted for everyday lifestyle balance.',
    overviewDescription:
      'Vaayu Nest Naturals Ayurvedic Shilajit is presented in a protective dark glass jar for customers seeking traditional Ayurvedic-inspired daily wellness.',
    lifestyleContext:
      'Designed as part of an intentional daily wellness routine. Contact our team on WhatsApp or phone for current pack availability, label details, and ordering assistance.',
    image: '/src/assets/images/product_ayurvedic_shilajit_1795779882114.jpg',
    imageAlt: 'Vaayu Nest Naturals Ayurvedic Shilajit glass jar on a cream stone pedestal with fresh green leaves',
    editableInfo: {
      priceLabel: null,
      packSize: null,
      ingredientsSummary: null,
      usageDirections: null,
      qualityDocumentation: null,
    },
  },
  {
    id: 'shilajit-capsules',
    slug: 'shilajit-capsules',
    name: 'Shilajit Capsules',
    category: 'Shilajit Range',
    shortDescription: 'Convenient capsule format crafted for simple everyday wellness routines.',
    overviewDescription:
      'VNN Ayurvedic Shilajit Capsules offer a travel-friendly capsule presentation packaged in an amber bottle for easy inclusion in daily schedules.',
    lifestyleContext:
      'Ideal for customers who prefer a straightforward capsule format over resin jars. Reach out via WhatsApp for verified pack details, pricing, and delivery timelines across India.',
    image: '/src/assets/images/product_shilajit_capsules_1795779886812.jpg',
    imageAlt: 'VNN Ayurvedic Shilajit Capsules amber bottle with capsules on a cream stone surface',
    editableInfo: {
      priceLabel: null,
      packSize: null,
      ingredientsSummary: null,
      usageDirections: null,
      qualityDocumentation: null,
    },
  },
  {
    id: 'energy-365-capsules',
    slug: 'energy-365-capsules',
    name: 'Energy 365 Capsules',
    category: 'Daily Energy',
    shortDescription: 'Ayurvedic lifestyle capsules designed to accompany active daily routines.',
    overviewDescription:
      'VNN Ayurvedic Energy 365 Capsules are crafted for individuals looking to support an active, disciplined everyday lifestyle with a convenient capsule format.',
    lifestyleContext:
      'Connect with Vaayu Nest Naturals on WhatsApp or by phone to receive complete product label details, current pricing, and Pan India dispatch information.',
    image: '/src/assets/images/product_energy_365_1795779888697.jpg',
    imageAlt: 'VNN Ayurvedic Energy 365 Capsules bottle on a warm ivory pedestal with botanical leaves',
    editableInfo: {
      priceLabel: null,
      packSize: null,
      ingredientsSummary: null,
      usageDirections: null,
      qualityDocumentation: null,
    },
  },
  {
    id: 'powergesic-products',
    slug: 'powergesic-products',
    name: 'Powergesic Products',
    category: 'Pain Relief Range',
    shortDescription: 'Curated comfort range supporting active, comfortable everyday living.',
    overviewDescription:
      'Powergesic Products available through Vaayu Nest Naturals are offered in convenient retail packaging for customers seeking topical comfort options for busy daily routines.',
    lifestyleContext:
      'Please enquire directly on WhatsApp or call our Delhi support desk for full packaging details, usage guidance as printed on the pack, availability, and Pan India delivery.',
    image: '/src/assets/images/product_powergesic_1795779890437.jpg',
    imageAlt: 'Powergesic retail box photographed on a warm cream surface with subtle green leaves',
    editableInfo: {
      priceLabel: null,
      packSize: null,
      ingredientsSummary: null,
      usageDirections: null,
      qualityDocumentation: null,
    },
  },
];

export const PRODUCT_CATEGORIES: Array<'All' | ProductCategory> = [
  'All',
  'Shilajit Range',
  'Daily Energy',
  'Pain Relief Range',
];

export const PRIVACY_POLICY_SECTIONS: LegalSection[] = [
  {
    heading: 'Information You Share With Us',
    body: [
      'When you submit an enquiry through our contact form, message Vaayu Nest Naturals Ayurvedic (VNN) on WhatsApp, or call us at 7290074053, you may share your name, mobile number, city or delivery address, and product enquiry details.',
      'This website does not collect online payment card details or process automated checkout payments. All orders and delivery details are confirmed directly with our customer support team.',
    ],
  },
  {
    heading: 'How We Use Your Information',
    body: [
      'Information you provide is used solely to respond to your product questions, share verified product and pricing details, coordinate Pan India delivery from Delhi, and provide customer support.',
      'We do not sell, rent, or trade your personal contact details to third parties.',
    ],
  },
  {
    heading: 'Third-Party Communication Channels',
    body: [
      'When you choose to continue a conversation on WhatsApp or visit our Instagram page, your interactions on those platforms are governed by their respective privacy policies.',
    ],
  },
  {
    heading: 'Contact for Privacy Questions',
    body: [
      'For any questions regarding your enquiry details or to request updates to information you have shared with us, please call 7290074053 or message us via our official WhatsApp number.',
    ],
  },
];

export const TERMS_SECTIONS: LegalSection[] = [
  {
    heading: 'General Information & Website Use',
    body: [
      'This website is operated by Vaayu Nest Naturals Ayurvedic (VNN), based in Delhi, India, to showcase our wellness product range and connect customers directly with our support team for enquiries.',
      'Product images shown on this website are for illustrative presentation. Packaging appearance and verified product label details are confirmed at the time of enquiry.',
    ],
  },
  {
    heading: 'Enquiries & Order Confirmation',
    body: [
      'Orders are coordinated directly through WhatsApp (https://wa.me/917290074053) or phone (7290074053). Submitting an enquiry on this website does not create a binding purchase contract until pricing, availability, and dispatch details are confirmed directly with our team.',
    ],
  },
  {
    heading: 'Pan India Delivery',
    body: [
      'We coordinate Pan India delivery from Delhi, India. Estimated dispatch schedules, applicable delivery charges (if any), and tracking details are shared directly upon order confirmation.',
    ],
  },
  {
    heading: 'Wellness & Responsible Use Notice',
    body: [
      'Information presented on this website is intended for general lifestyle awareness and product discovery only and is not a substitute for professional medical advice, diagnosis, or treatment. Always read the physical product packaging carefully and consult a qualified healthcare professional if you have specific health conditions or questions.',
    ],
  },
];
