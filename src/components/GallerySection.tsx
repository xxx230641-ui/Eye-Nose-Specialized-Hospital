import { useEffect, useState } from 'react';
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  Expand,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  GALLERY_PHOTOS,
  type Language,
} from '../data/hospital';
import {
  getNextGalleryIndex,
  getPrevGalleryIndex,
  getText,
} from '../utils/hospitalLogic';

interface GallerySectionProps {
  lang: Language;
}

export function GallerySection({ lang }: GallerySectionProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const selectedPhoto =
    selectedIndex !== null ? GALLERY_PHOTOS[selectedIndex] : null;

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedIndex(null);
      } else if (event.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : lang === 'ar'
              ? getPrevGalleryIndex(prev, GALLERY_PHOTOS.length)
              : getNextGalleryIndex(prev, GALLERY_PHOTOS.length)
        );
      } else if (event.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : lang === 'ar'
              ? getNextGalleryIndex(prev, GALLERY_PHOTOS.length)
              : getPrevGalleryIndex(prev, GALLERY_PHOTOS.length)
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex, lang]);

  return (
    <section
      id="gallery"
      className="scroll-mt-16 md:scroll-mt-20 py-20 md:py-28 bg-[#F4F7FB] border-b border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
        >
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-0.5 w-8 bg-[#C92E45]" aria-hidden="true" />
              <span className="text-xs sm:text-sm font-semibold text-[#1769AA]">
                {lang === 'ar'
                  ? 'الصور الموثقة للمبنى والموقع'
                  : 'Verified Hospital Photography'}
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#102B55] leading-tight">
              {lang === 'ar' ? 'معرض الصور الموثق' : 'Authentic Photo Gallery'}
            </h2>
            <p className="mt-4 text-base text-slate-600 leading-relaxed">
              {lang === 'ar'
                ? 'جميع الصور المعروضة أدناه مستخلصة حصرياً من إدراج المستشفى الرسمي على خرائط جوجل وصفحته الرسمية على فيسبوك، دون أي صور عامة أو مولدة.'
                : 'Every photograph below is verified directly from ENH’s official Google Maps listing and official Facebook page—zero stock or generated imagery.'}
            </p>
          </div>

          <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#102B55] bg-white border border-slate-200 px-4 py-2.5 shrink-0">
            <Camera className="w-4 h-4 text-[#1769AA]" aria-hidden="true" />
            <span className="tabular-nums">
              {lang === 'ar'
                ? `${GALLERY_PHOTOS.length} صور موثقة متاحة`
                : `${GALLERY_PHOTOS.length} Verified Photos`}
            </span>
          </div>
        </motion.div>

        {/* Asymmetric Authentic Photo Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {GALLERY_PHOTOS.map((photo, index) => {
            const colSpanClass =
              index === 0
                ? 'lg:col-span-7'
                : index === 1
                  ? 'lg:col-span-5'
                  : 'lg:col-span-12';
            const heightClass =
              index === 2
                ? 'aspect-[960/399] max-h-[420px]'
                : 'h-64 sm:h-72 lg:h-[320px]';
            const imgClass =
              index === 2
                ? 'w-full h-full object-contain object-center transition-transform duration-700 group-hover:scale-[1.02]'
                : 'w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]';

            return (
              <motion.figure
                key={photo.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`${colSpanClass} bg-white border border-slate-200 overflow-hidden flex flex-col group`}
              >
                <button
                  type="button"
                  onClick={() => setSelectedIndex(index)}
                  aria-label={
                    lang === 'ar'
                      ? `تكبير الصورة: ${photo.title.ar}`
                      : `Enlarge image: ${photo.title.en}`
                  }
                  className={`relative w-full ${heightClass} overflow-hidden bg-[#102B55] text-start cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1769AA]`}
                >
                  <img
                    src={photo.src}
                    alt={getText(photo.alt, lang)}
                    referrerPolicy="no-referrer"
                    className={imgClass}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#091936]/55 via-transparent to-transparent opacity-80 group-hover:opacity-95 transition-opacity"
                  />
                  <span className="absolute bottom-3 end-3 inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/95 text-[#102B55] text-xs font-bold shadow-sm">
                    <Expand className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{lang === 'ar' ? 'معاينة' : 'View'}</span>
                  </span>
                </button>

                <figcaption className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white border-t border-slate-200">
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-[#102B55]">
                      {getText(photo.title, lang)}
                    </h3>
                    <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                      {getText(photo.caption, lang)}
                    </p>
                  </div>
                  <span className="text-xs font-semibold text-[#1769AA] shrink-0 self-start sm:self-center">
                    {getText(photo.source, lang)}
                  </span>
                </figcaption>
              </motion.figure>
            );
          })}
        </div>

      </div>

      {/* Accessible Photo Lightbox Modal */}
      <AnimatePresence>
        {selectedPhoto && selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label={getText(selectedPhoto.title, lang)}
            className="fixed inset-0 z-50 bg-[#091936]/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
            onClick={() => setSelectedIndex(null)}
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="relative max-w-5xl w-full bg-white border border-slate-300 shadow-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between px-5 py-3.5 bg-[#102B55] text-white">
                <div className="text-sm font-bold">
                  {getText(selectedPhoto.title, lang)}
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs text-blue-100 tabular-nums">
                    {selectedIndex + 1} / {GALLERY_PHOTOS.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedIndex(null)}
                    aria-label={lang === 'ar' ? 'إغلاق المعاينة' : 'Close lightbox'}
                    className="w-9 h-9 inline-flex items-center justify-center bg-white/10 hover:bg-[#C92E45] text-white transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="relative bg-[#091936] flex items-center justify-center max-h-[68vh] overflow-hidden">
                <img
                  src={selectedPhoto.src}
                  alt={getText(selectedPhoto.alt, lang)}
                  referrerPolicy="no-referrer"
                  className="max-h-[68vh] w-auto max-w-full object-contain"
                />

                <button
                  type="button"
                  onClick={() =>
                    setSelectedIndex(
                      getPrevGalleryIndex(selectedIndex, GALLERY_PHOTOS.length)
                    )
                  }
                  aria-label={lang === 'ar' ? 'الصورة السابقة' : 'Previous photo'}
                  className="absolute start-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-[#091936]/80 hover:bg-[#C92E45] text-white flex items-center justify-center border border-white/25 transition-colors cursor-pointer"
                >
                  {lang === 'ar' ? (
                    <ChevronRight className="w-5 h-5" aria-hidden="true" />
                  ) : (
                    <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setSelectedIndex(
                      getNextGalleryIndex(selectedIndex, GALLERY_PHOTOS.length)
                    )
                  }
                  aria-label={lang === 'ar' ? 'الصورة التالية' : 'Next photo'}
                  className="absolute end-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-[#091936]/80 hover:bg-[#C92E45] text-white flex items-center justify-center border border-white/25 transition-colors cursor-pointer"
                >
                  {lang === 'ar' ? (
                    <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                  ) : (
                    <ChevronRight className="w-5 h-5" aria-hidden="true" />
                  )}
                </button>
              </div>

              <div className="px-5 py-4 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm">
                <p className="text-slate-700">
                  {getText(selectedPhoto.caption, lang)}
                </p>
                <span className="text-xs font-semibold text-[#1769AA] shrink-0">
                  {getText(selectedPhoto.source, lang)}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
