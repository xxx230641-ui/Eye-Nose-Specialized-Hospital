export type Language = 'ar' | 'en';

export interface LocalizedText {
  ar: string;
  en: string;
}

export interface DepartmentItem {
  id: string;
  code: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
  focusAreas: {
    ar: string[];
    en: string[];
  };
  iconKey: 'eye' | 'ent' | 'dental' | 'optics' | 'audiology';
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: LocalizedText;
  title: LocalizedText;
  caption: LocalizedText;
  source: LocalizedText;
  category: 'exterior' | 'landmark' | 'campaign';
  aspect: 'wide' | 'standard';
}

export interface WhyChooseItem {
  id: string;
  number: string;
  title: LocalizedText;
  description: LocalizedText;
}

export interface PhoneLine {
  id: string;
  display: string;
  dial: string;
  label: LocalizedText;
  isPrimary?: boolean;
  hasWhatsApp?: boolean;
}

export interface WorkingHoursRow {
  days: LocalizedText;
  hours: LocalizedText;
  isClosed?: boolean;
}

export const HOSPITAL_INFO = {
  abbreviation: 'ENH',
  name: {
    ar: 'مستشفى العين والأنف التخصصي',
    en: 'Eye & Nose Specialized Hospital',
  },
  foundedYear: 2009,
  experienceYears: 18,
  motto: {
    ar: 'الرعاية الأفضل لك ولعائلتك',
    en: 'The Best Care for You and Your Family',
  },
  heroHeadline: {
    ar: 'رعايتكم تبدأ من رؤيتنا',
    en: 'Your Care Begins With Our Vision',
  },
  heroSubtitle: {
    ar: 'مستشفى العين والأنف التخصصي — رعاية طبية متخصصة في طب وجراحة العيون والأنف والأذن والحنجرة والأسنان.',
    en: 'Eye & Nose Specialized Hospital — Specialized medical care in Ophthalmology, Otolaryngology (ENT), Dentistry, Optics, and Audiology in Sana’a.',
  },
  officialIntro: {
    ar: 'المعاينة والكشف بأحدث الأجهزة والمناظير التشخيصية والجراحية وبخبرة 18 عاماً من العطاء والرعاية.',
    en: 'Clinical examination and diagnosis utilizing modern diagnostic and surgical endoscopes, backed by 18 years of dedicated care since 2009.',
  },
  address: {
    ar: 'صنعاء — شارع تعز — مدخل حديقة الحيوان',
    en: 'Taiz Street, Zoo Entrance, Sana’a, Yemen',
  },
  directionsNote: {
    ar: 'يقع المستشفى على شارع تعز الرئيسي بجوار مدخل حديقة الحيوان بصنعاء، مع سهولة الوصول من مختلف أحياء العاصمة.',
    en: 'Located directly on Taiz Street near the Sana’a Zoo entrance, offering straightforward access from across the capital.',
  },
  plusCode: '76QR+6Q2',
  coordinates: {
    lat: 15.2880143,
    lng: 44.2418844,
  },
  email: 'e.n.t.hospital.h@gmail.com',
  facebookUrl: 'https://www.facebook.com/Ent.hospital2009',
  facebookShareUrl: 'https://www.facebook.com/share/1DcwGXaB5P/',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=15.2880143,44.2418844',
  logoSrc: '/assets/images/facebook/enh_logo_emblem.png',
  heroImageSrc: '/assets/images/gmaps/gmaps_1.jpg',
};

export const PHONE_LINES: PhoneLine[] = [
  {
    id: 'mobile-primary',
    display: '780907717',
    dial: '+967780907717',
    label: {
      ar: 'الرقم المباشر وواتساب',
      en: 'Direct Mobile & WhatsApp',
    },
    isPrimary: true,
    hasWhatsApp: true,
  },
  {
    id: 'landline-primary',
    display: '01 601716',
    dial: '+9671601716',
    label: {
      ar: 'الهاتف الثابت',
      en: 'Hospital Landline',
    },
    isPrimary: true,
  },
  {
    id: 'landline-maps',
    display: '01 601715',
    dial: '+9671601715',
    label: {
      ar: 'الهاتف الأرضي الإضافي',
      en: 'Secondary Landline',
    },
  },
  {
    id: 'mobile-alt-1',
    display: '774 560 536',
    dial: '+967774560536',
    label: {
      ar: 'خط الاستقبال الإضافي',
      en: 'Reception Mobile',
    },
  },
  {
    id: 'mobile-alt-2',
    display: '772 670 645',
    dial: '+967772670645',
    label: {
      ar: 'خط التواصل الإضافي',
      en: 'Patient Support Line',
    },
  },
];

