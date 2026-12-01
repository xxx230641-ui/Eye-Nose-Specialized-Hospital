import {
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from 'lucide-react';
import { motion } from 'motion/react';
import {
  HOSPITAL_INFO,
  PHONE_LINES,
  WORKING_HOURS,
  type Language,
} from '../data/hospital';
import {
  buildOpenStreetMapEmbedUrl,
  buildTelHref,
  buildWhatsAppHref,
  getText,
} from '../utils/hospitalLogic';

interface ContactSectionProps {
  lang: Language;
}

export function ContactSection({ lang }: ContactSectionProps) {
  const mapEmbedUrl = buildOpenStreetMapEmbedUrl(
    HOSPITAL_INFO.coordinates.lat,
    HOSPITAL_INFO.coordinates.lng
  );
  const whatsappUrl = buildWhatsAppHref('+967780907717', lang);

  return (
    <section id="contact" className="scroll-mt-16 md:scroll-mt-20 py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl mb-12 md:mb-16"
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="h-0.5 w-8 bg-[#C92E45]" aria-hidden="true" />
            <span className="text-xs sm:text-sm font-semibold text-[#1769AA]">
              {lang === 'ar'
                ? 'التواصل والموقع الجغرافي'
                : 'Contact & Hospital Location'}
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#102B55] leading-tight">
            {lang === 'ar'
              ? 'تواصل مع مستشفى العين والأنف التخصصي'
              : 'Contact Eye & Nose Specialized Hospital'}
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
            {lang === 'ar'
              ? 'نرحب باتصالاتكم واستفساراتكم خلال ساعات العمل المعتمدة عبر الأرقام المباشرة أو بزيارة مبنى المستشفى في شارع تعز بصنعاء.'
              : 'Reach our hospital reception directly by telephone, WhatsApp, email, or by visiting our Sana’a facility during published clinic hours.'}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left / Start Contact Channels & Working Hours */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col gap-6"
          >
            {/* Address & Directions Card */}
            <div className="p-6 sm:p-7 bg-[#F4F7FB] border border-slate-200">
              <div className="flex items-start gap-3.5">
                <MapPin
                  className="w-5 h-5 text-[#C92E45] shrink-0 mt-1"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="text-lg font-bold text-[#102B55]">
                    {lang === 'ar' ? 'عنوان المستشفى' : 'Hospital Address'}
                  </h3>
                  <p className="mt-1.5 text-base font-semibold text-slate-800">
                    {getText(HOSPITAL_INFO.address, lang)}
                  </p>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {getText(HOSPITAL_INFO.directionsNote, lang)}
                  </p>
                  <p
                    className="mt-2 text-xs font-medium text-slate-500 tabular-nums"
                    dir="ltr"
                  >
                    Plus Code: {HOSPITAL_INFO.plusCode} ·{' '}
                    {HOSPITAL_INFO.coordinates.lat},{' '}
                    {HOSPITAL_INFO.coordinates.lng}
                  </p>
                </div>
              </div>

              <div className="mt-5 pt-5 border-t border-slate-200 flex flex-wrap gap-3">
                <a
                  href={HOSPITAL_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#102B55] hover:bg-[#1769AA] text-white text-sm font-semibold px-4 py-2.5 transition-colors min-h-[44px]"
                >
                  <Navigation className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>
                    {lang === 'ar'
                      ? 'الاتجاهات عبر خرائط جوجل'
                      : 'Directions on Google Maps'}
                  </span>
                </a>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#1769AA] hover:bg-[#102B55] text-white text-sm font-semibold px-4 py-2.5 transition-colors min-h-[44px]"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>
                    {lang === 'ar' ? 'واتساب: 780907717' : 'WhatsApp: 780907717'}
                  </span>
                </a>
              </div>
            </div>

            {/* Verified Telephone Numbers */}
            <div className="p-6 sm:p-7 bg-white border border-slate-200">
              <div className="flex items-center gap-2.5 mb-4">
                <Phone className="w-5 h-5 text-[#1769AA]" aria-hidden="true" />
                <h3 className="text-lg font-bold text-[#102B55]">
                  {lang === 'ar'
                    ? 'أرقام الاتصال المعتمدة'
                    : 'Official Telephone Lines'}
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {PHONE_LINES.map((phone) => (
                  <a
                    key={phone.id}
                    href={buildTelHref(phone.dial)}
                    className={`p-3.5 border transition-colors flex flex-col justify-between gap-1 ${
                      phone.isPrimary
                        ? 'bg-[#F4F7FB] border-[#1769AA]/35 hover:border-[#102B55]'
                        : 'bg-white border-slate-200 hover:border-[#1769AA]'
                    }`}
                  >
                    <span className="text-xs font-medium text-slate-600">
                      {getText(phone.label, lang)}
                    </span>
                    <span
                      dir="ltr"
                      className="text-base font-extrabold text-[#102B55] tabular-nums text-start"
                    >
                      {phone.display}
                    </span>
                  </a>
                ))}
              </div>

              <div className="mt-5 pt-5 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-sm">
                <a
                  href={`mailto:${HOSPITAL_INFO.email}`}
                  className="inline-flex items-center gap-2 text-[#102B55] hover:text-[#1769AA] font-semibold"
                >
                  <Mail className="w-4 h-4 text-[#1769AA]" aria-hidden="true" />
                  <span dir="ltr">{HOSPITAL_INFO.email}</span>
                </a>

                <a
                  href={HOSPITAL_INFO.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#1769AA] hover:text-[#102B55] font-semibold"
                >
                  <span>
                    {lang === 'ar'
                      ? 'الصفحة الرسمية على فيسبوك'
                      : 'Official Facebook Page'}
                  </span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Verified Working Hours */}
            <div className="p-6 sm:p-7 bg-white border border-slate-200">
              <div className="flex items-center gap-2.5 mb-4">
                <Clock className="w-5 h-5 text-[#1769AA]" aria-hidden="true" />
                <h3 className="text-lg font-bold text-[#102B55]">
                  {lang === 'ar' ? 'ساعات العمل' : 'Clinic Working Hours'}
                </h3>
              </div>

              <dl className="divide-y divide-slate-100">
                {WORKING_HOURS.map((row) => (
                  <div
                    key={row.days.en}
                    className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-sm"
                  >
                    <dt className="font-semibold text-slate-800">
                      {getText(row.days, lang)}
                    </dt>
                    <dd
                      className={`tabular-nums font-bold ${
                        row.isClosed ? 'text-[#C92E45]' : 'text-[#102B55]'
                      }`}
                    >
                      {getText(row.hours, lang)}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </motion.div>

          {/* Right / End Interactive Location Map */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col border border-slate-200 bg-[#F4F7FB]"
          >
            <div className="px-6 py-4 bg-[#102B55] text-white flex items-center justify-between gap-4">
              <div>
                <h3 className="text-base font-bold">
                  {lang === 'ar'
                    ? 'الموقع على الخريطة — صنعاء، شارع تعز'
                    : 'Hospital Map — Taiz Street, Sana’a'}
                </h3>
                <p className="text-xs text-blue-100 mt-0.5">
                  {lang === 'ar'
                    ? 'مدخل حديقة الحيوان · الإحداثيات المعتمدة'
                    : 'Sana’a Zoo Entrance · Verified Coordinates'}
                </p>
              </div>
              <a
                href={HOSPITAL_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold bg-white/15 hover:bg-[#C92E45] px-3 py-2 transition-colors shrink-0"
              >
                {lang === 'ar' ? 'فتح خرائط جوجل' : 'Open Google Maps'}
              </a>
            </div>

            <div className="relative flex-1 min-h-[380px] lg:min-h-[540px] bg-slate-200">
              <iframe
                title={
                  lang === 'ar'
                    ? 'خريطة موقع مستشفى العين والأنف التخصصي في صنعاء'
                    : 'Map location of Eye & Nose Specialized Hospital in Sanaa'
                }
                src={mapEmbedUrl}
                loading="lazy"
                className="w-full h-full border-0 min-h-[380px] lg:min-h-[540px]"
              />
            </div>

            <div className="px-6 py-4 bg-white border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
              <span>{getText(HOSPITAL_INFO.address, lang)}</span>
              <span className="tabular-nums font-semibold text-[#102B55]" dir="ltr">
                {HOSPITAL_INFO.coordinates.lat}° N, {HOSPITAL_INFO.coordinates.lng}° E
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
