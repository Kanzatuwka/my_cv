/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type Language = 'de' | 'en';

export interface KeywordItem {
  label: string;
  text: string;
}

export interface ProjectItem {
  name: string;
  subtitle: string;
  description: string;
  githubLabel: string;
  githubUrl: string;
  demoLabel: string;
  demoUrl: string;
}

export interface LanguageCourseItem {
  title: string;
  period: string;
  institution: string;
  items: string[];
}

export const TRANSLATIONS = {
  de: {
    nav: {
      experience: "Erfahrung",
      skills: "Skills",
      projects: "Projekte",
      share: "Share"
    },
    profile: {
      name: "Oleksandr Prykhodko",
      title: "Junior Software- & Webentwickler",
      location: "Berlin, Deutschland",
      profileLabel: "Profil",
      description: "Software- und Webentwickler mit Fokus auf moderne Cross-Plattform- und Webtechnologien (Flutter, Dart, React, TypeScript, JavaScript) sowie fundiertem Hintergrund im Mobile-, Netzwerk- und Automotive-Testing (u. a. 4G/5G, ADAS). Durch meine Erfahrung in der Qualitätssicherung, Log-Analyse und internationalen Teamarbeit entwickle ich wartbare Anwendungen mit besonderem Fokus auf Stabilität, Performance und saubere Architektur. Moderne KI-Werkzeuge (Claude Code / Claude CLI, Gemini CLI, Google Antigravity, GitHub Copilot, Google AI Studio) setze ich gezielt für schnelleres Prototyping, Debugging und strukturierte Code-Qualität ein.",
      goalsLabel: "Ziele",
      goals: "Einstieg als Junior Software- oder Webentwickler (auch im Rahmen eines Praktikums oder Werkstudenten-/Junior-Modells) in einem praxisorientierten Team in Deutschland, um produktive Web- und App-Lösungen mitzugestalten, mein Wissen in realen Codebasen zu vertiefen und verlässlich zum Projekterfolg beizutragen.",
      status: "Verfügbar ab sofort"
    },
    sections: {
      intro: "Profil & Ziele",
      qualification: "Aktuelle Qualifikation",
      techProfile: "Technisches Profil",
      experience: "Berufserfahrung",
      education: "Akademische Ausbildung",
      languageCourses: "Sprach- & Integrationskurse",
      keywordTrainingProjects: "Weiterbildung & Projekte"
    },
    contact: "Kontakt",
    download: "PDF Herunterladen",
    languages: "Sprachkenntnisse",
    scan: {
      title: "Portfolio scannen",
      modalTitle: "Digitales Profil",
      modalDesc: "Scannen Sie diesen Code, um mein Profil mobil zu öffnen.",
      close: "Schließen"
    },
    footer: "Digitale Version verfügbar auf {url} • Aktualisiert: Dezember 2026",
    exp_details: {
      momenta: [
        "Projekt: Testing der Momenta Autopilot Software an Mercedes-Benz Fahrzeugen",
        "Testing und Validierung komplexer Autopilot-Systeme im Automotive-Umfeld",
        "Durchführung von Hardware- und Softwaretests als Co-Driver / Safety unter realen Fahrbedingungen: Autobahn und Stadt",
        "Proaktive Identifikation von Systemfehlern und Stabilitätsproblemen",
        "Testdatenmanagement und Übermittlung an internationale Entwicklerteams",
        "First-Level-Analyse, Issue Cases und Testberichte für weitere Ursachenanalysen",
        "Arbeit mit Datenanalyse-Framework für ADAS-Funktionsentwicklung",
        "Erfahrung mit sicherheitskritischen Testprozessen im Bereich autonomes Fahren und ADAS-Technologien"
      ],
      bts: "Unterstützung und Wartung von automatisierten Bankensystemen",
      ts_field_items: [
        "Leitung eines Teams (7–10 Mitarbeitende) bei 4G/5G-Smartphone-Field-Tests in internationalen Zielmärkten vor Markteinführung sowie Koordination und Unterstützung von Teams bei Projekteinsätzen (u. a. in den unten genannten Märkten sowie zusätzlich in Frankreich)",
        "Aufbau, Schulung und Betreuung eines lokalen Field-Testing-Teams in Thailand",
        "Mitwirkung an Auswahlkriterien und Durchführung von Bewerbungsgesprächen gemeinsam mit HR"
      ],
      ts_eng_items: [
        "Durchführung von über 500+ Netzwerk- und Funktionstests auf Prototyp-Geräten (u. a. Xiaomi, Redmi, Poco, Vivo, OnePlus und Oppo) in 4G/5G-Testumgebungen sowie Carrier-Validierung",
        "Vor-Ort-Einsätze bei internationalen Telekommunikationsprojekten u. a. in Rumänien, Schweden, Thailand, Belarus, Italien und den VAE",
        "Log-Analyse, systematische Fehlerreproduktion und Erstellung technischer Bug-Reports sowie 100 % pünktliche Projektübergabe"
      ]
    },
    qual_items: [
      "Praxisorientiertes Training im Programm „Moderne Anwendungsentwicklung“ mit Fokus auf Web- und Mobile-Architekturen sowie saubere Code-Struktur",
      "Umsetzung von Web- und Cross-Plattform-Anwendungen mit Flutter / Dart sowie React / TypeScript inklusive Anbindung an Cloud-Services (Firebase, Supabase)",
      "Entwicklung des Abschlussprojekts „Komora“ (E-Commerce-Plattform mit CMS, Admin-Bereich, Mehrsprachigkeit und Rollenlogik) sowie Aufbau eigener Anwendungen (u. a. „My Book Shelly“)",
      "Einsatz moderner KI-Entwicklungswerkzeuge für Prototyping, Refactoring und Debugging mit systematischer Code-Prüfung und Qualitätskontrolle"
    ],
    skill_headers: {
      core: "Programmierung",
      ai: "AI & Tooling",
      mobile: "Mobile, Testing & Systeme",
      soft: "Expertise & Soft Skills"
    },
    keyword_training: {
      title: "Weiterbildung Mobile App Entwickler / Moderne Anwendungsentwicklung",
      institution: "App Akademie GmbH Berlin",
      period: "Nov. 2025 – Apr. 2026",
      location: "Berlin, Deutschland",
      items: [
        {
          label: "Frontend & Mobile",
          text: "Flutter (Mobile & Web), Dart (Null Safety, asynchrone Programmierung, pub.dev), React, TypeScript, JavaScript, HTML5/CSS3, Tailwind CSS, responsive UI-Layouts, Navigation, Lokalisierung (flutter_localizations, intl, i18next)"
        },
        {
          label: "State Management, Backend & Daten",
          text: "Provider, Riverpod, BLoC; REST-APIs; Firebase (Auth, Firestore, Storage, Security Rules); Supabase (PostgreSQL, Auth, Storage); relationale Datenbanken (PostgreSQL, MySQL)"
        },
        {
          label: "Qualität, Deployment & KI-Workflows",
          text: "Debugging, Testen, Build & Deployment (Android/iOS, Docker); KI-gestützte Workflows (Claude Code, Claude CLI, Gemini CLI, Google Antigravity, GitHub Copilot, Google AI Studio, Ollama, LM Studio, Prompt-Design / Context-Engineering) zur Beschleunigung von Entwicklung, Refactoring und Code-Review mit manueller Qualitätskontrolle"
        }
      ] as KeywordItem[]
    },
    projects_header: "Ausgewählte Projekte",
    projects: [
      {
        name: "Komora",
        subtitle: "Abschlussprojekt Weiterbildung",
        description: "E-Commerce- und Content-Plattform (React 19, TypeScript, Vite, Tailwind CSS, Firebase, TipTap, Recharts, Brevo) mit Produktkatalog, Warenkorb, Checkout, Admin-CMS, Rollen-/Rechteverwaltung, Mehrsprachigkeit (DE/EN/UK) und Währungsumrechnung.",
        githubLabel: "github.com/Kanzatuwka/komora",
        githubUrl: "https://github.com/Kanzatuwka/komora",
        demoLabel: "komora.mikesmarthome.de",
        demoUrl: "https://komora.mikesmarthome.de"
      },
      {
        name: "My Book Shelly",
        subtitle: "Eigenständiges Flutter-Projekt, vor Weiterbildung",
        description: "Cross-Plattform-Bücherverwaltung (Flutter, Supabase, Provider, local_auth, flutter_secure_storage, mobile_scanner, Docker) mit Rollenmodell (Admin/User), Ausleih-Historie, ISBN-Suche über Open Library API, lokalem Caching und Behebung von UI-/Layout-Problemen (RenderFlex).",
        githubLabel: "github.com/Kanzatuwka/My_Books_Shelfy",
        githubUrl: "https://github.com/Kanzatuwka/My_Books_Shelfy",
        demoLabel: "bookshelf.mikesmarthome.de",
        demoUrl: "https://bookshelf.mikesmarthome.de"
      }
    ] as ProjectItem[],
    language_courses: [
      {
        title: "Berufssprachkurs Deutsch B2 (400 UE)",
        period: "Nov. 2024 – Apr. 2025",
        institution: "bbw Akademie für Betriebswirtschaftliche Weiterbildung GmbH, Berlin",
        items: [
          "Berufsbezogene Deutschsprachförderung (Basiskurs B2, Start: 21.11.2024)",
          "Zertifizierter Abschluss „Deutsch-Test für den Beruf B2“ (telc / BAMF, Prüfung: 04.04.2025)"
        ]
      },
      {
        title: "Integrationskurs & Orientierungskurs (A1.1 – B1)",
        period: "Nov. 2023 – Aug. 2024",
        institution: "Volkshochschule Marzahn-Hellersdorf, Berlin",
        items: [
          "Deutsch A1.1 – A1.2 (200 UE): Nov. 2023 – Jan. 2024",
          "Deutsch A2.1 – A2.2 (200 UE): Jan. 2024 – Apr. 2024",
          "Deutsch B1.1 – B1.2 (200 UE): Apr. 2024 – Juni 2024 (Zertifikat DTZ B1, Juli 2024)",
          "Orientierungskurs (100 UE): Juli 2024 – Aug. 2024 (Test „Leben in Deutschland“: 33/33 Punkte)"
        ]
      }
    ] as LanguageCourseItem[]
  },
  en: {
    nav: {
      experience: "Experience",
      skills: "Skills",
      projects: "Projects",
      share: "Share"
    },
    profile: {
      name: "Oleksandr Prykhodko",
      title: "Junior Software / Web Developer",
      location: "Berlin, Germany",
      profileLabel: "Profile",
      description: "Software and web developer focused on modern cross-platform and web technologies (Flutter, Dart, React, TypeScript, JavaScript) with a strong background in mobile, network, and automotive testing (including 4G/5G and ADAS). My experience in quality assurance, log analysis, and international teamwork helps me build maintainable applications with a sharp eye for stability, performance, and clean architecture. I use modern AI tools (Claude Code / Claude CLI, Gemini CLI, Google Antigravity, GitHub Copilot, Google AI Studio) practically to speed up prototyping, debugging, and structured code quality.",
      goalsLabel: "Goals",
      goals: "Seeking a Junior Software or Web Developer role (including internship or working student/junior model) within a hands-on engineering team in Germany to contribute to production web and app solutions, grow within real-world codebases, and deliver dependable results.",
      status: "Available immediately"
    },
    sections: {
      intro: "Profile & Goals",
      qualification: "Current Qualification",
      techProfile: "Technical Profile",
      experience: "Work Experience",
      education: "Academic Education",
      languageCourses: "Language & Integration Courses",
      keywordTrainingProjects: "Further Training & Projects"
    },
    contact: "Contact",
    download: "Download PDF",
    languages: "Language Skills",
    scan: {
      title: "Scan Portfolio",
      modalTitle: "Digital Profile",
      modalDesc: "Scan this code to open my profile on your mobile device.",
      close: "Close"
    },
    footer: "Digital version available at {url} • Updated: December 2026",
    exp_details: {
      momenta: [
        "Project: Testing of Momenta Autopilot software on Mercedes-Benz vehicles",
        "Testing and validation of complex autopilot systems in the automotive sector",
        "Execution of hardware and software tests as Co-Driver / Safety Driver under real-world driving conditions: highway and urban",
        "Proactive identification of system errors and stability issues",
        "Test data management and submission to international development teams",
        "First-level analysis, issue cases, and test reports for further root-cause analysis",
        "Working with a data analysis framework for ADAS feature development",
        "Experience with safety-critical testing processes in autonomous driving and ADAS technologies"
      ],
      bts: "Support and maintenance of automated banking systems",
      ts_field_items: [
        "Led a team of 7–10 engineers in pre-launch 4G/5G smartphone field tests across international target markets, coordinating and supporting teams on project deployments (including the markets listed below plus France)",
        "Built, trained, and supervised a local field-testing team in Thailand",
        "Contributed to candidate selection criteria and conducted job interviews jointly with HR"
      ],
      ts_eng_items: [
        "Executed 500+ network and functional tests on prototype devices (including Xiaomi, Redmi, Poco, Vivo, OnePlus, and Oppo) in 4G/5G test environments and carrier validation",
        "On-site deployments for international telecommunications projects across Romania, Sweden, Thailand, Belarus, Italy, and the UAE",
        "Log analysis, systematic bug reproduction, and technical bug reporting with 100% on-time project delivery"
      ]
    },
    qual_items: [
      "Practice-oriented training in the 'Modern Application Development' program focusing on web and mobile architectures as well as clean code structure",
      "Implementation of web and cross-platform applications with Flutter / Dart and React / TypeScript including integration with cloud services (Firebase, Supabase)",
      "Development of the capstone project 'Komora' (e-commerce platform with CMS, admin panel, multilingual support, and role logic) as well as building personal applications (including 'My Book Shelly')",
      "Use of modern AI development tools for prototyping, refactoring, and debugging with systematic code review and quality control"
    ],
    skill_headers: {
      core: "Programming",
      ai: "AI & Tooling",
      mobile: "Mobile, Testing & Systems",
      soft: "Expertise & Soft Skills"
    },
    keyword_training: {
      title: "Professional Training Mobile App Developer / Modern Application Development",
      institution: "App Akademie GmbH Berlin",
      period: "Nov. 2025 – Apr. 2026",
      location: "Berlin, Germany",
      items: [
        {
          label: "Frontend & Mobile",
          text: "Flutter (Mobile & Web), Dart (Null Safety, asynchronous programming, pub.dev), React, TypeScript, JavaScript, HTML5/CSS3, Tailwind CSS, responsive UI layouts, navigation, localization (flutter_localizations, intl, i18next)"
        },
        {
          label: "State Management, Backend & Data",
          text: "Provider, Riverpod, BLoC; REST APIs; Firebase (Auth, Firestore, Storage, Security Rules); Supabase (PostgreSQL, Auth, Storage); relational databases (PostgreSQL, MySQL)"
        },
        {
          label: "Quality, Deployment & AI Workflows",
          text: "Debugging, testing, build & deployment (Android/iOS, Docker); AI-assisted workflows (Claude Code, Claude CLI, Gemini CLI, Google Antigravity, GitHub Copilot, Google AI Studio, Ollama, LM Studio, prompt design / context engineering) to accelerate development, refactoring, and code review with manual quality control"
        }
      ] as KeywordItem[]
    },
    projects_header: "Selected Projects",
    projects: [
      {
        name: "Komora",
        subtitle: "Training Capstone Project",
        description: "E-commerce and content platform (React 19, TypeScript, Vite, Tailwind CSS, Firebase, TipTap, Recharts, Brevo) featuring product catalog, shopping cart, checkout, admin CMS, role/permission management, multilingual support (DE/EN/UK), and currency conversion.",
        githubLabel: "github.com/Kanzatuwka/komora",
        githubUrl: "https://github.com/Kanzatuwka/komora",
        demoLabel: "komora.mikesmarthome.de",
        demoUrl: "https://komora.mikesmarthome.de"
      },
      {
        name: "My Book Shelly",
        subtitle: "Independent Flutter Project, prior to training",
        description: "Cross-platform book management app (Flutter, Supabase, Provider, local_auth, flutter_secure_storage, mobile_scanner, Docker) with role model (Admin/User), lending history, ISBN lookup via Open Library API, local caching, and UI/layout fixes (RenderFlex).",
        githubLabel: "github.com/Kanzatuwka/My_Books_Shelfy",
        githubUrl: "https://github.com/Kanzatuwka/My_Books_Shelfy",
        demoLabel: "bookshelf.mikesmarthome.de",
        demoUrl: "https://bookshelf.mikesmarthome.de"
      }
    ] as ProjectItem[],
    language_courses: [
      {
        title: "Vocational German Language Course B2 (400 Lessons)",
        period: "Nov. 2024 – Apr. 2025",
        institution: "bbw Akademie für Betriebswirtschaftliche Weiterbildung GmbH, Berlin",
        items: [
          "Job-related German language training (Basic Course B2, start: 21.11.2024)",
          "Certified qualification \"Deutsch-Test für den Beruf B2\" (telc / BAMF, exam: 04.04.2025)"
        ]
      },
      {
        title: "Integration Course & Orientation Course (A1.1 – B1)",
        period: "Nov. 2023 – Aug. 2024",
        institution: "Volkshochschule Marzahn-Hellersdorf, Berlin",
        items: [
          "German A1.1 – A1.2 (200 Lessons): Nov. 2023 – Jan. 2024",
          "German A2.1 – A2.2 (200 Lessons): Jan. 2024 – Apr. 2024",
          "German B1.1 – B1.2 (200 Lessons): Apr. 2024 – June 2024 (DTZ B1 Certificate, July 2024)",
          "Orientation Course (100 Lessons): July 2024 – Aug. 2024 (\"Leben in Deutschland\" Test: 33/33 points)"
        ]
      }
    ] as LanguageCourseItem[]
  }
};

