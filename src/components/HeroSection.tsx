import { useRef } from 'react';
import { ArrowDownLeft, ArrowDownRight, Clock, MapPin, Phone } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { HOSPITAL_INFO, type Language } from '../data/hospital';
import { getText } from '../utils/hospitalLogic';

interface HeroSectionProps {
  lang: Language;
}

export function HeroSection({ lang }: HeroSectionProps) {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const imageScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.12]);
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '10%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.2]);

  const DirectionalArrow = lang === 'ar' ? ArrowDownLeft : ArrowDownRight;

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-[100svh] w-full overflow-hidden bg-[#091936] text-white flex flex-col justify-between"
    >
      {/* Full-Screen Authentic Hospital Building Photograph with Parallax Zoom */}
      <motion.div
        style={{ scale: imageScale, y: imageY }}
        className="absolute inset-0 z-0 will-change-transform"
      >
        <motion.img
          initial={{ scale: 1.08, opacity: 0.75 }}
          animate={{ scale: 1.02, opacity: 1 }}
          transition={{ duration: 1.35, ease: [0.16, 1, 0.3, 1] }}
          src={HOSPITAL_INFO.heroImageSrc}
          alt={
            lang === 'ar'
              ? 'مبنى مستشفى العين والأنف التخصصي في صنعاء — شارع تعز'
              : 'Eye & Nose Specialized Hospital (ENH) building exterior in Sanaa'
          }
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center"
        />
      </motion.div>

      {/* Measured Deep Medical Navy Overlay Scrim for >= 4.5:1 Contrast */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 z-10 pointer-events-none ${
          lang === 'ar'
            ? 'bg-gradient-to-l from-[#091936]/90 via-[#102B55]/62 to-[#091936]/22'
            : 'bg-gradient-to-r from-[#091936]/90 via-[#102B55]/62 to-[#091936]/22'
        }`}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 z-10 pointer-events-none bg-gradient-to-t from-[#091936]/85 via-transparent to-[#091936]/38"
      />

      {/* Spacer for Floating Header */}
      <div className="h-20 md:h-24 relative z-20" aria-hidden="true" />

      {/* Main Hero Content Positioned Directly OVER the Hospital Photograph */}
      <motion.div
        style={{ opacity: contentOpacity }}
        className="relative z-20 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 my-auto"
      >
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-3 mb-5"
          >
            <span className="h-0.5 w-10 bg-[#C92E45]" aria-hidden="true" />
            <span className="text-xs sm:text-sm font-semibold tracking-wide text-blue-100">
              {lang === 'ar'
                ? 'مستشفى العين والأنف التخصصي · صنعاء — منذ عام 2009'
                : 'Eye & Nose Specialized Hospital · Sana’a — Est. 2009'}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl sm:text-5xl lg:text-[3.85rem] font-extrabold leading-[1.15] tracking-tight text-white [text-wrap:balance]"
          >
            {getText(HOSPITAL_INFO.heroHeadline, lang)}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 text-base sm:text-lg lg:text-xl leading-relaxed text-slate-100/95 max-w-2xl"
          >
            {getText(HOSPITAL_INFO.heroSubtitle, lang)}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.46, ease: [0.16, 1, 0.3, 1] }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#departments"
              className="inline-flex items-center gap-2.5 bg-[#C92E45] hover:bg-[#A82237] text-white font-semibold px-6 py-3.5 text-sm sm:text-base transition-colors shadow-lg shadow-[#091936]/40 whitespace-nowrap min-h-[48px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span>
                {lang === 'ar'
                  ? 'استكشف أقسامنا الطبية'
                  : 'Explore Our Departments'}
              </span>
              <DirectionalArrow className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2.5 bg-white/10 hover:bg-white/20 text-white border border-white/35 backdrop-blur-sm font-semibold px-6 py-3.5 text-sm sm:text-base transition-colors whitespace-nowrap min-h-[48px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>
                {lang === 'ar' ? 'تواصل مع المستشفى' : 'Contact the Hospital'}
              </span>
            </a>
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom Verified Operational Strip Over Hero Base */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.58, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-20 border-t border-white/15 bg-[#091936]/75 backdrop-blur-md"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-6 text-xs sm:text-sm text-slate-100">
          <div className="flex items-center gap-2.5">
            <MapPin className="w-4 h-4 text-[#C92E45] shrink-0" aria-hidden="true" />
            <span>{getText(HOSPITAL_INFO.address, lang)}</span>
          </div>
          <div className="flex items-center gap-2.5">
            <Clock className="w-4 h-4 text-[#1E7BC4] shrink-0" aria-hidden="true" />
            <span className="tabular-nums">
              {lang === 'ar'
                ? 'السبت – الخميس: 8:00 ص – 1:00 ظ | 4:00 م – 8:00 م'
                : 'Sat – Thu: 8:00 AM – 1:00 PM | 4:00 PM – 8:00 PM'}
            </span>
          </div>
          <div className="flex items-center gap-2.5 md:justify-end">
            <Phone className="w-4 h-4 text-[#1E7BC4] shrink-0" aria-hidden="true" />
            <a
              href="tel:+967780907717"
              dir="ltr"
              className="tabular-nums font-semibold hover:text-white underline-offset-4 hover:underline"
            >
              780907717 · 01 601716
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