export const WORKING_HOURS: WorkingHoursRow[] = [
  {
    days: {
      ar: 'السبت – الخميس (الفترة الصباحية)',
      en: 'Saturday – Thursday (Morning)',
    },
    hours: {
      ar: '8:00 صباحاً – 1:00 ظهراً',
      en: '8:00 AM – 1:00 PM',
    },
  },
  {
    days: {
      ar: 'السبت – الخميس (الفترة المسائية)',
      en: 'Saturday – Thursday (Evening)',
    },
    hours: {
      ar: '4:00 عصراً – 8:00 مساءً',
      en: '4:00 PM – 8:00 PM',
    },
  },
  {
    days: {
      ar: 'الجمعة',
      en: 'Friday',
    },
    hours: {
      ar: 'مغلق',
      en: 'Closed',
    },
    isClosed: true,
  },
];

export const DEPARTMENTS: DepartmentItem[] = [
  {
    id: 'ophthalmology',
    code: '01',
    iconKey: 'eye',
    title: {
      ar: 'قسم طب وجراحة العيون',
      en: 'Ophthalmology & Eye Surgery',
    },
    subtitle: {
      ar: 'رعاية تخصصية لصحة العين والإبصار',
      en: 'Specialized Eye Care & Ophthalmic Surgery',
    },
    description: {
      ar: 'يقدم القسم خدمات المعاينة والكشف التشخيصي الدقيق وعلاج وجراحة أمراض العيون، مع متابعة مستمرة لصحة الإبصار لكافة أفراد العائلة.',
      en: 'Provides clinical eye examinations, diagnostic evaluation, and medical and surgical care for ophthalmic conditions across all age groups.',
    },
    focusAreas: {
      ar: [
        'الفحص والمعاينة التخصصية للعيون',
        'تشخيص ومتابعة حالات المياه الزرقاء وإجهاد العين',
        'العناية الجراحية والطبية المتخصصة للعين',
      ],
      en: [
        'Comprehensive clinical ophthalmic examination',
        'Diagnostic evaluation & ongoing vision monitoring',
        'Specialized medical and surgical eye care',
      ],
    },
  },
  {
    id: 'ent',
    code: '02',
    iconKey: 'ent',
    title: {
      ar: 'قسم الأنف والأذن والحنجرة',
      en: 'Ear, Nose & Throat (ENT)',
    },
    subtitle: {
      ar: 'طب وجراحة الأنف والأذن والحنجرة والتجميل',
      en: 'ENT Medicine, Endoscopic Surgery & Aesthetics',
    },
    description: {
      ar: 'معاينة وكشف تخصصي بأحدث أجهزة المناظير التشخيصية والجراحية لأمراض الأذن والجيوب الأنفية والحنجرة، بالإضافة إلى الجراحة التخصصية.',
      en: 'Clinical assessment and treatment using diagnostic and surgical endoscopes for ear, sinus, nasal, and throat conditions alongside specialized ENT surgery.',
    },
    focusAreas: {
      ar: [
        'أحدث المناظير التشخيصية والجراحية للأذن والجيوب الأنفية',
        'طب وجراحة الأنف والأذن والحنجرة',
        'العمليات الجراحية والتجميلية التخصصية للأنف',
      ],
      en: [
        'Diagnostic & surgical endoscopy for ear and sinuses',
        'Otolaryngology medical & surgical treatment',
        'Specialized nasal & ENT surgical care',
      ],
    },
  },
  {
    id: 'dentistry',
    code: '03',
    iconKey: 'dental',
    title: {
      ar: 'قسم طب الأسنان والتجميل',
      en: 'Dentistry & Aesthetic Care',
    },
    subtitle: {
      ar: 'طب الأسنان التخصصي والعناية الفموية',
      en: 'Specialized Dental & Oral Healthcare',
    },
    description: {
      ar: 'خدمات طبية متكاملة في طب الأسنان والتجميل، ضمن منظومة الرعاية الصحية التخصصية المتوفرة تحت سقف مستشفى العين والأنف التخصصي.',
      en: 'Integrated dental and aesthetic oral care services delivered within ENH’s multi-specialty clinical environment.',
    },
    focusAreas: {
      ar: [
        'المعاينة والفحص الطبي للأسنان',
        'علاجات طب الأسنان والتجميل',
        'رعاية متكاملة لصحة الفم والأسنان للعائلة',
      ],
      en: [
        'Clinical dental examination & evaluation',
        'Restorative and aesthetic dental care',
        'Family-centered oral health services',
      ],
    },
  },
  {
    id: 'optics',
    code: '04',
    iconKey: 'optics',
    title: {
      ar: 'قسم البصريات والنظارات الطبية',
      en: 'Optics & Prescription Eyewear',
    },
    subtitle: {
      ar: 'فحص النظر والحلول البصرية الطبية',
      en: 'Vision Testing & Medical Optical Solutions',
    },
    description: {
      ar: 'قسم متخصص لقياس النظر وتجهيز النظارات الطبية بما يتكامل مباشرة مع تشخيصات وعيادات طب وجراحة العيون في المستشفى.',
      en: 'Dedicated optics unit for visual acuity assessment and medical prescription eyewear, closely coordinated with our ophthalmology clinics.',
    },
    focusAreas: {
      ar: [
        'فحص وقياس درجات الإبصار بدقة',
        'تجهيز النظارات الطبية الملائمة لكل حالة',
        'تكامل مباشر مع عيادات طب العيون',
      ],
      en: [
        'Precision refraction and visual acuity testing',
        'Custom medical prescription eyewear fitting',
        'Direct coordination with ophthalmology clinics',
      ],
    },
  },
  {
    id: 'audiology',
    code: '05',
    iconKey: 'audiology',
    title: {
      ar: 'قسم السمعيات والعناية بالسمع',
      en: 'Audiology & Hearing Care',
    },
    subtitle: {
      ar: 'السماعات الطبية ومعالجة ضعف السمع',
      en: 'Medical Hearing Aids & Hearing Support',
    },
    description: {
      ar: 'عناية متخصصة بالسمع تشمل تقييم السمع وتوفير السماعات الطبية ومعالجة ضعف السمع بالتعاون المباشر مع قسم الأنف والأذن والحنجرة.',
      en: 'Dedicated hearing care covering hearing evaluation, medical hearing aids, and management of hearing loss in direct partnership with ENT specialists.',
    },
    focusAreas: {
      ar: [
        'تقييم السمع ومعالجة حالات ضعف السمع',
        'توفير وضبط السماعات الطبية',
        'متابعة تخصصية مشتركة مع أطباء الأنف والأذن',
      ],
      en: [
        'Hearing assessment & hearing loss care',
        'Medical hearing aid fitting & support',
        'Coordinated follow-up with ENT physicians',
      ],
    },
  },
];

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    id: 'experience',
    number: '01',
    title: {
      ar: 'خبرة طبية ممتدة منذ عام 2009',
      en: '18 Years of Specialized Care Since 2009',
    },
    description: {
      ar: 'مسيرة متواصلة من العطاء والرعاية الطبية التخصصية في العاصمة صنعاء، قائمة على ثقة المرضى وعائلاتهم.',
      en: 'Eighteen years of continuous specialist service in Sana’a built on patient trust and consistent clinical standards.',
    },
  },
  {
    id: 'equipment',
    number: '02',
    title: {
      ar: 'أحدث الأجهزة والمناظير التشخيصية والجراحية',
      en: 'Modern Diagnostic & Surgical Endoscopy',
    },
    description: {
      ar: 'نعتمد في المعاينة والكشف على أحدث أجهزة المناظير التشخيصية والجراحية لدقة التقييم وسلامة الإجراء الطبي.',
      en: 'Clinical examinations and procedures supported by modern diagnostic and surgical endoscopes for accurate evaluation.',
    },
  },
  {
    id: 'multispecialty',
    number: '03',
    title: {
      ar: 'تكامل خمسة أقسام تخصصية تحت سقف واحد',
      en: 'Five Integrated Specialties Under One Roof',
    },
    description: {
      ar: 'تنسيق مباشر بين أقسام العيون والأنف والأذن والحنجرة والأسنان والبصريات والسمعيات لتسهيل رحلة المريض العلاجية.',
      en: 'Seamless coordination across Ophthalmology, ENT, Dentistry, Optics, and Audiology for unified patient care.',
    },
  },
  {
    id: 'patient-care',
    number: '04',
    title: {
      ar: 'الرعاية الأفضل لك ولعائلتك',
      en: 'Patient-First Family Healthcare',
    },
    description: {
      ar: 'نهج إنساني يضع راحة المريض ووضوح التشخيص والالتزام المهني في مقدمة أولويات الطاقم الطبي والإداري.',
      en: 'A compassionate approach prioritizing patient comfort, clear clinical guidance, and professional integrity.',
    },
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'building-exterior',
    src: '/assets/images/gmaps/gmaps_1.jpg',
    alt: {
      ar: 'المبنى الخارجي لمستشفى العين والأنف التخصصي في صنعاء — شارع تعز',
      en: 'Exterior facade of Eye & Nose Specialized Hospital in Sana’a, Taiz Street',
    },
    title: {
      ar: 'الواجهة الخارجية لمبنى المستشفى',
      en: 'Hospital Building Exterior',
    },
    caption: {
      ar: 'مبنى مستشفى العين والأنف التخصصي في صنعاء بواجهته الحجرية التقليدية واللوحة العلوية التعريفية لأقسام العيون والأنف والأذن والحنجرة.',
      en: 'Eye & Nose Specialized Hospital building in Sana’a featuring its stone facade and rooftop clinical signage.',
    },
    source: {
      ar: 'خرائط جوجل الرسمية',
      en: 'Official Google Maps Listing',
    },
    category: 'exterior',
    aspect: 'wide',
  },
  {
    id: 'taiz-street-landmark',
    src: '/assets/images/gmaps/gmaps_2.jpg',
    alt: {
      ar: 'اللوحة الإرشادية الرسمية لمستشفى العين والأنف التخصصي في شارع تعز — مدخل حديقة الحيوان',
      en: 'Official ENH street directional signage on Taiz Street near Sana’a Zoo entrance',
    },
    title: {
      ar: 'اللوحة الإرشادية في شارع تعز',
      en: 'Taiz Street Landmark Signage',
    },
    caption: {
      ar: 'اللوحة الإعلانية الرسمية للمستشفى في شارع تعز — مدخل حديقة الحيوان، وتوضح التخصصات الطبية المعتمدة وأرقام التواصل المباشرة.',
      en: 'Official ENH directional billboard at Taiz Street, Zoo Entrance, highlighting hospital specialties and direct contact numbers.',
    },
    source: {
      ar: 'خرائط جوجل الرسمية (أغسطس 2025)',
      en: 'Official Google Maps Listing (Aug 2025)',
    },
    category: 'landmark',
    aspect: 'standard',
  },
  {
    id: 'anniversary-facade',
    src: '/assets/images/facebook/enh_cover.jpg',
    alt: {
      ar: 'الإصدار الرسمي لمرور 18 عاماً من العطاء لمستشفى العين والأنف التخصصي مع صورة الواجهة الكاملة للمبنى',
      en: 'Official 18th anniversary architectural showcase of Eye & Nose Specialized Hospital',
    },
    title: {
      ar: '18 عاماً من العطاء — الواجهة الكاملة للمستشفى',
      en: '18 Years of Care — Full Hospital Facade',
    },
    caption: {
      ar: 'الغلاف الرسمي لصفحة المستشفى بمناسبة مرور 18 عاماً منذ التأسيس، ويعرض الواجهة الكاملة للمبنى ومدخله الرئيسي في شارع تعز.',
      en: 'Official hospital banner celebrating 18 years of service, showcasing the full multi-story building and main entrance.',
    },
    source: {
      ar: 'الصفحة الرسمية على فيسبوك',
      en: 'Official Facebook Page',
    },
    category: 'campaign',
    aspect: 'wide',
  },
];
