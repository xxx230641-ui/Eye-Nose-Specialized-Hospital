import { useState } from 'react';
import { ArrowUpLeft, ArrowUpRight, Check, Info } from 'lucide-react';
import { motion } from 'motion/react';
import { DEPARTMENTS, type Language } from '../data/hospital';
import { getDepartmentById, getText } from '../utils/hospitalLogic';
import { DepartmentIllustration } from './DepartmentIllustration';

interface DepartmentsSectionProps {
  lang: Language;
}

export function DepartmentsSection({ lang }: DepartmentsSectionProps) {
  const [activeId, setActiveId] = useState<string>(DEPARTMENTS[0].id);
  const activeDepartment = getDepartmentById(activeId);
  const ActionArrow = lang === 'ar' ? ArrowUpLeft : ArrowUpRight;

  return (
    <section
      id="departments"
      className="scroll-mt-16 md:scroll-mt-20 py-20 md:py-28 bg-[#F4F7FB] border-b border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Section Header */}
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
                ? 'التخصصات الطبية المعتمدة'
                : 'Published Clinical Specialties'}
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#102B55] leading-tight [text-wrap:balance]">
            {lang === 'ar'
              ? 'الأقسام الطبية التخصصية'
              : 'Specialized Medical Departments'}
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
            {lang === 'ar'
              ? 'خمسة أقسام طبية متكاملة في مستشفى العين والأنف التخصصي، تعمل بالتنسيق المباشر لتقديم الفحص السريري الدقيق والرعاية الجراحية والعلاجية المتخصصة.'
              : 'Five integrated clinical departments at Eye & Nose Specialized Hospital (ENH), working in direct coordination for accurate diagnostics and specialist medical care.'}
          </p>
        </motion.div>

        {/* Five Departments Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          {DEPARTMENTS.map((dept, index) => {
            const isSelected = dept.id === activeDepartment.id;
            return (
              <motion.button
                key={dept.id}
                type="button"
                onClick={() => setActiveId(dept.id)}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                aria-pressed={isSelected}
                className={`group text-start flex flex-col bg-white border transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1769AA] ${
                  isSelected
                    ? 'border-[#102B55] shadow-md ring-1 ring-[#102B55]/15'
                    : 'border-slate-200 hover:border-[#1769AA]/60 hover:shadow-sm'
                }`}
              >
                <div className="relative h-44 w-full overflow-hidden border-b border-slate-200/80 bg-[#F4F7FB]">
                  <DepartmentIllustration
                    iconKey={dept.iconKey}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div
                    className={`absolute top-0 inset-x-0 h-1 transition-colors duration-300 ${
                      isSelected
                        ? 'bg-[#C92E45]'
                        : 'bg-transparent group-hover:bg-[#1769AA]'
                    }`}
                    aria-hidden="true"
                  />
                  <span className="absolute top-3 end-3 px-2.5 py-1 text-xs font-bold bg-white/95 text-[#102B55] border border-slate-200 tabular-nums">
                    {dept.code}
                  </span>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-[#102B55] group-hover:text-[#1769AA] transition-colors">
                      {getText(dept.title, lang)}
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm font-medium text-[#1769AA]">
                      {getText(dept.subtitle, lang)}
                    </p>
                    <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                      {getText(dept.description, lang)}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-[#102B55]">
                    <span>
                      {isSelected
                        ? lang === 'ar'
                          ? 'القسم المحدد حالياً'
                          : 'Selected Department'
                        : lang === 'ar'
                          ? 'عرض تفاصيل القسم'
                          : 'View Department Details'}
                    </span>
                    <span
                      className={`w-2 h-2 transition-colors ${
                        isSelected ? 'bg-[#C92E45]' : 'bg-slate-300 group-hover:bg-[#1769AA]'
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </motion.button>
            );
          })}

          {/* Architectural Summary Card Balancing the 3x2 Grid */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.55, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="bg-[#102B55] text-white p-7 flex flex-col justify-between border border-[#102B55]"
          >
            <div>
              <div className="w-8 h-0.5 bg-[#C92E45] mb-5" aria-hidden="true" />
              <h3 className="text-xl font-bold leading-snug">
                {lang === 'ar'
                  ? 'رعاية تخصصية مترابطة في مبنى واحد'
                  : 'Coordinated Specialist Care Under One Roof'}
              </h3>
              <p className="mt-3 text-sm text-blue-100/90 leading-relaxed">
                {lang === 'ar'
                  ? 'يتكامل قسم طب العيون مع قسم البصريات والنظارات الطبية، كما يرتبط قسم الأنف والأذن والحنجرة مباشرة بقسم السمعيات لتبسيط الفحص والمتابعة.'
                  : 'Ophthalmology integrates directly with Optics & Prescription Eyewear, while ENT works alongside Audiology for cohesive diagnostics and follow-up.'}
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-white/15">
              <a
                href="#contact"
                className="inline-flex items-center justify-between w-full px-4 py-3 bg-white text-[#102B55] hover:bg-[#F4F7FB] text-sm font-bold transition-colors min-h-[44px]"
              >
                <span>
                  {lang === 'ar'
                    ? 'الاستفسار عن العيادات والمواعيد'
                    : 'Inquire About Clinic Hours'}
                </span>
                <ActionArrow className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Active Department Detailed Clinical Focus Panel */}
        <div
          id="department-detail-panel"
          className="bg-white border border-slate-200 p-6 sm:p-8 lg:p-10 shadow-xs"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-4">
              <div className="border border-slate-200 bg-[#F4F7FB] overflow-hidden">
                <DepartmentIllustration
                  iconKey={activeDepartment.iconKey}
                  className="w-full h-52 object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
                <div>
                  <span className="text-xs font-bold text-[#C92E45] tabular-nums">
                    {lang === 'ar'
                      ? `القسم ${activeDepartment.code}`
                      : `Department ${activeDepartment.code}`}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-bold text-[#102B55] mt-1">
                    {getText(activeDepartment.title, lang)}
                  </h3>
                </div>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 bg-[#1769AA] hover:bg-[#102B55] text-white text-sm font-semibold px-5 py-2.5 transition-colors min-h-[44px]"
                >
                  <span>
                    {lang === 'ar' ? 'تواصل للاستفسار' : 'Contact Hospital'}
                  </span>
                  <ActionArrow className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
              </div>

              <p className="mt-5 text-base text-slate-700 leading-relaxed">
                {getText(activeDepartment.description, lang)}
              </p>

              <div className="mt-6">
                <h4 className="text-sm font-bold text-[#102B55] mb-3">
                  {lang === 'ar'
                    ? 'نطاق الرعاية والخدمات المعتمدة في القسم:'
                    : 'Core Clinical Focus Areas:'}
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {activeDepartment.focusAreas[lang].map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 p-3.5 bg-[#F4F7FB] border border-slate-200/80 text-sm text-slate-700"
                    >
                      <Check
                        className="w-4 h-4 text-[#1769AA] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Honest Visual Asset Transparency Strip */}
        <div className="mt-6 flex items-start gap-3 px-5 py-4 bg-white border border-slate-200 text-xs sm:text-sm text-slate-600">
          <Info
            className="w-4 h-4 text-[#1769AA] shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <p>
            {lang === 'ar'
              ? 'ملاحظة التوثيق: اعتمدنا رسوماً طبية هندسية للأقسام هنا التزاماً بعرض الصور الفوتوغرافية الموثقة فقط؛ وسيتم استبدالها بصور العيادات والأجهزة الحقيقية فور تزويدنا بها من أرشيف المستشفى.'
              : 'Documentation Note: Clinical architectural plates are displayed here in place of unverified imagery; authentic photographs of interior clinics and equipment will be added once supplied directly from the hospital archive.'}
          </p>
        </div>
      </div>
    </section>
  );
}
