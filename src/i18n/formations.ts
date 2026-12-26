import type { Lang } from "./utils";

export interface FormationsContent {
  metaTitle: string;
  metaDescription: string;
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    paragraphs: string[];
    domains: string[];
    ctaPrimary: string;
    ctaSecondary: string;
    visualAlt: string;
  };
  trainer: {
    index: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    paragraphs: string[];
    figureValue: string;
    figureLabel: string;
    domainsLabel: string;
  };
  catalog: {
    index: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    poles: {
      letter: string;
      title: string;
      items: { name: string; objective: string }[];
    }[];
  };
  method: {
    index: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    steps: { number: string; title: string; description: string }[];
    note: string;
  };
  modalities: {
    index: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    items: { title: string; description: string }[];
    pricingTitle: string;
    pricingDesignation: string;
    pricingRate: string;
    pricing: { label: string; price: string; accent?: boolean }[];
    conditionsTitle: string;
    conditions: string[];
    note: string;
  };
}

const fr: FormationsContent = {
  metaTitle: "Formations professionnelles | BMCreativ",
  metaDescription:
    "Offre de formation professionnelle BMCreativ : développement mobile, web design, développement web, audiovisuel, programmation et data analysis. Formations en présentiel, intra-entreprise ou sur mesure.",
  hero: {
    eyebrow: "Dossier BM · Formation professionnelle",
    title: "Formations",
    subtitle:
      "Une offre de formation orientée vers la pratique, les compétences opérationnelles et les besoins des entreprises.",
    paragraphs: [
      "Des compétences numériques au service de la performance professionnelle.",
      "BMCreativ conçoit et anime des formations pour les particuliers, les entreprises et les organismes de formation, en présentiel, en intra-entreprise ou sur mesure.",
    ],
    domains: [
      "Développement Mobile",
      "Web Design",
      "Développement Web",
      "Programmation",
      "Motion Design",
      "Montage vidéo",
      "Data Analysis",
    ],
    ctaPrimary: "Demander un programme",
    ctaSecondary: "Voir le catalogue",
    visualAlt:
      "Catalogue de formations BMCreativ : développement mobile, web, audiovisuel et programmation.",
  },
  trainer: {
    index: "01",
    eyebrow: "Le formateur",
    title: "Bennamane Mourad.",
    subtitle:
      "Consultant – Formateur en Informatique et Technologies Numériques",
    paragraphs: [
      "Professionnel des technologies numériques et de la communication visuelle, je dispose d'une expérience diversifiée dans les domaines de l'infographie, du design numérique, du développement informatique et de la formation professionnelle.",
      "Mon parcours m'a permis d'intervenir dans différents environnements professionnels, notamment en tant que graphiste, directeur artistique, développeur web indépendant et formateur auprès de particuliers, d'entreprises et d'organismes de formation.",
      "Depuis plusieurs années, j'accompagne les apprenants et les professionnels dans l'acquisition de compétences techniques et opérationnelles liées aux métiers du numérique.",
      "Mon approche pédagogique privilégie la pratique, la maîtrise des outils professionnels et la réalisation de projets concrets, en tenant compte du niveau des participants et des objectifs de chaque formation.",
    ],
    figureValue: "05",
    figureLabel: "Pôles de formation",
    domainsLabel: "Domaines d'intervention",
  },
  catalog: {
    index: "02",
    eyebrow: "Catalogue",
    title: "Cinq pôles complémentaires.",
    subtitle:
      "Les programmes peuvent être adaptés au niveau des participants et aux objectifs de l'entreprise.",
    poles: [
      {
        letter: "A",
        title: "Front End",
        items: [
          {
            name: "HTML5 & CSS3",
            objective: "Structurer et mettre en forme des pages web responsives.",
          },
          {
            name: "JavaScript",
            objective:
              "Développer des fonctionnalités interactives et maîtriser les fondamentaux de la programmation web.",
          },
          {
            name: "TypeScript",
            objective:
              "Typage statique et outils modernes pour développer des applications web robustes et maintenables.",
          },
          {
            name: "React.js",
            objective:
              "Créer des interfaces web modernes et dynamiques à l'aide de composants réutilisables.",
          },
          {
            name: "Vue.js",
            objective:
              "Créer des interfaces web réactives et modulaires avec le framework Vue.js.",
          },
          {
            name: "Tailwind CSS",
            objective:
              "Concevoir des interfaces modernes et responsives avec une approche utilitaire et cohérente.",
          },
          {
            name: "Figma – UI/UX Design",
            objective:
              "Concevoir des interfaces utilisateur, des maquettes et des prototypes interactifs.",
          },
        ],
      },
      {
        letter: "B",
        title: "Back End",
        items: [
          {
            name: "PHP & MySQL",
            objective:
              "Développer des applications web dynamiques et gérer les bases de données.",
          },
          {
            name: "Laravel",
            objective:
              "Concevoir et développer des applications web professionnelles à l'aide du framework Laravel.",
          },
          {
            name: "Node.js & Express",
            objective:
              "Développer des API et services web performants avec Node.js et le framework Express.js.",
          },
          {
            name: "Python – Django / Flask",
            objective:
              "Concevoir des applications et API web avec les frameworks Python Django et Flask.",
          },
          {
            name: "API REST & architecture",
            objective:
              "Concevoir des API REST sécurisées et structurer l'architecture d'applications web.",
          },
          {
            name: "Git & déploiement",
            objective:
              "Gérer les versions avec Git et déployer des applications web en production.",
          },
        ],
      },
      {
        letter: "C",
        title: "Programmation, bases de données et Data Analysis",
        items: [
          {
            name: "Python – Analyse de données et automatisation",
            objective:
              "Automatiser les traitements de données et accélérer la production de reportings.",
          },
          {
            name: "SQL – Bases de données relationnelles",
            objective:
              "Concevoir, interroger et exploiter des bases de données relationnelles.",
          },
          {
            name: "Algorithmique et programmation",
            objective:
              "Acquérir les fondamentaux de la logique algorithmique et de la résolution de problèmes informatiques.",
          },
        ],
      },
      {
        letter: "D",
        title: "Développement d'applications mobiles",
        items: [
          {
            name: "React Native",
            objective:
              "Développer des applications mobiles multiplateformes iOS et Android à partir d'une base de code JavaScript / TypeScript.",
          },
          {
            name: "Flutter",
            objective:
              "Concevoir des applications mobiles performantes et multiplateformes avec Flutter et le langage Dart.",
          },
          {
            name: "Kotlin",
            objective:
              "Développer des applications Android natives modernes avec Kotlin et l'écosystème Android.",
          },
        ],
      },
      {
        letter: "E",
        title: "Audiovisuel et création de contenus numériques",
        items: [
          {
            name: "Adobe After Effects – Motion Design",
            objective:
              "Créer des animations graphiques, des effets visuels et des contenus animés professionnels.",
          },
          {
            name: "Adobe Premiere Pro",
            objective:
              "Réaliser des montages vidéo, gérer les séquences, le son, les transitions et l'exportation.",
          },
          {
            name: "Production de Reels et vidéos courtes",
            objective:
              "Concevoir et produire des contenus vidéo adaptés aux réseaux sociaux et à la communication digitale.",
          },
        ],
      },
    ],  },
  method: {
    index: "03",
    eyebrow: "Méthode",
    title: "Approche et méthodologie pédagogique.",
    subtitle:
      "Les formations reposent sur une approche progressive, orientée vers l'acquisition de compétences directement exploitables dans un environnement professionnel.",
    steps: [
      {
        number: "01",
        title: "Apprentissage théorique",
        description:
          "Présentation des concepts fondamentaux, découverte des outils et explication des méthodes et bonnes pratiques.",
      },
      {
        number: "02",
        title: "Travaux pratiques",
        description:
          "Exercices d'application progressifs, manipulation des logiciels et technologies, études de cas et résolution de problèmes.",
      },
      {
        number: "03",
        title: "Mise en situation professionnelle",
        description:
          "Réalisation de mini-projets, application des compétences à des cas concrets et évaluation des acquis.",
      },
    ],
    note: "Mon engagement est de proposer des formations de qualité, adaptées aux réalités du terrain et aux exigences du monde professionnel : transmettre des compétences concrètes et actualisées, adapter les contenus aux profils des participants, favoriser l'apprentissage par la pratique et accompagner les apprenants vers une meilleure autonomie professionnelle.",
  },
  modalities: {
    index: "04",
    eyebrow: "Organisation",
    title: "Modalités & conditions.",
    subtitle:
      "Les prestations de formation peuvent être organisées selon les modalités suivantes :",
    items: [
      {
        title: "Formation intra-entreprise",
        description:
          "Interventions directement au sein de l'entreprise ou de l'organisme client.",
      },
      {
        title: "Formation en présentiel",
        description: "Accompagnement pratique et encadrement des participants.",
      },
      {
        title: "Formation sur mesure",
        description:
          "Adaptation du programme aux objectifs et aux besoins spécifiques du client.",
      },
      {
        title: "Formation par niveau",
        description:
          "Initiation, perfectionnement ou niveau avancé selon la thématique.",
      },
    ],
    pricingTitle: "Conditions financières",
    pricingDesignation: "Désignation",
    pricingRate: "Tarif",
    pricing: [
      { label: "Journée de formation (présentiel)", price: "15 000 DA / jour", accent: true },
      { label: "Demi-journée de formation", price: "Sur devis" },
      { label: "Formation spécifique ou programme personnalisé", price: "Sur devis" },
    ],
    conditionsTitle: "Conditions générales",
    conditions: [
      "Le tarif journalier correspond à une journée d'intervention de formation.",
      "La durée et le calendrier des formations sont définis d'un commun accord.",
      "Les éventuels frais de déplacement, d'hébergement et de logistique font l'objet d'un accord préalable.",
      "Toute demande spécifique nécessitant une préparation ou une prestation complémentaire peut faire l'objet d'un devis distinct.",
    ],
    note: "Les programmes détaillés, les prérequis, les objectifs pédagogiques et la durée sont définis conjointement avec le client avant le démarrage de chaque formation.",
  },
};

