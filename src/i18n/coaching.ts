import type { Lang } from "./utils";

export interface CoachingContent {
  metaTitle: string;
  metaDescription: string;
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    paragraphs: string[];
    ctaPrimary: string;
    ctaSecondary: string;
    visualAlt: string;
  };
  services: {
    index: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    items: { number: string; title: string; points: string[] }[];
  };
  plans: {
    index: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    items: { number: string; title: string; description: string }[];
    cta: string;
    note: string;
  };
  approach: {
    index: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    steps: { number: string; title: string; description: string }[];
    note: string;
  };
}

const fr: CoachingContent = {
  metaTitle: "Coaching & Mentorat étudiant | BMCreativ",
  metaDescription:
    "BMCreativ accompagne étudiants et jeunes diplômés : coaching en développement informatique, accompagnement PFE, coaching UI/UX et préparation à la soutenance.",
  hero: {
    eyebrow: "Dossier BM · Coaching & Mentorat",
    title: "Coaching & Mentorat",
    subtitle: "De l'idée au projet, de l'apprentissage à la maîtrise.",
    paragraphs: [
      "BMCreativ propose un accompagnement personnalisé aux étudiants et futurs diplômés dans leur parcours académique et leurs projets de fin d'études (PFE).",
      "Grâce à une approche orientée pratique, nous aidons les étudiants à structurer leurs idées, approfondir leurs compétences techniques, concevoir leurs solutions et gagner en autonomie dans la réalisation de leurs projets.",
    ],
    ctaPrimary: "Demander un accompagnement",
    ctaSecondary: "Voir les formules",
    visualAlt:
      "Parcours d'accompagnement BMCreativ : comprendre, structurer, construire, maîtriser.",
  },
  services: {
    index: "01",
    eyebrow: "Prestations",
    title: "Un accompagnement sur mesure.",
    subtitle:
      "Des séances adaptées au niveau et aux objectifs de chaque étudiant.",
    items: [
      {
        number: "01",
        title: "Coaching en développement informatique",
        points: [
          "HTML, CSS, JavaScript, React.js",
          "PHP, Laravel, Node.js",
          "Java, Spring Boot",
          "Python, C#, ASP.NET Core",
          "API REST, bases de données, architecture logicielle",
        ],
      },
      {
        number: "02",
        title: "Accompagnement PFE",
        points: [
          "Définition et cadrage du sujet",
          "Analyse des besoins et cahier des charges",
          "UML et conception technique",
          "Choix des technologies",
          "Architecture et développement",
          "Tests, validation et déploiement",
        ],
      },
      {
        number: "03",
        title: "Coaching UI/UX & Design",
        points: [
          "UX Research et analyse utilisateur",
          "Wireframes et prototypage",
          "Figma et design systems",
          "Conception d'interfaces web et mobile",
        ],
      },
      {
        number: "04",
        title: "Préparation à la soutenance",
        points: [
          "Structuration du mémoire",
          "Préparation du support PowerPoint",
          "Démonstration du projet",
          "Simulation de soutenance",
          "Préparation aux questions du jury",
        ],
      },
    ],
  },
  plans: {
    index: "02",
    eyebrow: "Formules",
    title: "Trois formules simples.",
    subtitle:
      "Des séances à distance ou en présentiel, selon vos disponibilités.",
    items: [
      {
        number: "01",
        title: "Coaching individuel",
        description: "Séances personnalisées selon les difficultés.",
      },
      {
        number: "02",
        title: "Accompagnement PFE",
        description:
          "Suivi régulier du projet, de la conception à la soutenance.",
      },
      {
        number: "03",
        title: "Mentorat technique",
        description:
          "Suivi sur plusieurs semaines pour progresser sur une technologie.",
      },
    ],
    cta: "Discuter de votre besoin",
    note: "Séances à distance ou en présentiel, selon vos disponibilités.",
  },
  approach: {
    index: "03",
    eyebrow: "Méthode",
    title: "Notre approche.",
    subtitle:
      "Guider l'étudiant sans réaliser son travail académique à sa place.",
    steps: [
      {
        number: "01",
        title: "Comprendre",
        description: "Analyser le besoin et identifier les difficultés.",
      },
      {
        number: "02",
        title: "Structurer",
        description: "Organiser le travail et définir une démarche.",
      },
      {
        number: "03",
        title: "Construire",
        description: "Apprendre en réalisant des étapes concrètes.",
      },
      {
        number: "04",
        title: "Maîtriser",
        description:
          "Devenir capable d'expliquer, défendre et faire évoluer son projet.",
      },
    ],
    note: "L'objectif est de guider l'étudiant sans réaliser son travail académique à sa place.",
  },
};

