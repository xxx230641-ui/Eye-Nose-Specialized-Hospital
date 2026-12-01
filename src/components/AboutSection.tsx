import { motion } from 'motion/react';
import { HOSPITAL_INFO, type Language } from '../data/hospital';
import { getText } from '../utils/hospitalLogic';

interface AboutSectionProps {
  lang: Language;
}

export function AboutSection({ lang }: AboutSectionProps) {
  return (
    <section
      id="about"
      className="scroll-mt-16 md:scroll-mt-20 py-20 md:py-28 bg-white border-b border-slate-200/70"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Editorial Text Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="h-0.5 w-8 bg-[#C92E45]" aria-hidden="true" />
                <span className="text-xs sm:text-sm font-semibold text-[#1769AA]">
                  {lang === 'ar'
                    ? 'عن المستشفى · تأسس عام 2009'
                    : 'About the Hospital · Est. 2009'}
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-bold text-[#102B55] leading-tight [text-wrap:balance]">
                {lang === 'ar'
                  ? 'ثمانية عشر عاماً من الرعاية التخصصية في قلب صنعاء'
                  : 'Eighteen Years of Dedicated Specialist Care in Sana’a'}
              </h2>

              <p className="mt-6 text-base sm:text-lg leading-relaxed text-slate-700">
                {getText(HOSPITAL_INFO.officialIntro, lang)}
              </p>

              <p className="mt-4 text-base leading-relaxed text-slate-600">
                {lang === 'ar'
                  ? 'يجمع مستشفى العين والأنف التخصصي (ENH) منذ انطلاقته عام 2009 بين الخبرة الطبية المتخصصة وتكامل الأقسام العلاجية في موقع واحد بشارع تعز — مدخل حديقة الحيوان، لتقديم رعاية صحية موثوقة للأفراد والعائلات تحت شعار: «الرعاية الأفضل لك ولعائلتك».'
                  : 'Since its establishment in 2009 on Taiz Street near the Sana’a Zoo entrance, Eye & Nose Specialized Hospital (ENH) has brought together specialized clinical care across five coordinated medical units under one roof, guided by our commitment: “The Best Care for You and Your Family.”'}
              </p>
            </div>

            {/* Verified Institutional Facts Strip (Strict No-Fabrication) */}
            <div className="mt-10 pt-8 border-t border-slate-200 grid grid-cols-3 gap-6">
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-[#102B55] tabular-nums">
                  2009
                </div>
                <div className="mt-1 text-xs sm:text-sm text-slate-600">
                  {lang === 'ar' ? 'عام التأسيس' : 'Founded'}
                </div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-[#C92E45] tabular-nums">
                  {lang === 'ar' ? '18 عاماً' : '18 Yrs'}
                </div>
                <div className="mt-1 text-xs sm:text-sm text-slate-600">
                  {lang === 'ar' ? 'من العطاء والرعاية' : 'Of Clinical Care'}
                </div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-[#1769AA] tabular-nums">
                  5
                </div>
                <div className="mt-1 text-xs sm:text-sm text-slate-600">
                  {lang === 'ar' ? 'أقسام طبية تخصصية' : 'Specialist Units'}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Verified Visuals Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col gap-5"
          >
            <figure className="border border-slate-200 bg-[#F4F7FB] overflow-hidden flex flex-col">
              <div className="relative aspect-[960/399] w-full overflow-hidden bg-[#102B55]">
                <img
                  src="/assets/images/facebook/enh_cover.jpg"
                  alt={
                    lang === 'ar'
                      ? 'اللافتة الرسمية لمستشفى العين والأنف التخصصي — 18 عاماً من العطاء وصورة المبنى الكاملة'
                      : 'Official ENH 18th anniversary architectural banner showing full building facade'
                  }
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain object-center transition-transform duration-700 hover:scale-[1.02]"
                />
              </div>
              <figcaption className="px-5 py-3.5 bg-white border-t border-slate-200 flex items-center justify-between gap-4 text-xs text-slate-600">
                <span>
                  {lang === 'ar'
                    ? 'الإصدار الرسمي لذكرى 18 عاماً من العطاء — الواجهة الكاملة لمبنى المستشفى'
                    : 'Official 18th Anniversary Showcase — Full Hospital Building Facade'}
                </span>
                <span className="text-[#1769AA] font-semibold shrink-0">
                  {lang === 'ar' ? 'المصدر: الصفحة الرسمية' : 'Official Facebook'}
                </span>
              </figcaption>
            </figure>

            <figure className="border border-slate-200 bg-[#F4F7FB] overflow-hidden">
              <div className="relative h-48 sm:h-52 overflow-hidden">
                <img
                  src="/assets/images/gmaps/gmaps_2.jpg"
                  alt={
                    lang === 'ar'
                      ? 'اللوحة التعريفية الرسمية لمستشفى العين والأنف التخصصي في شارع تعز — مدخل حديقة الحيوان'
                      : 'Official ENH billboard on Taiz Street near Sanaa Zoo entrance'
                  }
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
              <figcaption className="px-5 py-3 bg-white border-t border-slate-200 flex items-center justify-between gap-4 text-xs text-slate-600">
                <span>
                  {lang === 'ar'
                    ? 'موقع المستشفى في شارع تعز — مدخل حديقة الحيوان بصنعاء'
                    : 'Taiz Street Landmark — Sana’a Zoo Entrance'}
                </span>
                <span className="text-[#1769AA] font-semibold shrink-0">
                  {lang === 'ar' ? 'خرائط جوجل' : 'Google Maps'}
                </span>
              </figcaption>
            </figure>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
