import { motion } from 'motion/react';
import {
  HOSPITAL_INFO,
  WHY_CHOOSE_ITEMS,
  type Language,
} from '../data/hospital';
import { getText } from '../utils/hospitalLogic';

interface WhyChooseSectionProps {
  lang: Language;
}

export function WhyChooseSection({ lang }: WhyChooseSectionProps) {
  return (
    <section
      id="why-enh"
      className="scroll-mt-16 md:scroll-mt-20 py-20 md:py-28 bg-white border-b border-slate-200/70"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left / Start Editorial Anchor Inspired by Moorfields Institutional Structure */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="h-0.5 w-8 bg-[#C92E45]" aria-hidden="true" />
              <span className="text-xs sm:text-sm font-semibold text-[#1769AA]">
                {lang === 'ar'
                  ? 'التزامنا الطبي والمهني'
                  : 'Our Clinical Approach'}
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-bold text-[#102B55] leading-tight [text-wrap:balance]">
              {lang === 'ar'
                ? 'لماذا يختار المرضى مستشفى العين والأنف التخصصي؟'
                : 'Why Patients Choose Eye & Nose Specialized Hospital'}
            </h2>

            <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed">
              {lang === 'ar'
                ? 'نرتكز في مستشفى العين والأنف التخصصي على وضوح الفحص السريري، واستخدام المناظير التشخيصية والجراحية الحديثة، وتكامل التخصصات الدقيقة لخدمة المريض وأسرته.'
                : 'Our clinical philosophy centers on thorough medical evaluation, modern diagnostic and surgical endoscopy, and coordinated care designed around patients and families.'}
            </p>

            {/* Institutional Motto Box */}
            <div className="mt-8 p-6 bg-[#F4F7FB] border border-slate-200">
              <div className="text-xs font-semibold text-[#1769AA] mb-2">
                {lang === 'ar' ? 'الشعار المعتمد للمستشفى' : 'Hospital Motto'}
              </div>
              <blockquote className="text-xl sm:text-2xl font-bold text-[#102B55] leading-snug">
                «{getText(HOSPITAL_INFO.motto, lang)}»
              </blockquote>
              <p className="mt-3 text-sm text-slate-600">
                {lang === 'ar'
                  ? 'صنعاء — شارع تعز — مدخل حديقة الحيوان · منذ عام 2009'
                  : 'Taiz Street, Zoo Entrance, Sana’a · Serving since 2009'}
              </p>
            </div>
          </motion.div>

          {/* Right / End Structured Principles List */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {WHY_CHOOSE_ITEMS.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="p-6 sm:p-7 bg-white border border-slate-200 hover:border-[#1769AA]/60 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-5">
                    <span className="text-2xl font-extrabold text-[#1769AA] tabular-nums">
                      {item.number}
                    </span>
                    <span
                      className="w-6 h-0.5 bg-[#C92E45]"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-[#102B55] leading-snug">
                    {getText(item.title, lang)}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                    {getText(item.description, lang)}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