const en: FormationsContent = {
  metaTitle: "Professional training | BMCreativ",
  metaDescription:
    "BMCreativ professional training offer: mobile app development, web design, web development, audiovisual, programming and data analysis. On-site, in-house or tailor-made courses.",
  hero: {
    eyebrow: "BM Dossier · Professional training",
    title: "Training",
    subtitle:
      "A training offer focused on practice, operational skills and business needs.",
    paragraphs: [
      "Digital skills serving professional performance.",
      "BMCreativ designs and delivers training for individuals, companies and training organisations, on-site, in-house or tailor-made.",
    ],
    domains: [
      "Mobile Development",
      "Web Design",
      "Web Development",
      "Programming",
      "Motion Design",
      "Video Editing",
      "Data Analysis",
    ],
    ctaPrimary: "Request a programme",
    ctaSecondary: "View the catalogue",
    visualAlt:
      "BMCreativ training catalogue: mobile development, web, audiovisual and programming.",
  },
  trainer: {
    index: "01",
    eyebrow: "The trainer",
    title: "Bennamane Mourad.",
    subtitle:
      "Consultant – Trainer in Computer Science and Digital Technologies",
    paragraphs: [
      "A professional in digital technologies and visual communication, I have a diverse experience in graphic design, digital design, software development and professional training.",
      "My career has led me to work in various professional environments, as a graphic designer, art director, freelance web developer and trainer for individuals, companies and training organisations.",
      "For several years, I have supported learners and professionals in acquiring technical and operational skills related to digital professions.",
      "My teaching approach prioritises practice, mastery of professional tools and the completion of concrete projects, taking into account participants' level and each course's objectives.",
    ],
    figureValue: "05",
    figureLabel: "Training divisions",
    domainsLabel: "Areas of intervention",
  },
  catalog: {
    index: "02",
    eyebrow: "Catalogue",
    title: "Five complementary divisions.",
    subtitle:
      "Programmes can be adapted to participants' level and to the company's objectives.",
    poles: [
      {
        letter: "A",
        title: "Front End",
        items: [
          {
            name: "HTML5 & CSS3",
            objective: "Structure and style responsive web pages.",
          },
          {
            name: "JavaScript",
            objective:
              "Develop interactive features and master the fundamentals of web programming.",
          },
          {
            name: "TypeScript",
            objective:
              "Static typing and modern tooling to build robust, maintainable web applications.",
          },
          {
            name: "React.js",
            objective:
              "Build modern, dynamic web interfaces with reusable components.",
          },
          {
            name: "Vue.js",
            objective:
              "Build reactive, modular web interfaces with the Vue.js framework.",
          },
          {
            name: "Tailwind CSS",
            objective:
              "Design modern, responsive interfaces with a consistent utility-first approach.",
          },
          {
            name: "Figma – UI/UX Design",
            objective:
              "Design user interfaces, mockups and interactive prototypes.",
          },
        ],
      },
      {
        letter: "B",
        title: "Back End",
        items: [
          {
            name: "PHP & MySQL",
            objective:
              "Develop dynamic web applications and manage databases.",
          },
          {
            name: "Laravel",
            objective:
              "Design and build professional web applications with the Laravel framework.",
          },
          {
            name: "Node.js & Express",
            objective:
              "Build performant APIs and web services with Node.js and the Express.js framework.",
          },
          {
            name: "Python – Django / Flask",
            objective:
              "Design web applications and APIs with the Python Django and Flask frameworks.",
          },
          {
            name: "REST APIs & architecture",
            objective:
              "Design secure REST APIs and structure web application architecture.",
          },
          {
            name: "Git & deployment",
            objective:
              "Manage versions with Git and deploy web applications to production.",
          },
        ],
      },
      {
        letter: "C",
        title: "Programming, databases and Data Analysis",
        items: [
          {
            name: "Python – Data analysis and automation",
            objective:
              "Automate data processing and speed up reporting production.",
          },
          {
            name: "SQL – Relational databases",
            objective: "Design, query and use relational databases.",
          },
          {
            name: "Algorithms and programming",
            objective:
              "Acquire the fundamentals of algorithmic logic and computer problem solving.",
          },
        ],
      },
      {
        letter: "D",
        title: "Mobile application development",
        items: [
          {
            name: "React Native",
            objective:
              "Build cross-platform iOS and Android mobile applications from a JavaScript / TypeScript codebase.",
          },
          {
            name: "Flutter",
            objective:
              "Design high-performance cross-platform mobile applications with Flutter and the Dart language.",
          },
          {
            name: "Kotlin",
            objective:
              "Develop modern native Android applications with Kotlin and the Android ecosystem.",
          },
        ],
      },
      {
        letter: "E",
        title: "Audiovisual and digital content creation",
        items: [
          {
            name: "Adobe After Effects – Motion Design",
            objective:
              "Create graphic animations, visual effects and professional animated content.",
          },
          {
            name: "Adobe Premiere Pro",
            objective:
              "Edit videos and manage sequences, sound, transitions and export.",
          },
          {
            name: "Reels and short video production",
            objective:
              "Design and produce video content suited to social media and digital communication.",
          },
        ],
      },
    ],  },
  method: {
    index: "03",
    eyebrow: "Method",
    title: "Teaching approach and methodology.",
    subtitle:
      "Courses are based on a progressive approach focused on acquiring skills directly usable in a professional environment.",
    steps: [
      {
        number: "01",
        title: "Theoretical learning",
        description:
          "Presentation of fundamental concepts, discovery of tools and explanation of methods and best practices.",
      },
      {
        number: "02",
        title: "Practical work",
        description:
          "Progressive application exercises, hands-on use of software and technologies, case studies and problem solving.",
      },
      {
        number: "03",
        title: "Professional simulation",
        description:
          "Mini-projects, application of skills to real cases and assessment of acquired knowledge.",
      },
    ],
    note: "My commitment is to offer quality training adapted to field realities and professional requirements: passing on concrete, up-to-date skills, adapting content to participants' profiles, encouraging learning through practice and supporting learners towards greater professional autonomy.",
  },
  modalities: {
    index: "04",
    eyebrow: "Organisation",
    title: "Arrangements & conditions.",
    subtitle: "Training services can be organised as follows:",
    items: [
      {
        title: "In-house training",
        description:
          "Interventions directly within the client company or organisation.",
      },
      {
        title: "On-site training",
        description: "Hands-on support and supervision of participants.",
      },
      {
        title: "Tailor-made training",
        description:
          "Programme adapted to the client's specific objectives and needs.",
      },
      {
        title: "Level-based training",
        description:
          "Beginner, intermediate or advanced level depending on the topic.",
      },
    ],
    pricingTitle: "Financial conditions",
    pricingDesignation: "Description",
    pricingRate: "Rate",
    pricing: [
      { label: "Training day (on-site)", price: "15,000 DA / day", accent: true },
      { label: "Half-day training", price: "On quotation" },
      { label: "Specific training or custom programme", price: "On quotation" },
    ],
    conditionsTitle: "General conditions",
    conditions: [
      "The daily rate corresponds to one day of training delivery.",
      "Training duration and schedule are agreed by mutual consent.",
      "Any travel, accommodation and logistics costs are subject to prior agreement.",
      "Any specific request requiring preparation or an additional service may be subject to a separate quotation.",
    ],
    note: "Detailed programmes, prerequisites, learning objectives and duration are defined jointly with the client before each course begins.",
  },
};

