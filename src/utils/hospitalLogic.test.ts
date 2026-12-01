import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEPARTMENTS,
  GALLERY_PHOTOS,
  HOSPITAL_INFO,
  PHONE_LINES,
} from '../data/hospital';
import {
  buildOpenStreetMapEmbedUrl,
  buildTelHref,
  buildWhatsAppHref,
  getDepartmentById,
  getDocumentDirection,
  getNextGalleryIndex,
  getPrevGalleryIndex,
  getPrimaryContactSummary,
  getText,
} from './hospitalLogic';

test('getDocumentDirection returns rtl for Arabic and ltr for English', () => {
  assert.equal(getDocumentDirection('ar'), 'rtl');
  assert.equal(getDocumentDirection('en'), 'ltr');
});

test('getText resolves localized copy accurately', () => {
  assert.equal(
    getText(HOSPITAL_INFO.name, 'ar'),
    'مستشفى العين والأنف التخصصي'
  );
  assert.equal(
    getText(HOSPITAL_INFO.name, 'en'),
    'Eye & Nose Specialized Hospital'
  );
});

test('buildTelHref strips formatting spaces cleanly', () => {
  assert.equal(buildTelHref('+967 780 907 717'), 'tel:+967780907717');
  assert.equal(buildTelHref('01 601716'), 'tel:01601716');
});

test('buildWhatsAppHref produces valid wa.me URL for 780907717', () => {
  const arUrl = buildWhatsAppHref('+967780907717', 'ar');
  const enUrl = buildWhatsAppHref('+967780907717', 'en');
  assert.ok(arUrl.startsWith('https://wa.me/967780907717?text='));
  assert.ok(enUrl.startsWith('https://wa.me/967780907717?text='));
  assert.notEqual(arUrl, enUrl);
});

test('verified departments include all 5 published specialties', () => {
  assert.equal(DEPARTMENTS.length, 5);
  assert.equal(getDepartmentById('ent').id, 'ent');
  assert.equal(getDepartmentById('unknown-id').id, DEPARTMENTS[0].id);
});

test('gallery circular navigation wraps forward and backward safely', () => {
  const total = GALLERY_PHOTOS.length;
  assert.equal(total, 3);
  assert.equal(getNextGalleryIndex(0, total), 1);
  assert.equal(getNextGalleryIndex(total - 1, total), 0);
  assert.equal(getPrevGalleryIndex(0, total), total - 1);
  assert.equal(getPrevGalleryIndex(2, total), 1);
});

test('buildOpenStreetMapEmbedUrl centers on verified Sanaa coordinates', () => {
  const url = buildOpenStreetMapEmbedUrl(
    HOSPITAL_INFO.coordinates.lat,
    HOSPITAL_INFO.coordinates.lng
  );
  assert.ok(url.includes('marker=15.2880143%2C44.2418844'));
});

test('primary contact summary uses verified published phone numbers', () => {
  const summary = getPrimaryContactSummary();
  assert.equal(summary.mobileTel, 'tel:+967780907717');
  assert.equal(summary.landlineTel, 'tel:+9671601716');
  assert.ok(PHONE_LINES.some((p) => p.display === '780907717'));
  assert.ok(PHONE_LINES.some((p) => p.display === '01 601716'));
});
