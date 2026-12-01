import { ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { HOSPITAL_INFO, type Language } from '../data/hospital';
import { buildTelHref, getText } from '../utils/hospitalLogic';

interface FooterProps {
  lang: Language;
}

const FOOTER_LINKS: Array<{ href: string; label: { ar: string; en: string } }> = [
  { href: '#hero', label: { ar: 'الرئيسية', en: 'Home' } },
  { href: '#about', label: { ar: 'من نحن', en: 'About' } },
  { href: '#departments', label: { ar: 'الأقسام الطبية', en: 'Departments' } },
  { href: '#why-enh', label: { ar: 'خدماتنا', en: 'Why ENH' } },
  { href: '#gallery', label: { ar: 'معرض الصور', en: 'Gallery' } },
  { href: '#contact', label: { ar: 'اتصل بنا', en: 'Contact' } },
];

export function Footer({ lang }: FooterProps) {
  return (
    <footer className="bg-[#091936] text-slate-200 border-t border-[#163A70]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3.5">
              <img
                src={HOSPITAL_INFO.logoSrc}
                alt={
                  lang === 'ar'
                    ? 'شعار مستشفى العين والأنف التخصصي ENH'
                    : 'ENH Eye & Nose Specialized Hospital Official Logo'
                }
                referrerPolicy="no-referrer"
                className="w-12 h-12 rounded-full bg-white object-cover ring-2 ring-white/20 shrink-0"
              />
              <div>
                <div className="text-lg font-bold text-white">
                  {getText(HOSPITAL_INFO.name, lang)}
                </div>
                <div className="text-xs text-blue-200 font-semibold tracking-wide">
                  {HOSPITAL_INFO.abbreviation} · {getText(HOSPITAL_INFO.motto, lang)}
                </div>
              </div>
            </div>

            <p className="mt-5 text-sm text-slate-300 leading-relaxed max-w-md">
              {getText(HOSPITAL_INFO.officialIntro, lang)}
            </p>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3">
            <h2 className="text-sm font-bold text-white mb-4">
              {lang === 'ar' ? 'روابط الأقسام' : 'Navigation'}
            </h2>
            <ul className="space-y-2.5 text-sm">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-slate-300 hover:text-white transition-colors"
                  >
                    {getText(link.label, lang)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact Column */}
          <div className="md:col-span-4">
            <h2 className="text-sm font-bold text-white mb-4">
              {lang === 'ar' ? 'معلومات التواصل المباشر' : 'Direct Contact'}
            </h2>
            <ul className="space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="w-4 h-4 text-[#C92E45] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{getText(HOSPITAL_INFO.address, lang)}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone
                  className="w-4 h-4 text-[#1E7BC4] shrink-0"
                  aria-hidden="true"
                />
                <div className="flex flex-wrap gap-x-3 gap-y-1 tabular-nums" dir="ltr">
                  <a
                    href={buildTelHref('+967780907717')}
                    className="hover:text-white font-semibold"
                  >
                    780907717
                  </a>
                  <span>·</span>
                  <a
                    href={buildTelHref('+9671601716')}
                    className="hover:text-white font-semibold"
                  >
                    01 601716
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail
                  className="w-4 h-4 text-[#1E7BC4] shrink-0"
                  aria-hidden="true"
                />
                <a
                  href={`mailto:${HOSPITAL_INFO.email}`}
                  dir="ltr"
                  className="hover:text-white"
                >
                  {HOSPITAL_INFO.email}
                </a>
              </li>
              <li className="pt-2">
                <a
                  href={HOSPITAL_INFO.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-[#1769AA] text-white text-xs font-semibold transition-colors"
                >
                  <span>
                    {lang === 'ar'
                      ? 'فيسبوك مستشفى العين والأنف التخصصي'
                      : 'ENH Official Facebook'}
                  </span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <p>
            {lang === 'ar'
              ? `© 2009 – 2026 ${HOSPITAL_INFO.name.ar} (${HOSPITAL_INFO.abbreviation}). جميع الحقوق محفوظة.`
              : `© 2009 – 2026 ${HOSPITAL_INFO.name.en} (${HOSPITAL_INFO.abbreviation}). All rights reserved.`}
          </p>
          <p>
            {lang === 'ar'
              ? 'صنعاء، الجمهورية اليمنية'
              : 'Sana’a, Republic of Yemen'}
          </p>
        </div>
      </div>
    </footer>
  );
}
