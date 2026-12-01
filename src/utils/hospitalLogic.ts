import {
  DEPARTMENTS,
  GALLERY_PHOTOS,
  HOSPITAL_INFO,
  PHONE_LINES,
  type DepartmentItem,
  type Language,
  type LocalizedText,
} from '../data/hospital';

export function getText(text: LocalizedText, lang: Language): string {
  return lang === 'ar' ? text.ar : text.en;
}

export function getDocumentDirection(lang: Language): 'rtl' | 'ltr' {
  return lang === 'ar' ? 'rtl' : 'ltr';
}

export function buildTelHref(dialNumber: string): string {
  const cleaned = dialNumber.replace(/[^\d+]/g, '');
  return `tel:${cleaned}`;
}

export function buildWhatsAppHref(
  dialNumber: string,
  lang: Language
): string {
  const digits = dialNumber.replace(/\D/g, '');
  const message =
    lang === 'ar'
      ? 'السلام عليكم، أود الاستفسار من مستشفى العين والأنف التخصصي.'
      : 'Hello, I would like to inquire with Eye & Nose Specialized Hospital (ENH).';
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function buildOpenStreetMapEmbedUrl(lat: number, lng: number): string {
  const deltaLng = 0.0055;
  const deltaLat = 0.0038;
  const bbox = [
    (lng - deltaLng).toFixed(6),
    (lat - deltaLat).toFixed(6),
    (lng + deltaLng).toFixed(6),
    (lat + deltaLat).toFixed(6),
  ].join('%2C');
  return `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat}%2C${lng}`;
}

export function getDepartmentById(id: string): DepartmentItem {
  return DEPARTMENTS.find((d) => d.id === id) ?? DEPARTMENTS[0];
}

export function getNextGalleryIndex(current: number, total: number): number {
  if (total <= 0) return 0;
  return (current + 1) % total;
}

export function getPrevGalleryIndex(current: number, total: number): number {
  if (total <= 0) return 0;
  return (current - 1 + total) % total;
}

export function getPrimaryContactSummary() {
  const primaryMobile = PHONE_LINES.find((p) => p.hasWhatsApp);
  const primaryLandline = PHONE_LINES.find((p) => p.id === 'landline-primary');
  return {
    hospitalName: HOSPITAL_INFO.name,
    whatsappHref: buildWhatsAppHref(
      primaryMobile?.dial ?? '+967780907717',
      'ar'
    ),
    mobileTel: buildTelHref(primaryMobile?.dial ?? '+967780907717'),
    landlineTel: buildTelHref(primaryLandline?.dial ?? '+9671601716'),
    galleryCount: GALLERY_PHOTOS.length,
    departmentsCount: DEPARTMENTS.length,
  };
}
