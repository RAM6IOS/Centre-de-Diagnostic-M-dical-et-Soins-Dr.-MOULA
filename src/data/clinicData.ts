export type Language = 'fr' | 'ar' | 'en';

export type PageRoute =
  | 'home'
  | 'specialties'
  | 'diagnostics'
  | 'team'
  | 'appointment'
  | 'contact';

export interface LocalizedText {
  fr: string;
  ar: string;
  en: string;
}

export interface SpecialtyItem {
  id: string;
  key: string;
  icon: string;
  featured: boolean;
  title: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
  homeDescription: LocalizedText;
  doctorTitle: LocalizedText;
  poleTitle: LocalizedText;
  poleSummary: LocalizedText;
}

export interface DiagnosticItem {
  id: string;
  key: string;
  icon: string;
  image?: string;
  imageAlt?: LocalizedText;
  title: LocalizedText;
  description: LocalizedText;
  homeTitle?: LocalizedText;
  homeDescription?: LocalizedText;
  featuredOnHome?: boolean;
}

export const CLINIC_IMAGES = {
  logo: '/src/assets/images/logo_centre_moula.jpg',
  hero: '/src/assets/images/hero_clinic_1797072066544.jpg',
  consultation: '/src/assets/images/consultation_room_1797072066788.jpg',
  scanner: '/src/assets/images/diagnostic_scanner_1797072067909.jpg',
  ultrasound: '/src/assets/images/diagnostic_ultrasound_1797072067447.jpg',
  lab: '/src/assets/images/diagnostic_lab_1797072067883.jpg',
} as const;

export const CLINIC_CONTACT = {
  phonePrimary: '+213 (0) 25 XX XX XX',
  phoneMobile: '+213 (0) 550 XX XX XX',
  whatsappUrl: 'https://wa.me/213550000000',
  mapsUrl: 'https://maps.google.com/?q=182+Rue+du+17+Septembre+1956+Ouled+Yaich+Blida',
  address: {
    fr: '182 Rue du 17 Septembre 1956, Ouled Yaich, Blida, Algérie',
    ar: '182 شارع 17 سبتمبر 1956، أولاد يعيش، البليدة، الجزائر',
    en: '182 Rue du 17 Septembre 1956, Ouled Yaich, Blida, Algeria',
  },
  addressShort: {
    fr: '182 Rue du 17 Septembre 1956 · Ouled Yaich, Blida',
    ar: '182 شارع 17 سبتمبر 1956 · أولاد يعيش، البليدة',
    en: '182 Rue du 17 Septembre 1956 · Ouled Yaich, Blida',
  },
} as const;

