import test from 'node:test';
import assert from 'node:assert/strict';
import { PRODUCTS, BRAND_INFO } from '../data/catalog';
import {
  normalizeIndianPhone,
  validateEnquiryForm,
  buildWhatsAppUrl,
  buildProductWhatsAppUrl,
  buildContactEnquiryWhatsAppUrl,
  filterProducts,
  getProductBySlug,
} from './enquiry';

test('normalizeIndianPhone handles +91, 0 prefix, spaces, and 10-digit numbers', () => {
  assert.equal(normalizeIndianPhone('+91 72900 74053'), '7290074053');
  assert.equal(normalizeIndianPhone('09876543210'), '9876543210');
  assert.equal(normalizeIndianPhone('98765-43210'), '9876543210');
});

test('validateEnquiryForm rejects empty or invalid inputs', () => {
  const emptyResult = validateEnquiryForm({
    name: '   ',
    phone: '',
    product: 'General Enquiry',
    city: '',
    message: 'hi',
  });

  assert.equal(emptyResult.isValid, false);
  assert.ok(emptyResult.errors.name);
  assert.ok(emptyResult.errors.phone);
  assert.ok(emptyResult.errors.message);

  const invalidPhone = validateEnquiryForm({
    name: 'Priya Verma',
    phone: '1234567890',
    product: 'Ayurvedic Shilajit',
    city: 'Delhi',
    message: 'Please share details.',
  });
  assert.equal(invalidPhone.isValid, false);
  assert.ok(invalidPhone.errors.phone);
  assert.equal(invalidPhone.errors.name, undefined);
  assert.equal(invalidPhone.errors.message, undefined);
});

test('validateEnquiryForm accepts valid Indian enquiry submission', () => {
  const validResult = validateEnquiryForm({
    name: 'Aarav Sharma',
    phone: '+91 98765 43210',
    product: 'Ayurvedic Shilajit',
    city: 'New Delhi',
    message: 'Please share pack details and delivery availability.',
  });

  assert.equal(validResult.isValid, true);
  assert.deepEqual(validResult.errors, {});
  assert.equal(validResult.normalizedPhone, '9876543210');
});

test('buildWhatsAppUrl and product enquiry links use official VNN WhatsApp URL', () => {
  assert.equal(buildWhatsAppUrl(''), BRAND_INFO.whatsappBaseUrl);

  const productLink = buildProductWhatsAppUrl('Ayurvedic Shilajit', 'Delhi delivery');
  assert.ok(productLink.startsWith('https://wa.me/917290074053?text='));
  const decoded = decodeURIComponent(productLink.split('?text=')[1]);
  assert.ok(decoded.includes('Ayurvedic Shilajit'));
  assert.ok(decoded.includes('Delhi delivery'));
});

test('buildContactEnquiryWhatsAppUrl includes customer form details', () => {
  const link = buildContactEnquiryWhatsAppUrl({
    name: 'Rohan Mehta',
    phone: '+91 98111 22334',
    product: 'Energy 365 Capsules',
    city: 'Jaipur',
    message: 'Interested in ordering for home delivery.',
  });

  assert.ok(link.startsWith('https://wa.me/917290074053?text='));
  const decoded = decodeURIComponent(link.split('?text=')[1]);
  assert.ok(decoded.includes('Rohan Mehta'));
  assert.ok(decoded.includes('9811122334'));
  assert.ok(decoded.includes('Energy 365 Capsules'));
  assert.ok(decoded.includes('Jaipur'));
});

test('catalog filtering and slug lookup return accurate results', () => {
  assert.equal(PRODUCTS.length, 4);
  assert.equal(filterProducts(PRODUCTS, 'All', '').length, 4);
  assert.equal(filterProducts(PRODUCTS, 'Shilajit Range', '').length, 2);
  assert.equal(filterProducts(PRODUCTS, 'Daily Energy', '').length, 1);
  assert.equal(filterProducts(PRODUCTS, 'Pain Relief Range', '').length, 1);
  assert.equal(filterProducts(PRODUCTS, 'All', 'powergesic').length, 1);

  assert.equal(getProductBySlug(PRODUCTS, 'shilajit-capsules')?.name, 'Shilajit Capsules');
  assert.equal(getProductBySlug(PRODUCTS, 'non-existent'), undefined);
});
