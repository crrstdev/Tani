import assert from 'node:assert/strict';
import test from 'node:test';
import { calculatePackagePrice, formatRupiah } from './catalog';
import {
  buildWhatsAppInquiryMessage,
  buildWhatsAppUrl,
  calculateOrderTotal,
  sanitizePhoneNumber,
} from './order';

test('formatRupiah formats Indonesian currency accurately', () => {
  assert.equal(formatRupiah(16500), 'Rp16.500');
  assert.equal(formatRupiah(82500), 'Rp82.500');
});

test('calculatePackagePrice multiplies per-kg estimate by pack weight', () => {
  assert.equal(calculatePackagePrice(16500, 5), 82500);
  assert.equal(calculatePackagePrice(16500, 10), 165000);
});

test('calculateOrderTotal multiplies per-bag estimate by quantity', () => {
  assert.equal(calculateOrderTotal(16500, 5, 2), 165000);
});

test('sanitizePhoneNumber normalizes Indonesian local prefix 0 to 62', () => {
  assert.equal(sanitizePhoneNumber('085190861712'), '6285190861712');
});

test('buildWhatsAppInquiryMessage formats Beras Medium ID inquiry accurately', () => {
  const msg = buildWhatsAppInquiryMessage({
    productName: 'Beras Medium',
    weightKg: 5,
    quantityBags: 2,
    pricePerKg: 16500,
    priceType: 'market_estimate',
    region: 'Kota Malang',
    locale: 'id',
  });
  assert.ok(msg.includes('Beras Medium'));
  assert.ok(msg.includes('5 Kg'));
  assert.ok(msg.includes('Kota Malang'));
  assert.ok(msg.includes('Estimasi Harga'));
});

test('buildWhatsAppUrl builds valid wa.me link with official number', () => {
  const url = buildWhatsAppUrl('085190861712', 'Halo TaniBeras');
  assert.ok(url.startsWith('https://wa.me/6285190861712?text='));
});