export const SPECIALTIES: SpecialtyItem[] = [
  {
    id: 'pediatrie',
    key: 'Pédiatrie',
    icon: 'child_care',
    featured: true,
    title: { fr: 'Pédiatrie', ar: 'طب الأطفال', en: 'Pediatrics' },
    subtitle: {
      fr: 'Nourrisson, enfant & adolescent',
      ar: 'الرضع، الأطفال والمراهقون',
      en: 'Infant, child & adolescent',
    },
    homeDescription: {
      fr: 'Suivi de la croissance, pédiatrie générale et prise en charge des affections infantiles.',
      ar: 'متابعة النمو، طب الأطفال العام وعلاج أمراض الطفولة.',
      en: 'Growth monitoring, general pediatrics, and management of childhood conditions.',
    },
    description: {
      fr: "Suivi de croissance et de développement, consultations pédiatriques courantes et orientation diagnostique adaptée à l'enfant.",
      ar: 'متابعة النمو والتطور، الاستشارات الطبية اليومية للأطفال والتوجيه التشخيصي الملائم للطفل.',
      en: 'Growth and developmental monitoring, routine pediatric consultations, and child-adapted diagnostic guidance.',
    },
    doctorTitle: {
      fr: 'Spécialiste en Pédiatrie',
      ar: 'أخصائي في طب الأطفال',
      en: 'Pediatrics Specialist',
    },
    poleTitle: { fr: 'Pôle Pédiatrie', ar: 'قطب طب الأطفال', en: 'Pediatrics Unit' },
    poleSummary: {
      fr: "Suivi pédiatrique du nourrisson et de l'enfant. Disponibilité confirmée par le secrétariat.",
      ar: 'متابعة طبية للرضع والأطفال. يتم تأكيد المواعيد من طرف الأمانة.',
      en: 'Pediatric care for infants and children. Availability confirmed by our reception desk.',
    },
  },
  {
    id: 'gynecologie',
    key: 'Gynécologie',
    icon: 'pregnant_woman',
    featured: true,
    title: { fr: 'Gynécologie', ar: 'طب النساء والتوليد', en: 'Gynecology' },
    subtitle: {
      fr: 'Santé féminine & grossesse',
      ar: 'صحة المرأة والحمل',
      en: "Women's health & pregnancy",
    },
    homeDescription: {
      fr: 'Suivi gynécologique, accompagnement de grossesse et dépistage préventif.',
      ar: 'المتابعة النسائية، مرافقة الحمل والفحص الوقائي.',
      en: 'Gynecological care, pregnancy follow-up, and preventive screening.',
    },
    description: {
      fr: "Suivi gynécologique régulier, surveillance de grossesse et coordination directe avec l'échographie et la mammographie.",
      ar: 'متابعة نسائية منتظمة، مراقبة الحمل والتنسيق المباشر مع قسم التصوير بالصدى والماموغرافيا.',
      en: 'Regular gynecological follow-up, pregnancy monitoring, and direct coordination with ultrasound and mammography.',
    },
    doctorTitle: {
      fr: 'Spécialiste en Gynécologie',
      ar: 'أخصائية في طب النساء والتوليد',
      en: 'Gynecology Specialist',
    },
    poleTitle: { fr: 'Pôle Gynécologie', ar: 'قطب طب النساء', en: 'Gynecology Unit' },
    poleSummary: {
      fr: "Suivi gynécologique et obstétrical avec accès direct à l'échographie et au laboratoire.",
      ar: 'متابعة أمراض النساء والتوليد مع إمكانية إجراء الفحص بالصدى والتحاليل في عين المكان.',
      en: 'Gynecological and obstetric care with direct access to on-site ultrasound and lab testing.',
    },
  },
  {
    id: 'cardiologie',
    key: 'Cardiologie',
    icon: 'cardiology',
    featured: true,
    title: { fr: 'Cardiologie', ar: 'طب القلب', en: 'Cardiology' },
    subtitle: {
      fr: 'Cœur & vaisseaux',
      ar: 'القلب والأوعية الدموية',
      en: 'Heart & vascular',
    },
    homeDescription: {
      fr: 'Bilan cardiovasculaire, hypertension artérielle et exploration fonctionnelle cardiaque.',
      ar: 'فحص القلب والشرايين، ارتفاع ضغط الدم والاستكشاف الوظيفي للقلب.',
      en: 'Cardiovascular assessment, arterial hypertension, and cardiac functional exploration.',
    },
    description: {
      fr: "Bilan cardiovasculaire, prise en charge de l'hypertension artérielle et suivi des pathologies cardiaques en lien avec le Doppler.",
      ar: 'تقييم أمراض القلب والشرايين، التكفل بارتفاع ضغط الدم ومتابعة أمراض القلب بالتنسيق مع فحص الدوبلر.',
      en: 'Cardiovascular evaluation, hypertension management, and cardiac care coordinated with Doppler imaging.',
    },
    doctorTitle: {
      fr: 'Spécialiste en Cardiologie',
      ar: 'أخصائي في أمراض القلب',
      en: 'Cardiology Specialist',
    },
    poleTitle: { fr: 'Pôle Cardiologie', ar: 'قطب أمراض القلب', en: 'Cardiology Unit' },
    poleSummary: {
      fr: 'Consultations cardiaques et suivi tensionnel. Disponibilité confirmée lors de votre demande.',
      ar: 'استشارات أمراض القلب ومتابعة ضغط الدم. يتم تأكيد الموعد عند استلام طلبكم.',
      en: 'Cardiac consultations and blood pressure monitoring. Availability confirmed upon request.',
    },
  },
  {
    id: 'orthopedie',
    key: 'Orthopédie',
    icon: 'orthopedics',
    featured: true,
    title: { fr: 'Orthopédie', ar: 'جراحة العظام والمفاصل', en: 'Orthopedics' },
    subtitle: {
      fr: 'Appareil locomoteur',
      ar: 'الجهاز الحركي والعظام',
      en: 'Musculoskeletal system',
    },
    homeDescription: {
      fr: 'Consultation ostéo-articulaire, traumatologie et suivi des douleurs articulaires.',
      ar: 'فحص العظام والمفاصل، الإصابات ومتابعة آلام المفاصل.',
      en: 'Bone and joint consultations, trauma care, and joint pain management.',
    },
    description: {
      fr: 'Consultation pour douleurs articulaires, rachis, traumatologie et suivi radiologique ou scanographique.',
      ar: 'استشارات لآلام المفاصل، العمود الفقري، الكسور والمتابعة بالأشعة أو السكانير.',
      en: 'Consultations for joint pain, spine, trauma care, and X-ray or CT imaging follow-up.',
    },
    doctorTitle: {
      fr: 'Spécialiste en Orthopédie',
      ar: 'أخصائي في جراحة العظام',
      en: 'Orthopedics Specialist',
    },
    poleTitle: { fr: 'Pôle Orthopédie', ar: 'قطب جراحة العظام', en: 'Orthopedics Unit' },
    poleSummary: {
      fr: 'Consultations ostéo-articulaires et coordination avec la radiologie numérique.',
      ar: 'فحوصات العظام والمفاصل بالتنسيق مع الأشعة الرقمية.',
      en: 'Bone and joint consultations coordinated with digital radiology.',
    },
  },
  {
    id: 'medecine-interne',
    key: 'Médecine Interne',
    icon: 'stethoscope',
    featured: true,
    title: { fr: 'Médecine Interne', ar: 'الطب الداخلي', en: 'Internal Medicine' },
    subtitle: {
      fr: 'Pathologies générales & chroniques',
      ar: 'الأمراض العامة والمزمنة',
      en: 'General & chronic conditions',
    },
    homeDescription: {
      fr: "Diagnostic global, maladies métaboliques, diabète et pathologies complexes de l'adulte.",
      ar: 'التشخيص الشامل، أمراض الأيض، السكري والأمراض المزمنة للبالغين.',
      en: 'Comprehensive diagnosis, metabolic disorders, diabetes, and complex adult conditions.',
    },
    description: {
      fr: 'Évaluation clinique globale, suivi du diabète, des troubles métaboliques et des bilans biologiques approfondis.',
      ar: 'تقييم سريري شامل، متابعة داء السكري، اضطرابات الأيض والتحاليل المخبرية المعمقة.',
      en: 'Comprehensive clinical evaluation, diabetes and metabolic care, and in-depth laboratory panels.',
    },
    doctorTitle: {
      fr: 'Spécialiste en Médecine Interne',
      ar: 'أخصائي في الطب الداخلي',
      en: 'Internal Medicine Specialist',
    },
    poleTitle: { fr: 'Pôle Médecine Interne', ar: 'قطب الطب الداخلي', en: 'Internal Medicine Unit' },
    poleSummary: {
      fr: 'Suivi global des maladies chroniques et coordination avec le laboratoire.',
      ar: 'متابعة شاملة للأمراض المزمنة بالتنسيق مع مخبر التحاليل.',
      en: 'Comprehensive chronic disease management coordinated with our laboratory.',
    },
  },
  {
    id: 'orl',
    key: 'ORL',
    icon: 'hearing',
    featured: false,
    title: { fr: 'ORL', ar: 'طب الأنف والأذن والحنجرة', en: 'ENT (ORL)' },
    subtitle: {
      fr: 'Oto-rhino-laryngologie',
      ar: 'أمراض الأذن والأنف والحنجرة',
      en: 'Ear, nose & throat',
    },
    homeDescription: {
      fr: "Prise en charge des affections de l'oreille, du nez et de la gorge chez l'adulte et l'enfant.",
      ar: 'علاج أمراض الأذن والأنف والحنجرة لدى البالغين والأطفال.',
      en: 'Treatment of ear, nose, and throat conditions in adults and children.',
    },
    description: {
      fr: "Prise en charge des affections de l'oreille, du nez et de la gorge chez l'adulte et l'enfant.",
      ar: 'التكفل بأمراض الأذن، الأنف والحنجرة لدى البالغين والأطفال.',
      en: 'Care for ear, nose, and throat disorders for both adults and children.',
    },
    doctorTitle: {
      fr: 'Spécialiste en ORL',
      ar: 'أخصائي الأنف والأذن والحنجرة',
      en: 'ENT Specialist',
    },
    poleTitle: { fr: 'Pôle ORL', ar: 'قطب الأنف والأذن والحنجرة', en: 'ENT Unit' },
    poleSummary: {
      fr: 'Explorations ORL et suivi audiométrique et sinusien.',
      ar: 'فحوصات الأذن والأنف والحنجرة ومتابعة الجيوب الأنفية.',
      en: 'ENT assessments and sinus and auditory follow-up.',
    },
  },
  {
    id: 'gastro',
    key: 'Gastro-entérologie',
    icon: 'gastroenterology',
    featured: false,
    title: { fr: 'Gastro-entérologie', ar: 'طب الجهاز الهضمي', en: 'Gastroenterology' },
    subtitle: {
      fr: 'Appareil digestif',
      ar: 'الجهاز الهضمي والكبد',
      en: 'Digestive system',
    },
    homeDescription: {
      fr: "Diagnostic et suivi des troubles digestifs, hépatiques et biliaires en coordination avec l'imagerie abdominale.",
      ar: 'تشخيص ومتابعة اضطرابات الجهاز الهضمي والكبد بالتنسيق مع تصوير البطن.',
      en: 'Diagnosis and follow-up of digestive and liver disorders coordinated with abdominal imaging.',
    },
    description: {
      fr: "Diagnostic et suivi des troubles digestifs, hépatiques et biliaires en coordination avec l'imagerie abdominale.",
      ar: 'تشخيص ومتابعة اضطرابات الجهاز الهضمي، الكبد والمرارة بالتنسيق مع التصوير الطبي للبطن.',
      en: 'Diagnosis and follow-up of digestive, hepatic, and biliary conditions coordinated with abdominal imaging.',
    },
    doctorTitle: {
      fr: 'Spécialiste en Gastro-entérologie',
      ar: 'أخصائي أمراض الجهاز الهضمي',
      en: 'Gastroenterology Specialist',
    },
    poleTitle: { fr: 'Pôle Gastro-entérologie', ar: 'قطب الجهاز الهضمي', en: 'Gastroenterology Unit' },
    poleSummary: {
      fr: 'Consultations digestives et coordination avec échographie abdominale et scanner.',
      ar: 'استشارات الجهاز الهضمي بالتنسيق مع الفحص بالصدى والسكانير.',
      en: 'Digestive consultations coordinated with abdominal ultrasound and CT scan.',
    },
  },
  {
    id: 'dentaire',
    key: 'Médecine Dentaire',
    icon: 'dentistry',
    featured: true,
    title: { fr: 'Médecine Dentaire', ar: 'طب الأسنان', en: 'Dental Medicine' },
    subtitle: {
      fr: 'Soins & bilan bucco-dentaire',
      ar: 'علاج وفحص الأسنان',
      en: 'Dental care & checkups',
    },
    homeDescription: {
      fr: 'Soins dentaires conservateurs, bilan bucco-dentaire et imagerie panoramique sur place.',
      ar: 'علاج الأسنان المحافظ، الفحص الشامل والتصوير البانورامي في عين المكان.',
      en: 'Conservative dental care, oral checkups, and on-site panoramic X-rays.',
    },
    description: {
      fr: 'Soins dentaires généraux, bilan bucco-dentaire complet et accès direct à la radiographie panoramique dentaire.',
      ar: 'علاجات الأسنان العامة، فحص شامل للفم والأسنان مع توفر الأشعة البانورامية في المركز.',
      en: 'General dental care, full oral assessments, and direct access to panoramic dental radiography.',
    },
    doctorTitle: {
      fr: 'Chirurgien-Dentiste',
      ar: 'جراح أسنان',
      en: 'Dental Surgeon',
    },
    poleTitle: { fr: 'Pôle Médecine Dentaire', ar: 'قطب طب الأسنان', en: 'Dental Care Unit' },
    poleSummary: {
      fr: 'Soins dentaires et radiographie panoramique sur site.',
      ar: 'علاجات الأسنان والأشعة البانورامية في عين المكان.',
      en: 'Dental treatments and on-site panoramic imaging.',
    },
  },
  {
    id: 'pneumologie',
    key: 'Pneumologie',
    icon: 'pulmonology',
    featured: false,
    title: { fr: 'Pneumologie', ar: 'طب الأمراض الصدرية', en: 'Pulmonology' },
    subtitle: {
      fr: 'Voies respiratoires',
      ar: 'الجهاز التنفسي والرئتين',
      en: 'Respiratory airways',
    },
    homeDescription: {
      fr: "Prise en charge de l'asthme, des allergies respiratoires et des affections pulmonaires avec imagerie thoracique sur site.",
      ar: 'التكفل بالربو، الحساسية التنفسية وأمراض الرئة مع الأشعة الصدرية في المركز.',
      en: 'Care for asthma, respiratory allergies, and lung conditions with on-site thoracic imaging.',
    },
    description: {
      fr: "Prise en charge de l'asthme, des allergies respiratoires et des affections pulmonaires avec imagerie thoracique sur site.",
      ar: 'التكفل بالربو، الحساسية التنفسية وأمراض الرئة مع التصوير الصدري في عين المكان.',
      en: 'Management of asthma, respiratory allergies, and pulmonary disorders with on-site chest imaging.',
    },
    doctorTitle: {
      fr: 'Spécialiste en Pneumologie',
      ar: 'أخصائي الأمراض الصدرية',
      en: 'Pulmonology Specialist',
    },
    poleTitle: { fr: 'Pôle Pneumologie', ar: 'قطب الأمراض الصدرية', en: 'Pulmonology Unit' },
    poleSummary: {
      fr: 'Suivi respiratoire et coordination avec radiographie et scanner thoracique.',
      ar: 'متابعة الجهاز التنفسي بالتنسيق مع الأشعة والسكانير الصدري.',
      en: 'Respiratory care coordinated with chest radiography and CT.',
    },
  },
];

