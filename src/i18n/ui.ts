import type { Lang } from "./utils";

const ui = {
  fr: {
    topbar: {
      left: "Bureau d'études digitales",
      right: "Alger, Algérie · 20+ ans de pratique",
    },
    header: {
      cta: "Demander un devis",
      menu: "Index",
    },
    hero: {
      eyebrow: "Dossier BM · Études & réalisations",
      titleLead: "Nous concevons des",
      titleEmphasis: "systèmes durables.",
      ctaPrimary: "Déposer un dossier",
      ctaSecondary: "Consulter les planches",
      spec: "Échelle 1:1 · Rév. 2026",
      plateLabel: "Pl. 01 / Fiche produit",
      plateCaption: "Hissabi Free",
      plateAlt: "Capture d'écran du tableau de bord de l'application Hissabi Free",
      plateNote: "Étude & réalisation — BMCreativ",
      metrics: [
        { value: "20+", label: "Années de pratique" },
        { value: "+200", label: "Projets livrés" },
        { value: "+500", label: "Apprenants formés" },
        { value: "+100", label: "Interventions de maintenance" },
      ],
    },
    manifesto: {
      label: "Note d'intention",
      quote:
        "Un outil juste naît d'une lecture rigoureuse du réel. Nous dessinons la structure avant la surface.",
      signature: "BMCreativ — Méthode",
    },
    projects: {
      index: "01",
      eyebrow: "Planches · Réalisations",
      title: "Quelques exemples de nos réalisations.",
      subtitle:
        "Chaque produit part d'un cahier des charges précis, puis d'une exécution sans surplus.",
      edition: "Planche",
      cta: "Étudier votre dossier",
    },
    solutions: {
      index: "02",
      eyebrow: "Systèmes",
      title: "L'ingénierie comme discipline.",
      subtitle:
        "Des architectures pensées pour la charge réelle, la clarté d'usage et la longévité.",
      cta: "Examiner le besoin",
    },
    services: {
      index: "03",
      eyebrow: "Pôles de compétence",
      title: "Quatre pôles, un seul atelier.",
      subtitle:
        "De la spécification à la mise en service, chaque discipline répond à une exigence commune.",
      cta: "Prendre contact",
    },
    academies: {
      index: "04",
      eyebrow: "Transmission",
      title: "Former celles et ceux qui bâtissent demain.",
      subtitle:
        "Développement web, design graphique, web design et motion design. Institutions et académies avec lesquelles nous avons travaillé :",
      caption: "Institutions partenaires",
      cta: "Demander le syllabus",
    },
    motion: {
      index: "05",
      eyebrow: "Calibration · Mouvement",
      title: "Le mouvement, mesuré.",
      subtitle:
        "Identités visuelles, interfaces et animations : une trajectoire exacte, jamais un effet gratuit.",
      hint: "Déplacez les points de contrôle : la courbe se recalcule en temps réel.",
      play: "Rejouer",
      cta: "Étudier votre identité",
    },
    about: {
      index: "06",
      eyebrow: "Le bureau",
      title: "Vingt ans de méthode.",
      experienceCaption: "Années de pratique dans l'univers du numérique",
      expertiseLabel: "Domaines d'intervention",
      cta: "Engager la conversation",
    },
    contact: {
      index: "07",
      eyebrow: "Ouverture de dossier",
      headingLead: "Décrivez-nous votre",
      headingEmphasis: "projet à venir.",
      cta: "Transmettre le dossier",
    },
    footer: {
      colophon: "Bureau d'études digitales · Alger, Algérie",
      established: "Fiche technique · Révision 2026",
    },
  },
  ar: {
    topbar: {
      left: "مكتب دراسات رقمية",
      right: "الجزائر · أكثر من 20 سنة خبرة",
    },
    header: {
      cta: "اطلب عرض سعر",
      menu: "الفهرس",
    },
    hero: {
      eyebrow: "ملف BM · دراسات وإنجازات",
      titleLead: "نصمم أنظمة",
      titleEmphasis: "تصمد عبر الزمن.",
      ctaPrimary: "قدّم ملف مشروعك",
      ctaSecondary: "تصفح اللوحات",
      spec: "المقياس 1:1 · مراجعة 2026",
      plateLabel: "لوحة 01 / بطاقة منتج",
      plateCaption: "Hissabi Free",
      plateAlt: "لقطة شاشة للوحة تحكم تطبيق Hissabi Free",
      plateNote: "دراسة وتنفيذ — BMCreativ",
      metrics: [
        { value: "+20", label: "سنة من الممارسة" },
        { value: "+200", label: "مشروع منجز" },
        { value: "+500", label: "متعلم تم تكوينهم" },
        { value: "+100", label: "تدخل في الصيانة" },
      ],
    },
    manifesto: {
      label: "مذكرة منهجية",
      quote:
        "الأداة الدقيقة تولد من قراءة صارمة للواقع. نرسم البنية قبل المظهر.",
      signature: "BMCreativ — المنهج",
    },
    projects: {
      index: "01",
      eyebrow: "لوحات · الإنجازات",
      title: "بعض الأمثلة من إنجازاتنا.",
      subtitle:
        "كل منتج يبدأ من دفتر شروط دقيق، ثم تنفيذٌ بلا زيادة ولا نقصان.",
      edition: "لوحة",
      cta: "ادرس ملفك",
    },
    solutions: {
      index: "02",
      eyebrow: "الأنظمة",
      title: "الهندسة منهجاً.",
      subtitle:
        "حلول عملية تجمع بين المتانة، وسهولة الاستخدام، والاعتمادية.",
      cta: "افحص احتياجك",
    },
    services: {
      index: "03",
      eyebrow: "مجالات الاختصاص",
      title: "أربعة محاور، ورشةٌ واحدة.",
      subtitle:
        "من المواصفات إلى التشغيل، كل اختصاص يستجيب لمعيار مشترك.",
      cta: "تواصل معنا",
    },
    academies: {
      index: "04",
      eyebrow: "نقل المعرفة",
      title: "تكوين من يصنعون الغد.",
      subtitle:
        "تطوير الويب والتصميم الجرافيكي وتصميم المواقع والموشن ديزاين. المؤسسات التي عملنا معها:",
      caption: "مؤسسات شريكة",
      cta: "اطلب المنهج التكويني",
    },
    motion: {
      index: "05",
      eyebrow: "معايرة · الحركة",
      title: "الحركةُ مقاسة.",
      subtitle:
        "هويات بصرية وواجهات ورسوم متحركة: مسارٌ دقيق، بلا تأثير عبثي.",
      hint: "حرّك نقاط التحكم : يُعاد حساب المنحنى لحظياً.",
      play: "إعادة",
      cta: "ادرس هويتك البصرية",
    },
    about: {
      index: "06",
      eyebrow: "المكتب",
      title: "عشرون سنة من المنهج.",
      experienceCaption: "سنة من الممارسة في المجال الرقمي",
      expertiseLabel: "مجالات التدخل",
      cta: "ابدأ حديثاً معنا",
    },
    contact: {
      index: "07",
      eyebrow: "فتح ملف",
      headingLead: "صف لنا مشروعك",
      headingEmphasis: "القادم.",
      cta: "أرسل الملف",
    },
    footer: {
      colophon: "مكتب دراسات رقمية · الجزائر",
      established: "بطاقة تقنية · مراجعة 2026",
    },
  },
  en: {
    topbar: {
      left: "Digital engineering bureau",
      right: "Algiers, Algeria · 20+ years in practice",
    },
    header: {
      cta: "Request a quote",
      menu: "Index",
    },
    hero: {
      eyebrow: "Dossier BM · Studies & builds",
      titleLead: "We engineer",
      titleEmphasis: "enduring systems.",
      ctaPrimary: "Submit a dossier",
      ctaSecondary: "View the plates",
      spec: "Scale 1:1 · Rev. 2026",
      plateLabel: "Pl. 01 / Product sheet",
      plateCaption: "Hissabi Free",
      plateAlt: "Screenshot of the Hissabi Free application dashboard",
      plateNote: "Study & build — BMCreativ",
      metrics: [
        { value: "20+", label: "Years in practice" },
        { value: "+200", label: "Projects delivered" },
        { value: "+500", label: "Learners trained" },
        { value: "+100", label: "Maintenance interventions" },
      ],
    },
    manifesto: {
      label: "Statement of method",
      quote:
        "A right tool begins with a rigorous reading of reality. We draw the structure before the surface.",
      signature: "BMCreativ — Method",
    },
    projects: {
      index: "01",
      eyebrow: "Plates · Selected work",
      title: "A few examples of our work.",
      subtitle:
        "Every product begins with a precise brief, followed by execution without excess.",
      edition: "Plate",
      cta: "Review your dossier",
    },
    solutions: {
      index: "02",
      eyebrow: "Systems",
      title: "Engineering as a discipline.",
      subtitle:
        "Architectures designed for real load, clarity of use and longevity.",
      cta: "Examine the need",
    },
    services: {
      index: "03",
      eyebrow: "Centres of expertise",
      title: "Four disciplines, one atelier.",
      subtitle:
        "From specification to commissioning, each discipline answers to one standard.",
      cta: "Get in touch",
    },
    academies: {
      index: "04",
      eyebrow: "Transmission",
      title: "Training those who build tomorrow.",
      subtitle:
        "Web development, graphic design, web design and motion design. Institutions we have worked with:",
      caption: "Partner institutions",
      cta: "Request the syllabus",
    },
    motion: {
      index: "05",
      eyebrow: "Calibration · Motion",
      title: "Motion, measured.",
      subtitle:
        "Visual identities, interfaces and animation: an exact trajectory, never a gratuitous effect.",
      hint: "Drag the control points: the curve recomputes in real time.",
      play: "Replay",
      cta: "Review your identity",
    },
    about: {
      index: "06",
      eyebrow: "The bureau",
      title: "Twenty years of method.",
      experienceCaption: "Years of practice in the digital field",
      expertiseLabel: "Areas of intervention",
      cta: "Start a conversation",
    },
    contact: {
      index: "07",
      eyebrow: "Open a dossier",
      headingLead: "Describe your",
      headingEmphasis: "upcoming project.",
      cta: "Submit the dossier",
    },
    footer: {
      colophon: "Digital engineering bureau · Algiers, Algeria",
      established: "Technical sheet · Rev. 2026",
    },
  },
} as const;

export function getUI(lang: Lang) {
  return ui[lang];
}
