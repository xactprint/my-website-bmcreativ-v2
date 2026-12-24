import type { Lang } from "./utils";

const ui = {
  fr: {
    header: {
      cta: "Prendre rendez-vous",
      menu: "Menu",
    },
    hero: {
      eyebrow: "Maison digitale · Algérie",
      titleLead: "Nous concevons des",
      titleEmphasis: "logiciels qui durent.",
      ctaPrimary: "Parler de votre projet",
      ctaSecondary: "Voir nos réalisations",
      plateLabel: "Édition n°01",
      plateCaption: "Hissabi Free",
      plateNote: "Conçue et développée par BMCreativ",
      metrics: [
        { value: "20+", label: "Années d'expertise" },
        { value: "03", label: "Produits maison" },
        { value: "05", label: "Académies partenaires" },
        { value: "FR·AR·EN", label: "Une maison trilingue" },
      ],
    },
    manifesto: {
      label: "Notre conviction",
      quote:
        "La technologie n'a de valeur que lorsqu'elle devient un levier durable pour celles et ceux qui l'emploient.",
      signature: "BMCreativ — Maison digitale",
    },
    projects: {
      index: "01",
      eyebrow: "Réalisations",
      title: "Des ouvrages pensés pour durer.",
      subtitle:
        "Trois produits nés d'un même exigence : comprendre le métier, puis bâtir l'outil juste.",
      edition: "Édition",
      cta: "Discuter d'un projet",
    },
    solutions: {
      index: "02",
      eyebrow: "Systèmes",
      title: "L'ingénierie au service de l'usage.",
      subtitle:
        "Des plateformes conçues avec méthode, pour simplifier les opérations et ouvrir de nouvelles perspectives.",
      cta: "Étudier votre besoin",
    },
    services: {
      index: "03",
      eyebrow: "Savoir-faire",
      title: "Quatre disciplines, une seule maison.",
      subtitle:
        "Du premier croquis à la mise en production, chaque compétence dialogue avec les autres.",
      cta: "Nous écrire",
    },
    academies: {
      index: "04",
      eyebrow: "Transmission",
      title: "Former ceux qui construisent demain.",
      subtitle:
        "Développement web, design graphique, web design et motion design. Nos académies de référence :",
      caption: "Maisons partenaires",
      cta: "Recevoir le programme",
    },
    motion: {
      index: "05",
      eyebrow: "Atelier du mouvement",
      title: "La précision du geste.",
      subtitle:
        "Identités visuelles, interfaces et animations : le détail juste, au bon endroit.",
      hint: "Déplacez les points de contrôle pour sculpter la courbe.",
      play: "Rejouer",
      cta: "Parler de votre identité",
    },
    about: {
      index: "06",
      eyebrow: "La maison",
      title: "Une expertise bâtie sur le temps.",
      experienceCaption: "Années d'expérience dans l'univers du numérique",
      expertiseLabel: "Domaines d'expertise",
      cta: "Entamer une conversation",
    },
    contact: {
      index: "07",
      eyebrow: "Entretien",
      headingLead: "Parlons de votre prochain",
      headingEmphasis: "projet digital.",
      cta: "Envoyer le message",
    },
    footer: {
      colophon: "Atelier de solutions digitales · Algérie",
      established: "Plus de deux décennies d'expertise",
    },
  },
  ar: {
    header: {
      cta: "احجز لقاءً",
      menu: "القائمة",
    },
    hero: {
      eyebrow: "دار رقمية · الجزائر",
      titleLead: "نصمم برمجيات",
      titleEmphasis: "تصمد عبر الزمن.",
      ctaPrimary: "لنتحدث عن مشروعك",
      ctaSecondary: "تصفح إنجازاتنا",
      plateLabel: "الإصدار 01",
      plateCaption: "Hissabi Free",
      plateNote: "صُمّمت وطُوّرت من طرف BMCreativ",
      metrics: [
        { value: "+20", label: "سنة من الخبرة" },
        { value: "03", label: "منتجات من دارنا" },
        { value: "05", label: "أكاديميات شريكة" },
        { value: "FR·AR·EN", label: "دار ثلاثية اللغات" },
      ],
    },
    manifesto: {
      label: "قناعتنا",
      quote:
        "لا تكون التكنولوجيا ذات قيمة إلا عندما تصبح رافعةً راسخة لمن يستعملها.",
      signature: "BMCreativ — دار رقمية",
    },
    projects: {
      index: "01",
      eyebrow: "الإنجازات",
      title: "أعمالٌ صُمّمت لتدوم.",
      subtitle:
        "ثلاثة منتجات وُلدت من نفس المبدأ: فهم المهنة أولاً، ثم بناء الأداة المناسبة.",
      edition: "إصدار",
      cta: "ناقش مشروعك",
    },
    solutions: {
      index: "02",
      eyebrow: "الأنظمة",
      title: "الهندسة في خدمة الاستعمال.",
      subtitle:
        "منصات مبنية بمنهجية، لتبسيط العمليات وفتح آفاق جديدة لأعمالكم.",
      cta: "درس احتياجك",
    },
    services: {
      index: "03",
      eyebrow: "الخبرة",
      title: "أربعة تخصصات، دارٌ واحدة.",
      subtitle:
        "من الفكرة الأولى إلى التشغيل، تتكامل كل خبرة مع الأخريات داخل فريق واحد.",
      cta: "راسلنا",
    },
    academies: {
      index: "04",
      eyebrow: "نقل المعرفة",
      title: "تكوين من يصنعون الغد.",
      subtitle:
        "تطوير الويب والتصميم الجرافيكي وتصميم المواقع والموشن ديزاين. من الأكاديميات التي عملنا معها:",
      caption: "دورٌ شريكة",
      cta: "احصل على البرنامج",
    },
    motion: {
      index: "05",
      eyebrow: "ورشة الحركة",
      title: "دقةُ الحركة.",
      subtitle:
        "هويات بصرية وواجهات ورسوم متحركة: التفصيل المناسب في المكان المناسب.",
      hint: "حرّك نقاط التحكم لتشكيل المنحنى.",
      play: "إعادة",
      cta: "تحدث عن هويتك البصرية",
    },
    about: {
      index: "06",
      eyebrow: "الدار",
      title: "خبرةٌ بُنيت مع الزمن.",
      experienceCaption: "سنة من الخبرة في المجال الرقمي",
      expertiseLabel: "مجالات الخبرة",
      cta: "ابدأ حديثاً معنا",
    },
    contact: {
      index: "07",
      eyebrow: "لقاء",
      headingLead: "لنتحدث عن مشروعك",
      headingEmphasis: "الرقمي القادم.",
      cta: "إرسال الرسالة",
    },
    footer: {
      colophon: "ورشة حلول رقمية · الجزائر",
      established: "أكثر من عقدين من الخبرة",
    },
  },
  en: {
    header: {
      cta: "Book a consultation",
      menu: "Menu",
    },
    hero: {
      eyebrow: "Digital house · Algeria",
      titleLead: "We build software",
      titleEmphasis: "built to endure.",
      ctaPrimary: "Discuss your project",
      ctaSecondary: "View our work",
      plateLabel: "Edition No. 01",
      plateCaption: "Hissabi Free",
      plateNote: "Designed and developed by BMCreativ",
      metrics: [
        { value: "20+", label: "Years of expertise" },
        { value: "03", label: "In-house products" },
        { value: "05", label: "Partner academies" },
        { value: "FR·AR·EN", label: "A trilingual house" },
      ],
    },
    manifesto: {
      label: "Our conviction",
      quote:
        "Technology is only valuable when it becomes a lasting lever for the people who use it.",
      signature: "BMCreativ — Digital house",
    },
    projects: {
      index: "01",
      eyebrow: "Selected work",
      title: "Work made to last.",
      subtitle:
        "Three products born from one principle: understand the craft, then build the right tool.",
      edition: "Edition",
      cta: "Discuss a project",
    },
    solutions: {
      index: "02",
      eyebrow: "Systems",
      title: "Engineering in service of use.",
      subtitle:
        "Platforms built with method, to simplify operations and open new perspectives.",
      cta: "Explore your needs",
    },
    services: {
      index: "03",
      eyebrow: "Craft",
      title: "Four disciplines, one house.",
      subtitle:
        "From first sketch to production, every discipline informs the others.",
      cta: "Write to us",
    },
    academies: {
      index: "04",
      eyebrow: "Transmission",
      title: "Training those who build tomorrow.",
      subtitle:
        "Web development, graphic design, web design and motion design. Academies we have worked with:",
      caption: "Partner institutions",
      cta: "Request the programme",
    },
    motion: {
      index: "05",
      eyebrow: "Motion atelier",
      title: "Precision of gesture.",
      subtitle:
        "Visual identities, interfaces and animation: the right detail, in the right place.",
      hint: "Drag the control points to shape the curve.",
      play: "Replay",
      cta: "Discuss your identity",
    },
    about: {
      index: "06",
      eyebrow: "The house",
      title: "Expertise built over time.",
      experienceCaption: "Years of experience in the digital field",
      expertiseLabel: "Areas of expertise",
      cta: "Start a conversation",
    },
    contact: {
      index: "07",
      eyebrow: "Conversation",
      headingLead: "Let's discuss your next",
      headingEmphasis: "digital project.",
      cta: "Send message",
    },
    footer: {
      colophon: "Digital solutions atelier · Algeria",
      established: "Over two decades of expertise",
    },
  },
} as const;

export function getUI(lang: Lang) {
  return ui[lang];
}