export const DIAGNOSTICS: DiagnosticItem[] = [
  {
    id: 'labo',
    key: "Laboratoire d'analyses médicales",
    icon: 'biotech',
    image: CLINIC_IMAGES.lab,
    imageAlt: {
      fr: "Laboratoire d'analyses médicales",
      ar: 'مخبر التحاليل الطبية',
      en: 'Medical analysis laboratory',
    },
    featuredOnHome: true,
    title: {
      fr: "Laboratoire d'analyses médicales",
      ar: 'مخبر التحاليل الطبية',
      en: 'Medical Analysis Laboratory',
    },
    description: {
      fr: 'Prélèvements biologiques, bilans hématologiques, biochimie et sérologie réalisés sur place.',
      ar: 'أخذ العينات، تحاليل الدم، الكيمياء الحيوية والمصلية في عين المكان.',
      en: 'Biological sampling, hematology panels, biochemistry, and serology performed on site.',
    },
    homeTitle: {
      fr: "Laboratoire d'analyses médicales",
      ar: 'مخبر التحاليل الطبية',
      en: 'Medical Analysis Laboratory',
    },
    homeDescription: {
      fr: 'Bilans hématologiques, biochimiques et hormonaux avec prélèvements sur place.',
      ar: 'تحاليل الدم، الكيمياء الحيوية والهرمونات مع أخذ العينات في عين المكان.',
      en: 'Hematological, biochemical, and hormonal panels with on-site sampling.',
    },
  },
  {
    id: 'radiologie',
    key: 'Radiologie',
    icon: 'radiology',
    featuredOnHome: false,
    title: {
      fr: 'Radiologie',
      ar: 'الأشعة الرقمية',
      en: 'Radiology',
    },
    description: {
      fr: 'Radiographie numérique thoracique, ostéo-articulaire et rachidienne avec exposition maîtrisée.',
      ar: 'التصوير الرقمي للصدر، العظام والمفاصل والعمود الفقري بأدنى جرعة إشعاعية.',
      en: 'Digital chest, bone, joint, and spinal radiography with controlled radiation dosing.',
    },
  },
  {
    id: 'scanner',
    key: 'Scanner (TDM)',
    icon: 'medical_information',
    image: CLINIC_IMAGES.scanner,
    imageAlt: {
      fr: 'Scanner TDM haute précision',
      ar: 'جهاز السكانير الطبي',
      en: 'High-precision CT scanner',
    },
    featuredOnHome: true,
    title: {
      fr: 'Scanner (TDM)',
      ar: 'السكانير (TDM)',
      en: 'CT Scanner (TDM)',
    },
    homeTitle: {
      fr: 'Scanner (TDM) & Radiologie',
      ar: 'السكانير والأشعة الرقمية',
      en: 'CT Scanner & Radiology',
    },
    description: {
      fr: 'Tomodensitométrie haute précision pour les examens cérébraux, thoraciques, abdominaux et rachidiens.',
      ar: 'تصوير مقطعي عالي الدقة لفحوصات الدماغ، الصدر، البطن والعمود الفقري.',
      en: 'High-precision computed tomography for brain, chest, abdominal, and spinal examinations.',
    },
    homeDescription: {
      fr: 'Imagerie en coupes haute résolution, radiographie conventionnelle et panoramique dentaire.',
      ar: 'تصوير مقطعي عالي الدقة، أشعة تقليدية وبانوراما الأسنان.',
      en: 'High-resolution cross-sectional imaging, conventional X-rays, and dental panoramic scans.',
    },
  },
  {
    id: 'mammographie',
    key: 'Mammographie',
    icon: 'medical_services',
    featuredOnHome: false,
    title: {
      fr: 'Mammographie',
      ar: 'تصوير الثدي (الماموغرافيا)',
      en: 'Mammography',
    },
    description: {
      fr: 'Imagerie sénologique de dépistage et de diagnostic dans un espace dédié et confidentiel.',
      ar: 'تصوير الثدي للكشف المبكر والتشخيص في فضاء مخصص يحفظ الخصوصية.',
      en: 'Screening and diagnostic breast imaging in a dedicated, confidential suite.',
    },
  },
  {
    id: 'echographie',
    key: 'Échographie et Doppler',
    icon: 'monitor_heart',
    image: CLINIC_IMAGES.ultrasound,
    imageAlt: {
      fr: 'Échographie et Doppler',
      ar: 'الفحص بالصدى والدوبلر',
      en: 'Ultrasound and Doppler',
    },
    featuredOnHome: true,
    title: {
      fr: 'Échographie et Doppler',
      ar: 'الفحص بالصدى والدوبلر',
      en: 'Ultrasound & Doppler',
    },
    homeTitle: {
      fr: 'Échographie, Doppler & Mammographie',
      ar: 'الفحص بالصدى، الدوبلر والماموغرافيا',
      en: 'Ultrasound, Doppler & Mammography',
    },
    description: {
      fr: 'Échographies abdominales, pelviennes, obstétricales et explorations vasculaires par écho-Doppler.',
      ar: 'الفحص بالصدى للبطن، الحوض، الحمل واستكشاف الأوعية الدموية بالدوبلر.',
      en: 'Abdominal, pelvic, and obstetric ultrasounds and vascular Doppler examinations.',
    },
    homeDescription: {
      fr: 'Explorations vasculaires, échographies générales et dépistage sénologique.',
      ar: 'فحوصات الأوعية الدموية، الفحص العام بالصدى والكشف الطبي للثدي.',
      en: 'Vascular studies, general ultrasound, and breast screening.',
    },
  },
  {
    id: 'panoramique',
    key: 'Panoramique dentaire',
    icon: 'dentistry',
    featuredOnHome: false,
    title: {
      fr: 'Panoramique dentaire',
      ar: 'الأشعة البانورامية للأسنان',
      en: 'Dental Panoramic X-Ray',
    },
    description: {
      fr: 'Cliché panoramique complet des arcades dentaires et des mâchoires pour le bilan odontologique.',
      ar: 'صورة بانورامية كاملة للفكين والأسنان للتشخيص الدقيق قبل العلاج.',
      en: 'Full panoramic imaging of the dental arches and jaws for comprehensive dental evaluation.',
    },
  },
];

