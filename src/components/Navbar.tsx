import { useEffect, useState } from 'react';
import { Globe, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { HOSPITAL_INFO, type Language } from '../data/hospital';
import { getText } from '../utils/hospitalLogic';

interface NavbarProps {
  lang: Language;
  onToggleLang: () => void;
}

const NAV_LINKS: Array<{ href: string; label: { ar: string; en: string } }> = [
  { href: '#hero', label: { ar: 'الرئيسية', en: 'Home' } },
  { href: '#about', label: { ar: 'من نحن', en: 'About' } },
  { href: '#departments', label: { ar: 'الأقسام الطبية', en: 'Departments' } },
  { href: '#why-enh', label: { ar: 'خدماتنا', en: 'Why ENH' } },
  { href: '#gallery', label: { ar: 'معرض الصور', en: 'Gallery' } },
  { href: '#contact', label: { ar: 'اتصل بنا', en: 'Contact' } },
];

export function Navbar({ lang, onToggleLang }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMobile = () => setMobileOpen(false);

  const isSolidHeader = scrolled || mobileOpen;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        isSolidHeader
          ? 'bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-sm text-[#102B55]'
          : 'bg-gradient-to-b from-[#091936]/80 via-[#091936]/45 to-transparent text-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 md:h-20 flex items-center justify-between gap-2 sm:gap-4 lg:gap-8">
        {/* Zone 1: Original ENH Logo + Brand Wordmark */}
        <a
          href="#hero"
          onClick={closeMobile}
          className="flex items-center gap-2 sm:gap-3 min-w-0 shrink group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1769AA] rounded-sm"
          aria-label={getText(HOSPITAL_INFO.name, lang)}
        >
          <img
            src={HOSPITAL_INFO.logoSrc}
            alt={
              lang === 'ar'
                ? 'شعار مستشفى العين والأنف التخصصي ENH'
                : 'ENH Eye & Nose Specialized Hospital Official Logo'
            }
            referrerPolicy="no-referrer"
            className="w-9 h-9 sm:w-10 sm:h-10 md:w-11 md:h-11 rounded-full bg-white object-cover shadow-sm ring-1 ring-slate-900/10 shrink-0"
          />
          <span className="font-bold text-[13px] sm:text-base md:text-lg tracking-tight truncate">
            {getText(HOSPITAL_INFO.name, lang)}
          </span>
        </a>

        {/* Zone 2: Concise Navigation Links */}
        <nav
          aria-label={lang === 'ar' ? 'التنقل الرئيسي' : 'Primary navigation'}
          className="hidden lg:flex items-center gap-6 xl:gap-7 shrink-0"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`relative py-1.5 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1769AA] rounded-sm group ${
                isSolidHeader
                  ? 'text-[#102B55]/85 hover:text-[#1769AA]'
                  : 'text-white/90 hover:text-white'
              }`}
            >
              {getText(item.label, lang)}
              <span
                aria-hidden="true"
                className={`absolute bottom-0 inset-x-0 h-0.5 origin-center scale-x-0 group-hover:scale-x-100 transition-transform duration-200 ${
                  isSolidHeader ? 'bg-[#C92E45]' : 'bg-white'
                }`}
              />
            </a>
          ))}
        </nav>

        {/* Zone 3: Language Switch + Mobile Drawer Trigger */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleLang}
            aria-label={
              lang === 'ar' ? 'Switch language to English' : 'تبديل اللغة إلى العربية'
            }
            className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3.5 py-1.5 sm:py-2 text-xs sm:text-sm font-semibold border transition-colors whitespace-nowrap shrink-0 min-h-[38px] sm:min-h-[40px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1769AA] ${
              isSolidHeader
                ? 'border-[#102B55]/20 text-[#102B55] bg-[#F4F7FB] hover:bg-[#102B55] hover:text-white'
                : 'border-white/30 text-white bg-white/10 hover:bg-white/20 backdrop-blur-sm'
            }`}
          >
            <Globe className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" aria-hidden="true" />
            <span>{lang === 'ar' ? 'EN' : 'العربية'}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={
              mobileOpen
                ? lang === 'ar'
                  ? 'إغلاق القائمة'
                  : 'Close menu'
                : lang === 'ar'
                  ? 'فتح القائمة'
                  : 'Open menu'
            }
            aria-expanded={mobileOpen}
            className={`lg:hidden inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 border transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1769AA] ${
              isSolidHeader
                ? 'border-[#102B55]/20 text-[#102B55] hover:bg-[#F4F7FB]'
                : 'border-white/30 text-white bg-white/10 hover:bg-white/20'
            }`}
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            aria-label={lang === 'ar' ? 'قائمة الجوال' : 'Mobile navigation'}
            className="lg:hidden bg-white text-[#102B55] border-t border-slate-200 shadow-lg"
          >
            <div className="px-4 py-3 flex flex-col divide-y divide-slate-100">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={closeMobile}
                  className="py-3.5 text-base font-semibold text-[#102B55] hover:text-[#1769AA] transition-colors flex items-center justify-between"
                >
                  <span>{getText(item.label, lang)}</span>
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