export const PROFILE = {
  name: "Oleksandr Prykhodko",
  email: "olexandr.prykhodko@gmail.com",
  github: "https://github.com/Kanzatuwka",
  linkedin: "https://www.linkedin.com/in/oleksandr-prykhodko-542158143",
};

export const SKILLS = {
  core: ["Flutter", "Dart", "React", "TypeScript", "JavaScript", "HTML5/CSS3", "Tailwind CSS", "Firebase", "Supabase"],
  ai: ["Claude Code", "Claude CLI", "Gemini CLI", "Google Antigravity", "GitHub Copilot", "Google AI Studio", "Local LLMs (Ollama, LM Studio)"],
  tech: ["Mobile Testing (3G/4G/5G)", "ADB Tools", "Qualcomm & MTK Tools", "Android OS", "Unix/Linux", "SQL (PostgreSQL, MySQL)", "Docker"],
  soft: {
    de: ["Problemlösung", "Teamleitung", "Interkulturelle Kommunikation", "Analytisches Denken"],
    en: ["Problem Solving", "Team Leadership", "Intercultural Communication", "Analytical Thinking"]
  }
};

export const EXPERIENCE_BASE = [
  {
    company: "Momenta Europe GmbH",
    company_de: "Momenta Europe GmbH, KI-Software für Fahrerassistenzsysteme und autonomes Fahren",
    company_en: "Momenta Europe GmbH, AI Software for Driver Assistance Systems and Autonomous Driving",
    location_de: "Böblingen, Deutschland",
    location_en: "Böblingen, Germany",
    period: "Feb. 2023 – März 2023",
    period_en: "Feb. 2023 – Mar. 2023",
    role_de: "ADAS Autonomous Driving Tester",
    role_en: "ADAS Autonomous Driving Tester",
    item_key: "momenta"
  },
  {
    company: "ThunderSoft",
    location_de: "Remote / International",
    location_en: "Remote / International",
    period: "Nov. 2021 – Jan. 2023",
    period_en: "Nov. 2021 – Jan. 2023",
    role_de: "Teamleiter / Field Test Engineer",
    role_en: "Team Lead / Field Test Engineer",
    item_key: "ts_field_items"
  },
  {
    company: "ThunderSoft",
    location_de: "Remote / International",
    location_en: "Remote / International",
    period: "Juli 2020 – Nov. 2021",
    period_en: "Jul. 2020 – Nov. 2021",
    role_de: "Field Test Engineer",
    role_en: "Field Test Engineer",
    item_key: "ts_eng_items"
  },
  {
    company: "PJSC BTA BANK",
    location_de: "Ukraine",
    location_en: "Ukraine",
    period: "2011 – 2015",
    period_en: "2011 – 2015",
    role_de: "Hauptspezialist (Automatisierte Bankensysteme)",
    role_en: "Chief Specialist (Automated Banking Systems)",
    key: "bts"
  }
];

