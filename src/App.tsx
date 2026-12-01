import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { type Language } from './data/hospital';
import { getDocumentDirection } from './utils/hospitalLogic';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { DepartmentsSection } from './components/DepartmentsSection';
import { WhyChooseSection } from './components/WhyChooseSection';
import { GallerySection } from './components/GallerySection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export default function App() {
  const [lang, setLang] = useState<Language>('ar');

  useEffect(() => {
    const dir = getDocumentDirection(lang);
    document.documentElement.dir = dir;
    document.documentElement.lang = lang;
  }, [lang]);

  const toggleLanguage = () => {
    setLang((prev) => (prev === 'ar' ? 'en' : 'ar'));
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-slate-900 selection:bg-[#1769AA] selection:text-white">
        <Navbar lang={lang} onToggleLang={toggleLanguage} />
        <main>
          <HeroSection lang={lang} />
          <AboutSection lang={lang} />
          <DepartmentsSection lang={lang} />
          <WhyChooseSection lang={lang} />
          <GallerySection lang={lang} />
          <ContactSection lang={lang} />
        </main>
        <Footer lang={lang} />
      </div>
    </MotionConfig>
  );
}