const ar: FormationsContent = {
  metaTitle: "التكوين المهني | BMCreativ",
  metaDescription:
    "عرض التكوين المهني من BMCreativ: تطوير تطبيقات الهاتف المحمول، تصميم الويب، تطوير الويب، السمعي البصري، البرمجة وتحليل البيانات. تكوين حضوري، داخل المؤسسة أو حسب الطلب.",
  hero: {
    eyebrow: "ملف BM · التكوين المهني",
    title: "التكوين",
    subtitle:
      "عرض تكوين موجّه نحو الممارسة والكفاءات العملية واحتياجات المؤسسات.",
    paragraphs: [
      "كفاءات رقمية في خدمة الأداء المهني.",
      "تصمم BMCreativ وتنشّط تكوينات للأفراد والمؤسسات وهيئات التكوين، حضورياً أو داخل المؤسسة أو حسب الطلب.",
    ],
    domains: [
      "تطوير تطبيقات الهاتف المحمول",
      "تصميم الويب",
      "تطوير الويب",
      "البرمجة",
      "موشن ديزاين",
      "المونتاج",
      "تحليل البيانات",
    ],
    ctaPrimary: "اطلب برنامجاً",
    ctaSecondary: "اطلع على الدليل",
    visualAlt:
      "دليل تكوينات BMCreativ: تطوير تطبيقات الهاتف المحمول، الويب، السمعي البصري والبرمجة.",
  },
  trainer: {
    index: "01",
    eyebrow: "المكوِّن",
    title: "بن نعمان مراد.",
    subtitle: "مستشار – مكوّن في الإعلام الآلي والتقنيات الرقمية",
    paragraphs: [
      "مهني في التقنيات الرقمية والاتصال البصري، أملك خبرة متنوعة في مجالات التصميم الجرافيكي والتصميم الرقمي وتطوير البرمجيات والتكوين المهني.",
      "سمح لي مساري بالعمل في بيئات مهنية مختلفة، كرسام جرافيكي ومدير فني ومطور ويب مستقل ومكوّن لدى الأفراد والمؤسسات وهيئات التكوين.",
      "منذ عدة سنوات، أرافق المتعلمين والمهنيين في اكتساب الكفاءات التقنية والعملية المرتبطة بمهن الرقمنة.",
      "تعتمد مقاربتي البيداغوجية على الممارسة وإتقان الأدوات المهنية وإنجاز مشاريع ملموسة، مع مراعاة مستوى المشاركين وأهداف كل تكوين.",
    ],
    figureValue: "05",
    figureLabel: "محاور التكوين",
    domainsLabel: "مجالات التدخل",
  },
  catalog: {
    index: "02",
    eyebrow: "الدليل",
    title: "خمسة محاور متكاملة.",
    subtitle:
      "يمكن تكييف البرامج مع مستوى المشاركين وأهداف المؤسسة.",
    poles: [
      {
        letter: "A",
        title: "Front End",
        items: [
          {
            name: "HTML5 & CSS3",
            objective: "هيكلة وتنسيق صفحات ويب متجاوبة.",
          },
          {
            name: "JavaScript",
            objective:
              "تطوير وظائف تفاعلية وإتقان أساسيات البرمجة على الويب.",
          },
          {
            name: "TypeScript",
            objective:
              "الكتابة الثابتة الأنواع والأدوات الحديثة لتطوير تطبيقات ويب متينة وقابلة للصيانة.",
          },
          {
            name: "React.js",
            objective:
              "إنشاء واجهات ويب حديثة وديناميكية باستخدام مكونات قابلة لإعادة الاستخدام.",
          },
          {
            name: "Vue.js",
            objective:
              "إنشاء واجهات ويب تفاعلية ووحدات باستخدام إطار Vue.js.",
          },
          {
            name: "Tailwind CSS",
            objective:
              "تصميم واجهات حديثة ومتجاوبة بمقاربة عملية ومتناسقة.",
          },
          {
            name: "Figma – UI/UX Design",
            objective:
              "تصميم واجهات المستخدم والنماذج الأولية والتصاميم التفاعلية.",
          },
        ],
      },
      {
        letter: "B",
        title: "Back End",
        items: [
          {
            name: "PHP & MySQL",
            objective: "تطوير تطبيقات ويب ديناميكية وإدارة قواعد البيانات.",
          },
          {
            name: "Laravel",
            objective:
              "تصميم وتطوير تطبيقات ويب احترافية باستخدام إطار Laravel.",
          },
          {
            name: "Node.js & Express",
            objective:
              "تطوير واجهات برمجية وخدمات ويب عالية الأداء باستخدام Node.js وإطار Express.js.",
          },
          {
            name: "Python – Django / Flask",
            objective:
              "تصميم تطبيقات وواجهات ويب باستخدام إطاري Python: Django وFlask.",
          },
          {
            name: "API REST والهندسة",
            objective:
              "تصميم واجهات API REST آمنة وهيكلة معمارية تطبيقات الويب.",
          },
          {
            name: "Git والنشر",
            objective:
              "إدارة الإصدارات بواسطة Git ونشر تطبيقات الويب في بيئة الإنتاج.",
          },
        ],
      },
      {
        letter: "C",
        title: "البرمجة وقواعد البيانات وتحليل البيانات",
        items: [
          {
            name: "Python – تحليل البيانات والأتمتة",
            objective: "أتمتة معالجة البيانات وتسريع إنتاج التقارير.",
          },
          {
            name: "SQL – قواعد البيانات العلائقية",
            objective: "تصميم قواعد البيانات العلائقية والاستعلام عنها واستغلالها.",
          },
          {
            name: "الخوارزميات والبرمجة",
            objective:
              "اكتساب أساسيات المنطق الخوارزمي وحل المسائل المعلوماتية.",
          },
        ],
      },
      {
        letter: "D",
        title: "تطوير تطبيقات الهاتف المحمول",
        items: [
          {
            name: "React Native",
            objective:
              "تطوير تطبيقات للهاتف المحمول متعددة المنصات iOS و Android انطلاقاً من قاعدة شيفرة JavaScript / TypeScript.",
          },
          {
            name: "Flutter",
            objective:
              "تصميم تطبيقات للهاتف المحمول عالية الأداء ومتعددة المنصات باستخدام Flutter ولغة Dart.",
          },
          {
            name: "Kotlin",
            objective:
              "تطوير تطبيقات Android أصلية حديثة باستخدام Kotlin ومنظومة Android.",
          },
        ],
      },
      {
        letter: "E",
        title: "السمعي البصري وإنشاء المحتوى الرقمي",
        items: [
          {
            name: "Adobe After Effects – Motion Design",
            objective:
              "إنشاء رسوم متحركة وتأثيرات بصرية ومحتويات متحركة احترافية.",
          },
          {
            name: "Adobe Premiere Pro",
            objective:
              "إنجاز المونتاج وإدارة المقاطع والصوت والانتقالات والتصدير.",
          },
          {
            name: "إنتاج الريلز والفيديوهات القصيرة",
            objective:
              "تصميم وإنتاج محتوى فيديو ملائم لشبكات التواصل والاتصال الرقمي.",
          },
        ],
      },
    ],  },
  method: {
    index: "03",
    eyebrow: "المنهج",
    title: "المقاربة والمنهجية البيداغوجية.",
    subtitle:
      "تعتمد التكوينات على مقاربة تدريجية موجهة نحو اكتساب كفاءات قابلة للاستغلال المباشر في المحيط المهني.",
    steps: [
      {
        number: "01",
        title: "التعلم النظري",
        description:
          "تقديم المفاهيم الأساسية واكتشاف الأدوات وشرح المناهج والممارسات الجيدة.",
      },
      {
        number: "02",
        title: "الأعمال التطبيقية",
        description:
          "تمارين تطبيقية تدريجية، استعمال البرمجيات والتقنيات، دراسات حالة وحل المشكلات.",
      },
      {
        number: "03",
        title: "الوضعية المهنية",
        description:
          "إنجاز مشاريع مصغرة، تطبيق الكفاءات على حالات ملموسة وتقييم المكتسبات.",
      },
    ],
    note: "التزامي هو تقديم تكوينات ذات جودة، ملائمة لواقع الميدان ومتطلبات العالم المهني: نقل كفاءات ملموسة ومحدثة، تكييف المحتويات مع ملفات المشاركين، تشجيع التعلم بالممارسة ومرافقة المتعلمين نحو استقلالية مهنية أفضل.",
  },
  modalities: {
    index: "04",
    eyebrow: "التنظيم",
    title: "الترتيبات والشروط.",
    subtitle: "يمكن تنظيم خدمات التكوين وفق الترتيبات التالية:",
    items: [
      {
        title: "تكوين داخل المؤسسة",
        description: "تدخلات مباشرة داخل المؤسسة أو الهيئة الطالبة.",
      },
      {
        title: "تكوين حضوري",
        description: "مواكبة عملية وتأطير المشاركين.",
      },
      {
        title: "تكوين حسب الطلب",
        description: "تكييف البرنامج مع أهداف واحتياجات الطالب الخاصة.",
      },
      {
        title: "تكوين حسب المستوى",
        description: "مبتدئ، متوسط أو متقدم حسب الموضوع.",
      },
    ],
    pricingTitle: "الشروط المالية",
    pricingDesignation: "البيان",
    pricingRate: "التسعيرة",
    pricing: [
      { label: "يوم تكوين (حضوري)", price: "15 000 دج / يوم", accent: true },
      { label: "نصف يوم تكوين", price: "حسب العرض" },
      { label: "تكوين خاص أو برنامج مخصص", price: "حسب العرض" },
    ],
    conditionsTitle: "الشروط العامة",
    conditions: [
      "التسعيرة اليومية تقابل يوماً واحداً من التدخل التكويني.",
      "يتم تحديد مدة التكوينات ورزنامتها بالاتفاق المشترك.",
      "مصاريف التنقل والإقامة واللوجستيك تخضع لاتفاق مسبق.",
      "كل طلب خاص يتطلب تحضيراً أو خدمة إضافية يمكن أن يكون محل عرض منفصل.",
    ],
    note: "يتم تحديد البرامج المفصلة والمتطلبات المسبقة والأهداف البيداغوجية والمدة بالاشتراك مع الطالب قبل انطلاق كل تكوين.",
  },
};

const content: Record<Lang, FormationsContent> = { fr, en, ar };

export function getFormationsContent(lang: Lang) {
  return content[lang];
}