const en: CoachingContent = {
  metaTitle: "Student Coaching & Mentoring | BMCreativ",
  metaDescription:
    "BMCreativ supports students and graduates: software development coaching, graduation project (PFE) supervision, UI/UX coaching and defence preparation.",
  hero: {
    eyebrow: "BM Dossier · Coaching & Mentoring",
    title: "Coaching & Mentoring",
    subtitle: "From idea to project, from learning to mastery.",
    paragraphs: [
      "BMCreativ offers personalised support to students and future graduates throughout their academic journey and final-year projects.",
      "With a practice-oriented approach, we help students structure their ideas, deepen their technical skills, design their solutions and gain autonomy in delivering their projects.",
    ],
    ctaPrimary: "Request support",
    ctaSecondary: "View plans",
    visualAlt:
      "BMCreativ coaching path: understand, structure, build, master.",
  },
  services: {
    index: "01",
    eyebrow: "Services",
    title: "Tailored support.",
    subtitle: "Sessions adapted to each student's level and goals.",
    items: [
      {
        number: "01",
        title: "Software development coaching",
        points: [
          "HTML, CSS, JavaScript, React.js",
          "PHP, Laravel, Node.js",
          "Java, Spring Boot",
          "Python, C#, ASP.NET Core",
          "REST APIs, databases, software architecture",
        ],
      },
      {
        number: "02",
        title: "Graduation project supervision",
        points: [
          "Topic definition and scoping",
          "Requirements analysis and specification",
          "UML and technical design",
          "Technology selection",
          "Architecture and development",
          "Testing, validation and deployment",
        ],
      },
      {
        number: "03",
        title: "UI/UX & Design coaching",
        points: [
          "UX research and user analysis",
          "Wireframes and prototyping",
          "Figma and design systems",
          "Web and mobile interface design",
        ],
      },
      {
        number: "04",
        title: "Defence preparation",
        points: [
          "Dissertation structuring",
          "PowerPoint presentation preparation",
          "Project demonstration",
          "Mock defence session",
          "Jury question preparation",
        ],
      },
    ],
  },
  plans: {
    index: "02",
    eyebrow: "Plans",
    title: "Three simple plans.",
    subtitle: "Remote or on-site sessions, according to your availability.",
    items: [
      {
        number: "01",
        title: "Individual coaching",
        description: "Personalised sessions based on your difficulties.",
      },
      {
        number: "02",
        title: "Graduation project supervision",
        description:
          "Regular follow-up from design to defence.",
      },
      {
        number: "03",
        title: "Technical mentoring",
        description:
          "Multi-week follow-up to progress on a technology.",
      },
    ],
    cta: "Discuss your needs",
    note: "Remote or on-site sessions, according to your availability.",
  },
  approach: {
    index: "03",
    eyebrow: "Method",
    title: "Our approach.",
    subtitle:
      "Guiding the student without doing their academic work for them.",
    steps: [
      {
        number: "01",
        title: "Understand",
        description: "Analyse the need and identify difficulties.",
      },
      {
        number: "02",
        title: "Structure",
        description: "Organise the work and define a method.",
      },
      {
        number: "03",
        title: "Build",
        description: "Learn by completing concrete steps.",
      },
      {
        number: "04",
        title: "Master",
        description:
          "Become able to explain, defend and evolve the project.",
      },
    ],
    note: "The goal is to guide the student without doing their academic work for them.",
  },
};

