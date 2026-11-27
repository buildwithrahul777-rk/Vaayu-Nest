import { BRAND_INFO, type Product, type ProductCategory } from '../data/catalog';

export interface EnquiryFormValues {
  name: string;
  phone: string;
  product: string;
  city: string;
  message: string;
}

export interface EnquiryFormErrors {
  name?: string;
  phone?: string;
  message?: string;
}

export interface EnquiryValidationResult {
  isValid: boolean;
  errors: EnquiryFormErrors;
  normalizedPhone: string;
}

export type ProductCategoryFilter = 'All' | ProductCategory;

/**
 * Strips spaces, dashes, parentheses, and leading +91/91/0 prefixes
 * to normalize an Indian 10-digit mobile number.
 */
export function normalizeIndianPhone(rawPhone: string): string {
  const digitsOnly = rawPhone.replace(/\D/g, '');
  if (digitsOnly.length === 12 && digitsOnly.startsWith('91')) {
    return digitsOnly.slice(2);
  }
  if (digitsOnly.length === 11 && digitsOnly.startsWith('0')) {
    return digitsOnly.slice(1);
  }
  return digitsOnly;
}

/**
 * Strictly validates contact/enquiry form fields without ever bypassing
 * required inputs.
 */
export function validateEnquiryForm(values: EnquiryFormValues): EnquiryValidationResult {
  const errors: EnquiryFormErrors = {};
  const trimmedName = values.name.trim();
  const normalizedPhone = normalizeIndianPhone(values.phone);
  const trimmedMessage = values.message.trim();

  if (trimmedName.length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  }

  if (!/^[6-9]\d{9}$/.test(normalizedPhone)) {
    errors.phone = 'Please enter a valid 10-digit Indian mobile number.';
  }

  if (trimmedMessage.length < 5) {
    errors.message = 'Please enter a brief enquiry message (at least 5 characters).';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    normalizedPhone,
  };
}

/**
 * Builds a properly URL-encoded WhatsApp deep link for Vaayu Nest Naturals.
 */
export function buildWhatsAppUrl(message: string): string {
  const cleanMessage = message.trim();
  if (!cleanMessage) {
    return BRAND_INFO.whatsappBaseUrl;
  }
  return `${BRAND_INFO.whatsappBaseUrl}?text=${encodeURIComponent(cleanMessage)}`;
}

/**
 * Builds a pre-filled WhatsApp enquiry URL for a specific VNN product.
 */
export function buildProductWhatsAppUrl(productName: string, extraNote?: string): string {
  const lines = [
    `Hello Vaayu Nest Naturals (VNN),`,
    `I would like to enquire about ${productName}.`,
    `Please share product details, pricing, and Pan India delivery availability.`,
  ];

  if (extraNote && extraNote.trim().length > 0) {
    lines.push(`Additional note: ${extraNote.trim()}`);
  }

  return buildWhatsAppUrl(lines.join('\n'));
}

/**
 * Builds a pre-filled WhatsApp enquiry URL from a validated contact form submission.
 */
export function buildContactEnquiryWhatsAppUrl(values: EnquiryFormValues): string {
  const normalizedPhone = normalizeIndianPhone(values.phone);
  const lines = [
    `Hello Vaayu Nest Naturals (VNN),`,
    `Name: ${values.name.trim()}`,
    `Mobile: ${normalizedPhone || values.phone.trim()}`,
    `Product: ${values.product || 'General Enquiry'}`,
  ];

  if (values.city.trim()) {
    lines.push(`City / State: ${values.city.trim()}`);
  }

  lines.push(`Message: ${values.message.trim()}`);

  return buildWhatsAppUrl(lines.join('\n'));
}

/**
 * Filters products by category tab and optional search query.
 */
export function filterProducts(
  products: Product[],
  category: ProductCategoryFilter,
  searchQuery: string
): Product[] {
  const query = searchQuery.trim().toLowerCase();

  return products.filter((product) => {
    const matchesCategory = category === 'All' || product.category === category;
    if (!matchesCategory) {
      return false;
    }
    if (!query) {
      return true;
    }
    const searchable = `${product.name} ${product.category} ${product.shortDescription}`.toLowerCase();
    return searchable.includes(query);
  });
}

/**
 * Finds a product by its URL slug.
 */
export function getProductBySlug(products: Product[], slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}