export const UI_COPY = {
  brandName: {
    fr: 'Centre Dr. MOULA',
    ar: 'مركز الدكتور مولا',
    en: 'Dr. MOULA Center',
  },
  brandLocation: {
    fr: 'Ouled Yaich, Blida',
    ar: 'أولاد يعيش، البليدة',
    en: 'Ouled Yaich, Blida',
  },
  nav: {
    home: { fr: 'Accueil', ar: 'الرئيسية', en: 'Home' },
    specialties: { fr: 'Spécialités', ar: 'التخصصات', en: 'Specialties' },
    diagnostics: { fr: 'Diagnostic', ar: 'التشخيص', en: 'Diagnostics' },
    team: { fr: 'Équipe médicale', ar: 'الفريق الطبي', en: 'Medical Team' },
    contact: { fr: 'Contact', ar: 'اتصل بنا', en: 'Contact' },
    ctaRdv: { fr: 'Prendre rendez-vous', ar: 'حجز موعد', en: 'Book Appointment' },
  },
  home: {
    heroTitle: {
      fr: 'Centre de Diagnostic Médical et Soins Dr. MOULA',
      ar: 'مركز الدكتور مولا للتشخيص الطبي والعلاج',
      en: 'Dr. MOULA Medical Diagnostic & Care Center',
    },
    heroSub: {
      fr: "Un pôle pluridisciplinaire dédié aux consultations spécialisées, à l'imagerie médicale avancée et aux analyses biologiques au cœur d'Ouled Yaich.",
      ar: 'قطب طبي متعدد التخصصات للاستشارات الطبية المتخصصة، التصوير الطبي المتقدم والتحاليل البيولوجية في قلب أولاد يعيش.',
      en: 'A multi-specialty medical center dedicated to specialist consultations, advanced medical imaging, and laboratory testing in the heart of Ouled Yaich.',
    },
    heroCtaPrimary: {
      fr: 'Demander un rendez-vous',
      ar: 'طلب موعد طبي',
      en: 'Request Appointment',
    },
    heroCtaSecondary: {
      fr: 'Services de diagnostic',
      ar: 'خدمات التشخيص',
      en: 'Diagnostic Services',
    },
    heroImageAlt: {
      fr: 'Accueil et espace de consultation du Centre Dr. MOULA',
      ar: 'قاعة الاستقبال والاستشارة في مركز الدكتور مولا',
      en: 'Reception and consultation lounge at Dr. MOULA Medical Center',
    },
    introImageAlt: {
      fr: 'Cabinet de consultation médicale',
      ar: 'عيادة الاستشارة الطبية',
      en: 'Medical consultation office',
    },
    introTitle: {
      fr: 'Une prise en charge coordonnée, du diagnostic au suivi',
      ar: 'رعاية طبية منسقة من التشخيص الدقيق إلى المتابعة',
      en: 'Coordinated medical care, from diagnosis to follow-up',
    },
    introBody: {
      fr: "Le Centre Dr. MOULA réunit sur un même site neuf spécialités médicales et un plateau technique complet d'imagerie et de biologie médicale. Cette proximité facilite votre parcours de soins et réduit les délais d'orientation.",
      ar: 'يجمع مركز الدكتور مولا في موقع واحد تسعة تخصصات طبية مع منصة تقنية متكاملة للتصوير الطبي والتحاليل المخبرية، مما يسهل مساركم العلاجي ويقلل من آجال التوجيه الطبي.',
      en: 'Dr. MOULA Center brings together nine medical specialties and a full imaging and clinical laboratory platform under one roof, streamlining your care pathway and shortening referral times.',
    },
    statSpec: {
      fr: 'Spécialités médicales',
      ar: 'تخصصاً طبياً',
      en: 'Medical specialties',
    },
    statDiag: {
      fr: 'Pôles de diagnostic',
      ar: 'أقطاب للتشخيص',
      en: 'Diagnostic units',
    },
    statLang: {
      fr: 'Accueil multilingue',
      ar: 'استقبال متعدد اللغات',
      en: 'Multilingual reception',
    },
    specTitle: {
      fr: 'Spécialités médicales',
      ar: 'التخصصات الطبية',
      en: 'Medical Specialties',
    },
    specSub: {
      fr: "Consultations spécialisées pour l'enfant, l'adulte et le suivi des pathologies chroniques.",
      ar: 'استشارات متخصصة للأطفال والبالغين ومتابعة الأمراض المزمنة.',
      en: 'Specialist consultations for children, adults, and chronic condition management.',
    },
    specAll: {
      fr: 'Voir les 9 spécialités',
      ar: 'عرض التخصصات التسعة',
      en: 'View all 9 specialties',
    },
    diagTitle: {
      fr: 'Plateau technique & Diagnostic',
      ar: 'المنصة التقنية والتشخيص',
      en: 'Technical Platform & Diagnostics',
    },
    diagSub: {
      fr: "Examens d'imagerie médicale et analyses de laboratoire réalisés directement au sein du centre.",
      ar: 'فحوصات التصوير الطبي والتحاليل المخبرية تُجرى مباشرة داخل المركز.',
      en: 'Medical imaging exams and laboratory testing performed directly on site.',
    },
    diagAll: {
      fr: 'Explorer tous les examens',
      ar: 'استكشاف جميع الفحوصات',
      en: 'Explore all exams',
    },
    teamTitle: {
      fr: 'Équipe médicale par pôle',
      ar: 'الفريق الطبي حسب القطب',
      en: 'Medical Team by Unit',
    },
    teamSub: {
      fr: 'Des médecins spécialistes dédiés, dont les créneaux de consultation sont confirmés par notre secrétariat.',
      ar: 'أطباء أخصائيون متفرغون، يتم تأكيد مواعيد استشاراتهم مباشرة عبر الأمانة الطبية.',
      en: 'Dedicated specialist physicians whose consultation slots are confirmed by our reception desk.',
    },
    teamAll: {
      fr: "Consulter l'annuaire",
      ar: 'تصفح الدليل الطبي',
      en: 'View full directory',
    },
    ctaBannerTitle: {
      fr: "Besoin d'une consultation ou d'un examen d'imagerie ?",
      ar: 'هل تحتاج إلى استشارة طبية أو فحص بالأشعة؟',
      en: 'Need a consultation or imaging exam?',
    },
    ctaBannerSub: {
      fr: "Envoyez votre demande en ligne : notre secrétariat à Ouled Yaich vous recontacte pour confirmer l'horaire.",
      ar: 'أرسل طلبك عبر الإنترنت: سيتصل بك فريق الاستقبال في أولاد يعيش لتأكيد الموعد الدقيق.',
      en: 'Send your request online: our Ouled Yaich reception team will call back to confirm your exact time.',
    },
    ctaContact: {
      fr: 'Accès & Contact',
      ar: 'الموقع والاتصال',
      en: 'Location & Contact',
    },
  },
  specialtiesPage: {
    title: {
      fr: 'Spécialités Médicales',
      ar: 'التخصصات الطبية',
      en: 'Medical Specialties',
    },
    sub: {
      fr: 'Neuf pôles de consultation assurés sur rendez-vous au Centre Dr. MOULA, en lien direct avec notre plateau de diagnostic et de biologie médicale.',
      ar: 'تسعة أقطاب استشارية متوفرة بموعد مسبق في مركز الدكتور مولا، مع تنسيق مباشر مع منصة التصوير الطبي والمخبر.',
      en: 'Nine consultation units available by appointment at Dr. MOULA Center, directly connected with our imaging and biology platform.',
    },
    cardAction: {
      fr: 'Demander un rendez-vous',
      ar: 'طلب موعد',
      en: 'Request Appointment',
    },
  },
  diagnosticsPage: {
    title: {
      fr: 'Services de Diagnostic & Imagerie',
      ar: 'خدمات التشخيص والتصوير الطبي',
      en: 'Diagnostic & Imaging Services',
    },
    sub: {
      fr: "Six pôles techniques complémentaires regroupés au Centre Dr. MOULA pour des examens d'imagerie médicale et de biologie de précision.",
      ar: 'ستة أقطاب تقنية متكاملة مجمعة في مركز الدكتور مولا لإجراء فحوصات الأشعة والتحاليل الطبية بدقة عالية.',
      en: 'Six complementary technical units brought together at Dr. MOULA Center for high-precision imaging and laboratory diagnostics.',
    },
  },
  teamPage: {
    title: {
      fr: 'Annuaire des Médecins & Pôles',
      ar: 'دليل الأطباء والأقطاب الطبية',
      en: 'Physicians & Units Directory',
    },
    sub: {
      fr: 'Retrouvez nos médecins spécialistes par discipline. Les jours et horaires de consultation sont communiqués et confirmés directement par le secrétariat médical.',
      ar: 'تعرّف على أطبائنا الأخصائيين حسب التخصص. يتم تأكيد أيام وساعات الاستشارة مباشرة عبر الأمانة الطبية.',
      en: 'Browse our specialist physicians by discipline. Consultation days and hours are confirmed directly by our medical reception.',
    },
    filterLabel: {
      fr: 'Filtrer par spécialité',
      ar: 'تصفية حسب التخصص',
      en: 'Filter by specialty',
    },
    filterAll: {
      fr: 'Toutes les spécialités',
      ar: 'جميع التخصصات',
      en: 'All specialties',
    },
    byAppointment: {
      fr: 'Sur rendez-vous',
      ar: 'بموعد مسبق',
      en: 'By appointment',
    },
    availability: {
      fr: 'Disponibilité : confirmée par le secrétariat selon votre date souhaitée.',
      ar: 'التوفر: يتم تأكيده من قبل الأمانة الطبية حسب التاريخ المطلوب.',
      en: 'Availability: confirmed by reception based on your preferred date.',
    },
  },
  appointmentPage: {
    title: {
      fr: 'Demande de rendez-vous',
      ar: 'طلب موعد طبي',
      en: 'Appointment Request',
    },
    sub: {
      fr: "Sélectionnez votre spécialité ou examen et indiquez vos coordonnées. Le secrétariat du Centre Dr. MOULA vous contactera pour confirmer l'horaire exact.",
      ar: 'اختر التخصص أو الفحص المطلوب وأدخل بياناتك. سيتصل بك فريق الأمانة بمركز الدكتور مولا لتأكيد الساعة الدقيقة.',
      en: 'Select your specialty or exam and enter your contact details. Dr. MOULA Center reception will contact you to confirm the exact time.',
    },
    serviceLabel: {
      fr: 'Spécialité ou service de diagnostic',
      ar: 'التخصص أو خدمة التشخيص',
      en: 'Specialty or diagnostic service',
    },
    servicePlaceholder: {
      fr: 'Choisir une spécialité ou un examen',
      ar: 'اختر تخصصاً أو فحصاً',
      en: 'Choose a specialty or exam',
    },
    groupSpecs: {
      fr: 'Spécialités médicales',
      ar: 'التخصصات الطبية',
      en: 'Medical specialties',
    },
    groupDiag: {
      fr: 'Diagnostic & Imagerie',
      ar: 'التشخيص والتصوير الطبي',
      en: 'Diagnostics & Imaging',
    },
    doctorLabel: {
      fr: 'Médecin ou pôle concerné',
      ar: 'الطبيب أو القطب المعني',
      en: 'Physician or unit',
    },
    doctorOptions: [
      {
        value: 'Médecin spécialiste disponible du pôle',
        fr: 'Médecin spécialiste disponible du pôle',
        ar: 'الطبيب الأخصائي المتاح في القطب',
        en: 'Available specialist physician in unit',
      },
      {
        value: "Équipe d'imagerie médicale",
        fr: "Équipe d'imagerie médicale",
        ar: 'فريق التصوير الطبي والأشعة',
        en: 'Medical imaging team',
      },
      {
        value: 'Équipe du laboratoire',
        fr: 'Équipe du laboratoire',
        ar: 'فريق مخبر التحاليل الطبية',
        en: 'Laboratory team',
      },
    ],
    dateLabel: {
      fr: 'Date souhaitée',
      ar: 'التاريخ المطلوب',
      en: 'Preferred date',
    },
    dateNote: {
      fr: 'Sous réserve de confirmation par le secrétariat du centre.',
      ar: 'رهن بتأكيد الأمانة الطبية للمركز.',
      en: 'Subject to confirmation by the center reception.',
    },
    nameLabel: {
      fr: 'Nom et prénom du patient',
      ar: 'الاسم واللقب للمريض',
      en: 'Patient full name',
    },
    namePlaceholder: {
      fr: 'Ex. : Amine Benali',
      ar: 'مثال: أمين بن علي',
      en: 'e.g., Amine Benali',
    },
    phoneLabel: {
      fr: 'Téléphone / WhatsApp',
      ar: 'رقم الهاتف / واتساب',
      en: 'Phone / WhatsApp',
    },
    submitBtn: {
      fr: 'Confirmer la demande',
      ar: 'تأكيد طلب الموعد',
      en: 'Confirm Request',
    },
    confTitle: {
      fr: 'Demande enregistrée',
      ar: 'تم تسجيل الطلب بنجاح',
      en: 'Request Registered',
    },
    confSub: {
      fr: "Notre secrétariat vous rappellera pour confirmer l'horaire exact.",
      ar: 'سيتصل بك فريق الأمانة لتأكيد التوقيت الدقيق للموعد.',
      en: 'Our reception team will call you to confirm the exact time slot.',
    },
    confService: { fr: 'Spécialité / Examen', ar: 'التخصص / الفحص', en: 'Specialty / Exam' },
    confDoctor: { fr: 'Pôle / Équipe', ar: 'القطب / الفريق', en: 'Unit / Team' },
    confDate: { fr: 'Date souhaitée', ar: 'التاريخ المطلوب', en: 'Preferred date' },
    confPatient: { fr: 'Patient', ar: 'المريض', en: 'Patient' },
    confPhone: { fr: 'Téléphone', ar: 'الهاتف', en: 'Phone' },
    newRequestBtn: {
      fr: 'Faire une autre demande',
      ar: 'تقديم طلب آخر',
      en: 'Submit Another Request',
    },
    backHomeBtn: {
      fr: "Retour à l'accueil",
      ar: 'العودة إلى الرئيسية',
      en: 'Back to Home',
    },
    sideTitle: {
      fr: 'Comment fonctionne la confirmation ?',
      ar: 'كيف يتم تأكيد الموعد؟',
      en: 'How does confirmation work?',
    },
    sideBody: {
      fr: "Afin de garantir des créneaux fiables pour chaque consultation et examen d'imagerie, les rendez-vous sont validés directement par notre équipe d'accueil.",
      ar: 'لضمان مواعيد دقيقة وموثوقة لكل استشارة طبية أو فحص بالأشعة، يتم تأكيد جميع المواعيد مباشرة من طرف فريق الاستقبال.',
      en: 'To ensure reliable time slots for every consultation and imaging exam, appointments are confirmed directly by our reception staff.',
    },
    sidePhoneTitle: {
      fr: 'Accueil téléphonique',
      ar: 'الاستقبال الهاتفي',
      en: 'Phone Reception',
    },
    sideWhatsappTitle: {
      fr: 'WhatsApp Secrétariat',
      ar: 'واتساب الأمانة',
      en: 'Reception WhatsApp',
    },
    sideAddressTitle: {
      fr: 'Adresse du centre',
      ar: 'عنوان المركز',
      en: 'Center Address',
    },
    validationErrorPhone: {
      fr: 'Veuillez saisir un numéro de téléphone valide (au moins 8 chiffres).',
      ar: 'يرجى إدخال رقم هاتف صحيح (8 أرقام على الأقل).',
      en: 'Please enter a valid phone number (at least 8 digits).',
    },
    validationErrorDate: {
      fr: 'Veuillez sélectionner une date à venir.',
      ar: 'يرجى اختيار تاريخ حالي أو مستقبلي.',
      en: 'Please select today or a future date.',
    },
    recentRequestsTitle: {
      fr: 'Vos demandes récentes',
      ar: 'طلباتك الأخيرة',
      en: 'Your recent requests',
    },
    clearRecent: {
      fr: 'Effacer',
      ar: 'مسح',
      en: 'Clear',
    },
  },
  contactPage: {
    title: {
      fr: 'Contact & Localisation',
      ar: 'الاتصال والموقع',
      en: 'Contact & Location',
    },
    sub: {
      fr: "Retrouvez les coordonnées du secrétariat médical et l'itinéraire vers le Centre Dr. MOULA à Ouled Yaich, Blida.",
      ar: 'تجدون هنا معلومات الاتصال بالأمانة الطبية ومسار الوصول إلى مركز الدكتور مولا في أولاد يعيش، البليدة.',
      en: 'Find medical reception contact details and directions to Dr. MOULA Center in Ouled Yaich, Blida.',
    },
    addressCardTitle: {
      fr: 'Adresse du centre',
      ar: 'عنوان المركز',
      en: 'Center Address',
    },
    addressCardSub: {
      fr: 'Ouled Yaich, Wilaya de Blida',
      ar: 'أولاد يعيش، ولاية البليدة',
      en: 'Ouled Yaich, Blida Province',
    },
    phoneCardTitle: {
      fr: 'Téléphone & Secrétariat',
      ar: 'الهاتف والأمانة الطبية',
      en: 'Phone & Reception',
    },
    phoneCardSub: {
      fr: 'Accueil et prise de rendez-vous',
      ar: 'الاستقبال وحجز المواعيد',
      en: 'Reception and appointment booking',
    },
    whatsappTitle: {
      fr: 'Contact WhatsApp',
      ar: 'التواصل عبر واتساب',
      en: 'WhatsApp Contact',
    },
    whatsappSub: {
      fr: 'Renseignements et confirmation de rendez-vous',
      ar: 'الاستفسارات وتأكيد المواعيد الطبية',
      en: 'Inquiries and appointment confirmations',
    },
    whatsappBtn: {
      fr: 'Écrire sur WhatsApp',
      ar: 'المراسلة عبر واتساب',
      en: 'Message on WhatsApp',
    },
    mapTitle: {
      fr: "Plan d'accès — Google Maps",
      ar: 'خريطة الوصول — خرائط جوجل',
      en: 'Access Map — Google Maps',
    },
    mapBtn: {
      fr: "Ouvrir l'itinéraire dans Google Maps",
      ar: 'فتح المسار في خرائط جوجل',
      en: 'Open Directions in Google Maps',
    },
    mapFooterNote: {
      fr: "Accès direct depuis l'axe principal d'Ouled Yaich.",
      ar: 'وصول مباشر من المحور الرئيسي لأولاد يعيش.',
      en: 'Direct access from the main Ouled Yaich avenue.',
    },
  },
  footer: {
    desc: {
      fr: 'Centre de Diagnostic Médical et Soins pluridisciplinaire.',
      ar: 'مركز متعدد التخصصات للتشخيص الطبي والعلاج.',
      en: 'Multi-specialty Medical Diagnostic and Care Center.',
    },
    addressTitle: {
      fr: 'Adresse & Contact',
      ar: 'العنوان والاتصال',
      en: 'Address & Contact',
    },
    receptionLabel: {
      fr: 'Secrétariat :',
      ar: 'الأمانة:',
      en: 'Reception:',
    },
    navTitle: {
      fr: 'Navigation',
      ar: 'التصفح',
      en: 'Navigation',
    },
    navPlan: {
      fr: 'Contact & Plan',
      ar: 'الاتصال والموقع',
      en: 'Contact & Map',
    },
  },
} as const;