const ar: CoachingContent = {
  metaTitle: "التدريب والإرشاد للطلبة | BMCreativ",
  metaDescription:
    "ترافق BMCreativ الطلبة والخريجين بمقاربة عملية: تدريب في تطوير البرمجيات، مواكبة مشاريع نهاية الدراسة (PFE)، تدريب UI/UX والتحضير للمناقشة.",
  hero: {
    eyebrow: "ملف BM · التدريب والإرشاد",
    title: "التدريب والإرشاد",
    subtitle: "من الفكرة إلى المشروع، ومن التعلم إلى الإتقان.",
    paragraphs: [
      "تقدم BMCreativ مواكبة شخصية للطلبة والخريجين في مسارهم الأكاديمي ومشاريع نهاية الدراسة.",
      "من خلال مقاربة عملية، نساعد الطلبة على تنظيم أفكارهم، وتعميق مهاراتهم التقنية، وتصميم حلولهم، واكتساب الاستقلالية في إنجاز مشاريعهم.",
    ],
    ctaPrimary: "اطلب مواكبة",
    ctaSecondary: "اطلع على الصيغ",
    visualAlt: "مسار المواكبة مع BMCreativ: الفهم، الهيكلة، البناء، الإتقان.",
  },
  services: {
    index: "01",
    eyebrow: "الخدمات",
    title: "مواكبة حسب الحاجة.",
    subtitle: "حصص ملائمة لمستوى وأهداف كل طالب.",
    items: [
      {
        number: "01",
        title: "تدريب في تطوير البرمجيات",
        points: [
          "HTML, CSS, JavaScript, React.js",
          "PHP, Laravel, Node.js",
          "Java, Spring Boot",
          "Python, C#, ASP.NET Core",
          "API REST، قواعد البيانات، هندسة البرمجيات",
        ],
      },
      {
        number: "02",
        title: "مواكبة مشروع نهاية الدراسة",
        points: [
          "تحديد الموضوع وتأطيره",
          "تحليل الاحتياجات ودفتر الشروط",
          "UML والتصميم التقني",
          "اختيار التقنيات",
          "الهندسة والتطوير",
          "الاختبار والتحقق والنشر",
        ],
      },
      {
        number: "03",
        title: "تدريب UI/UX والتصميم",
        points: [
          "بحث تجربة المستخدم وتحليل المستخدمين",
          "النماذج الأولية والتخطيط",
          "Figma وأنظمة التصميم",
          "تصميم واجهات الويب والجوال",
        ],
      },
      {
        number: "04",
        title: "التحضير للمناقشة",
        points: [
          "هيكلة المذكرة",
          "إعداد عرض PowerPoint",
          "عرض المشروع",
          "محاكاة المناقشة",
          "التحضير لأسئلة اللجنة",
        ],
      },
    ],
  },
  plans: {
    index: "02",
    eyebrow: "الصيغ",
    title: "ثلاث صيغ بسيطة.",
    subtitle: "حصص عن بعد أو حضورياً، حسب إمكانياتكم.",
    items: [
      {
        number: "01",
        title: "تدريب فردي",
        description: "حصص شخصية حسب الصعوبات.",
      },
      {
        number: "02",
        title: "مواكبة مشروع نهاية الدراسة",
        description: "متابعة منتظمة للمشروع من التصميم إلى المناقشة.",
      },
      {
        number: "03",
        title: "إرشاد تقني",
        description: "متابعة على عدة أسابيع للتقدم في تقنية معينة.",
      },
    ],
    cta: "لنتحدث عن احتياجك",
    note: "حصص عن بعد أو حضورياً، حسب إمكانياتكم.",
  },
  approach: {
    index: "03",
    eyebrow: "المنهج",
    title: "مقاربتنا.",
    subtitle: "مرافقة الطالب دون إنجاز عمله الأكاديمي مكانه.",
    steps: [
      {
        number: "01",
        title: "الفهم",
        description: "تحليل الحاجة وتحديد الصعوبات.",
      },
      {
        number: "02",
        title: "الهيكلة",
        description: "تنظيم العمل وتحديد المنهجية.",
      },
      {
        number: "03",
        title: "البناء",
        description: "التعلم عبر إنجاز خطوات ملموسة.",
      },
      {
        number: "04",
        title: "الإتقان",
        description: "القدرة على شرح المشروع والدفاع عنه وتطويره.",
      },
    ],
    note: "الهدف هو مرافقة الطالب دون إنجاز عمله الأكاديمي مكانه.",
  },
};

const content: Record<Lang, CoachingContent> = { fr, en, ar };

export function getCoachingContent(lang: Lang) {
  return content[lang];
}