export const EDUCATION_BASE = [
  {
    degree_de: "Weiterbildung Mobile App Entwickler",
    degree_en: "Professional Training Mobile App Developer",
    institution: "App Akademie GmbH Berlin",
    period: "Nov. 2025 – Apr. 2026",
    period_en: "Nov. 2025 – Apr. 2026",
    status_de: "Abgeschlossen",
    status_en: "Completed",
    isQual: true
  },
  {
    degree_de: "Master of Science (M.Sc.) in Computer-Anwendungstechnologie",
    degree_en: "Master of Science (M.Sc.) in Computer Application Technology",
    institution: "Lanzhou Transportation University",
    period: "2015 – 2019"
  },
  {
    degree_de: "Diplom-Spezialist in Informationstechnologie-Design",
    degree_en: "Specialist Degree in Information Technology Design",
    institution: "Kremenchuk University of Economics, Information Technology and Management",
    period: "2004 – 2010"
  }
];

export const LANGUAGES_DATA = {
  de: [
    { lang: "Deutsch", level: "B2, zertifiziert 2025" },
    { lang: "Englisch", level: "B2, obere Mittelstufe" },
    { lang: "Ukrainisch", level: "Muttersprache" },
    { lang: "Russisch", level: "Muttersprache" },
    { lang: "Chinesisch", level: "Mittelstufe" }
  ],
  en: [
    { lang: "German", level: "B2, certified 2025" },
    { lang: "English", level: "B2, upper intermediate" },
    { lang: "Ukrainian", level: "Native" },
    { lang: "Russian", level: "Native" },
    { lang: "Chinese", level: "Intermediate" }
  ]
};

export interface ExperienceItem {
  company: string;
  company_de?: string;
  company_en?: string;
  location_de: string;
  location_en: string;
  period: string;
  period_en: string;
  role_de: string;
  role_en: string;
  item_key?: string;
  key?: string;
}

export interface EducationItem {
  degree_de: string;
  degree_en: string;
  institution: string;
  period: string;
  period_en?: string;
  status_de?: string;
  status_en?: string;
  isQual?: boolean;
}

export interface ResumeVariant {
  id: string;
  label: string;
  filePrefix: string;
  translations: typeof TRANSLATIONS;
  profile: typeof PROFILE;
  skills: typeof SKILLS;
  experience: ExperienceItem[];
  education: EducationItem[];
  languages: typeof LANGUAGES_DATA;
}

export const DEFAULT_VARIANT: ResumeVariant = {
  id: 'software',
  label: 'Software & Web Dev',
  filePrefix: 'CV_Oleksandr_Prykhodko',
  translations: TRANSLATIONS,
  profile: PROFILE,
  skills: SKILLS,
  experience: EXPERIENCE_BASE,
  education: EDUCATION_BASE,
  languages: LANGUAGES_DATA
};

