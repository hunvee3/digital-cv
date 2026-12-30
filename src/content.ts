export type Lang = 'es' | 'en'

export type SkillGroup = {
  title: string
  items: string[]
  note: string
}

export type Role = {
  id: string
  title: string
  company: string
  period: string
  headline: string
  details: string[]
  stack?: string
}

export type Project = {
  id: string
  category: string
  title: string
  summary: string
  facts: { label: string; value: string }[]
  href?: string
  hrefLabel?: string
}

export type Copy = {
  metaTitle: string
  skip: string
  menuOpen: string
  menuClose: string
  languageLabel: string
  nav: { about: string; experience: string; projects: string; writing: string; contact: string }
  contactCta: string
  cvDownload: string
  heroKicker: string
  heroTitle: string
  heroLead: string
  heroMeta: string
  heroPortraitAlt: string
  headerPortraitAlt: string
  aboutPortraitAlt: string
  companiesTitle: string
  aboutTitle: string
  aboutBody: string[]
  languages: string
  skills: SkillGroup[]
  experienceTitle: string
  experienceLead: string
  expand: string
  collapse: string
  roles: Role[]
  earlierTitle: string
  earlier: string[]
  projectsTitle: string
  projectsLead: string
  projects: Project[]
  writingTitle: string
  writingLead: string
  writing: { title: string; meta: string; href: string }[]
  educationTitle: string
  education: string[]
  contactTitle: string
  contactLead: string
  location: string
  emailLabel: string
  phoneLabel: string
  linkedinLabel: string
  footer: string
}

export const links = {
  email: 'hunvee3@gmail.com',
  phone: '+54 9 381 6161425',
  phoneHref: 'tel:+5493816161425',
  linkedin: 'https://www.linkedin.com/in/eduardo-nicol%C3%A1s-quintana',
  linkedinDisplay: 'linkedin.com/in/eduardo-nicolás-quintana',
  mediumTheory:
    'https://medium.com/intive-developers/microservices-high-quality-code-development-the-theory-dea2a32dbac5',
  mediumPractice:
    'https://medium.com/intive-developers/microservices-high-quality-code-development-going-into-practice-b468ea5b1a18',
  museum: 'https://muvifa.github.io/museo/',
  portfolio: 'https://hunvee3.github.io/digital-cv/',
}

export const cvFiles: Record<Lang, { href: string; filename: string }> = {
  es: {
    href: 'cv/eduardo-nicolas-quintana-cv-es.pdf',
    filename: 'Eduardo-Nicolas-Quintana-CV-ES.pdf',
  },
  en: {
    href: 'cv/eduardo-nicolas-quintana-cv-en.pdf',
    filename: 'Eduardo-Nicolas-Quintana-CV-EN.pdf',
  },
}

export const copy: Record<Lang, Copy> = {
  es: {
    metaTitle: 'Eduardo Nicolás Quintana — Senior Frontend Engineer',
    skip: 'Saltar',
    menuOpen: 'Menú',
    menuClose: 'Cerrar',
    languageLabel: 'Idioma',
    nav: {
      about: 'Sobre mí',
      experience: 'Experiencia',
      projects: 'Proyectos',
      writing: 'Escritura',
      contact: 'Contacto',
    },
    contactCta: 'Contactar',
    cvDownload: 'Descargar CV',
    heroKicker: 'Senior Frontend & Full-Stack Engineer',
    heroTitle: 'Eduardo Nicolás Quintana',
    heroLead:
      'Diseño arquitecturas Micro Frontend, Design Systems y productos web de alta escala para fintech y retail.',
    heroMeta: 'Córdoba, Argentina · Remoto',
    heroPortraitAlt: 'Retrato al aire libre de Eduardo Nicolás Quintana',
    headerPortraitAlt: 'Eduardo Nicolás Quintana',
    aboutPortraitAlt: 'Retrato de Eduardo Nicolás Quintana',
    companiesTitle: 'Empresas y equipos',
    aboutTitle: 'Frontend de producto, con criterio de arquitectura',
    aboutBody: [
      'Soy Senior Frontend & Full-Stack Engineer con más de 7 años construyendo aplicaciones web para fintech y retail. Trabajo de punta a punta: interfaz, estado, APIs y la forma en que varios equipos entregan en paralelo.',
      'En intive / Cencosud arquitecturé un ecosistema Micro Frontend con Module Federation y lideré un Design System multi-tenant en React. En GlobalLogic / Synchrony desarrollé microfrontends de pago para un cliente financiero internacional, en un entorno 100% en inglés.',
      'En Kaitel / Itti / ueno bank construí backoffices y canales web de tarjetas, con Node.js, Fastify, React, Kong y arquitectura hexagonal. Me importa la calidad real: TDD, Testing Library y mutation testing.',
    ],
    languages: 'Idiomas: Español nativo · Inglés C1',
    skills: [
      {
        title: 'Frontend',
        items: ['React', 'TypeScript', 'Redux / RTK', 'Jotai', 'XState', 'Material UI'],
        note: 'Aplicaciones de producto con estado complejo y sistemas de componentes reutilizables.',
      },
      {
        title: 'Arquitectura',
        items: ['Micro Frontends', 'Module Federation', 'Hexagonal', 'Clean Architecture'],
        note: 'Hosts, paquetes internos y límites claros entre equipos y productos.',
      },
      {
        title: 'Calidad',
        items: ['TDD', 'Jest', 'Testing Library', 'Mutation testing', 'MSW'],
        note: 'Cobertura con sentido: tests que detectan regresiones, no solo líneas ejecutadas.',
      },
      {
        title: 'Backend y entrega',
        items: ['Node.js', 'Fastify', 'Laravel', 'PostgreSQL', 'Kong', 'Docker'],
        note: 'Servicios, gateways y el camino desde el commit hasta producción.',
      },
    ],
    experienceTitle: 'Evidencia de trabajo en producción',
    experienceLead:
      'Liderazgo técnico, plataformas compartidas y entregas concretas en banca, pagos y retail.',
    expand: 'Ver detalle',
    collapse: 'Ocultar detalle',
    roles: [
      {
        id: 'intive-2026',
        title: 'Senior Frontend Engineer',
        company: 'intive',
        period: 'Dic 2026 – Presente',
        headline: 'Regreso a intive para seguir construyendo producto frontend a escala.',
        details: [
          'Rol actual como Senior Frontend Engineer.',
          'Continuidad sobre React, TypeScript, arquitectura de frontend y trabajo con equipos internacionales.',
        ],
      },
      {
        id: 'itti',
        title: 'Senior Software Engineer',
        company: 'Kaitel / Itti / ueno bank',
        period: 'Dic 2025 – Nov 2026',
        headline: 'Backoffices y canales web de tarjetas personales y empresariales.',
        details: [
          'Diseñé el buscador unificado de cuentas y tarjetas del backoffice.',
          'Lideré de punta a punta la denuncia de tarjetas hasta producción.',
          'Entregué épicas de banca empresas: onboarding de cuentas y tarjetas adicionales.',
          'Construí backoffices de archivos de soporte y extractos, y un procesador de conciliación.',
          'Acompañé la migración a Kong, un nuevo design system y arquitectura hexagonal.',
        ],
        stack: 'TypeScript, Node.js, Fastify, React, Micro Frontends, Kong, Docker, New Relic',
      },
      {
        id: 'globallogic',
        title: 'Senior Software Engineer',
        company: 'GlobalLogic / Synchrony',
        period: 'Sep 2024 – Dic 2025',
        headline: 'Microfrontends de pago para un cliente financiero internacional.',
        details: [
          'Desarrollé herramientas de pago para distintas cuentas y productos.',
          'Lideré la migración de XState a Jotai y de XForm a react-hook-form.',
          'Trabajé en un entorno internacional, 100% en inglés.',
        ],
        stack: 'React, TypeScript, Jotai, XState, MSW, Vite',
      },
      {
        id: 'cencosud-ds',
        title: 'Senior Software Engineer & Tech Lead',
        company: 'intive / Cencosud',
        period: 'Nov 2023 – May 2024',
        headline: 'Design System global multi-tenant y liderazgo de un equipo frontend.',
        details: [
          'Implementé una librería React optimizada para tree shaking y reutilización.',
          'Introduje mutation testing en el pipeline de calidad.',
          'Lideré 4 desarrolladores frontend y trabajé con 4 diseñadores UX/UI.',
        ],
      },
      {
        id: 'cencosud-mfe',
        title: 'Senior Software Engineer & Tech Lead',
        company: 'intive / Cencosud',
        period: 'Jul 2021 – May 2024',
        headline: 'Plataforma Micro Frontend con Module Federation para varios productos.',
        details: [
          'Arquitecturé el ecosistema de microfrontends con React y TypeScript.',
          'Construí la aplicación anfitriona y un paquete npm interno para montar apps autónomas.',
          'Mentoreé un equipo de hasta 6 desarrolladores frontend.',
        ],
      },
      {
        id: 'ecobuy',
        title: 'Lead Front End Developer',
        company: 'Grupo BDM / ECOBUY',
        period: 'Sep 2020 – Ago 2021',
        headline: 'Tres PWAs para un sistema de cupones ligado al reciclaje.',
        details: [
          'Lideré el desarrollo de punta a punta del producto.',
          'Apliqué Clean Architecture con React, patrón BLoC, Laravel 8 y PostgreSQL.',
        ],
      },
      {
        id: 'cocacola',
        title: 'Lead Front End Developer',
        company: 'Grupo BDM / Coca-Cola Andina',
        period: 'Mar 2020 – Ago 2021',
        headline: 'Web de staff y panel de administración para noticias y juegos de eventos.',
        details: [
          'Implementé autenticación, CMS, notificaciones y mecánicas de premios.',
          'Stack: React, Laravel y PostgreSQL.',
        ],
      },
      {
        id: 'lavoz',
        title: 'Front End Developer',
        company: 'La Voz del Interior',
        period: 'Ago 2020 – Jun 2021',
        headline: 'Sitios de medios con el CMS ARC del Washington Post.',
        details: [
          'Mantuve plataformas de La Voz, Diario Los Andes y Vía País.',
          'Construí componentes React para consumir medios y datos del CMS.',
        ],
      },
      {
        id: 'wg',
        title: 'Full Stack Developer',
        company: 'Grupo WG',
        period: 'Jun 2019 – Ago 2020',
        headline: 'Historia clínica digital y seguimiento de flotas.',
        details: [
          'Desarrollé un sistema para pacientes, turnos y prescripciones.',
          'Modelé serialización JSON en PostgreSQL para plantillas clínicas.',
          'Construí telemetría de flotas: combustible, rutas y geolocalización.',
        ],
      },
    ],
    earlierTitle: 'Antes de 2019',
    earlier: [
      'Ayudante de cátedra, Universidad Nacional de Tucumán (2016–2019).',
      'Pisos interactivos configurables en Unity 3D para Area Visual.',
      'Museo virtual de la Facultad de Artes, UNT / CONICET, con Unity y WebGL.',
      'Consultoría para Holcim: máquina de estados de una apiladora industrial.',
    ],
    projectsTitle: 'Casos de estudio',
    projectsLead: 'Trabajo donde la arquitectura, el producto y la calidad se ven en el resultado.',
    projects: [
      {
        id: 'mfe',
        category: 'Arquitectura frontend',
        title: 'Plataforma Micro Frontend para Cencosud',
        summary:
          'Host, Module Federation y un paquete interno para que varios equipos montaran aplicaciones autónomas sobre la misma base.',
        facts: [
          { label: 'Equipos', value: 'Multi-producto' },
          { label: 'Stack', value: 'React + MF' },
        ],
      },
      {
        id: 'ds',
        category: 'Design System',
        title: 'Sistema de diseño global multi-tenant',
        summary:
          'Librería React pensada para tree shaking, con un equipo de diseño y desarrollo alineado a estándares visuales compartidos.',
        facts: [
          { label: 'Frontend', value: '4 devs' },
          { label: 'Diseño', value: '4 UX/UI' },
        ],
      },
      {
        id: 'payments',
        category: 'Fintech',
        title: 'Microfrontends de pago en Synchrony',
        summary:
          'Herramientas de pago para múltiples cuentas, más la migración de estado y formularios legacy a Jotai y react-hook-form.',
        facts: [
          { label: 'Entorno', value: '100% inglés' },
          { label: 'Migración', value: 'XState → Jotai' },
        ],
      },
      {
        id: 'cards',
        category: 'Banca',
        title: 'Backoffices de tarjetas en ueno bank',
        summary:
          'Búsqueda unificada, denuncias, onboarding empresas y procesadores de archivos, con Kong y servicios Node.',
        facts: [
          { label: 'Canales', value: 'Personas y empresas' },
          { label: 'Stack', value: 'React + Fastify' },
        ],
      },
      {
        id: 'ecobuy',
        category: 'Producto',
        title: 'ECOBUY: cupones por reciclaje',
        summary:
          'Tres PWAs con Clean Architecture para asignar moneda virtual según recolecciones de residuos.',
        facts: [
          { label: 'Apps', value: '3 PWAs' },
          { label: 'Stack', value: 'React + Laravel' },
        ],
      },
      {
        id: 'museum',
        category: 'Interactivo',
        title: 'Museo virtual de la Facultad de Artes',
        summary:
          'Museo WebGL en Unity para difundir el patrimonio de la UNT, con landing e instructivo de uso.',
        facts: [
          { label: 'Motor', value: 'Unity 3D' },
          { label: 'Estado', value: 'Sitio público' },
        ],
        href: links.museum,
        hrefLabel: 'Abrir museo',
      },
    ],
    writingTitle: 'Escritura técnica',
    writingLead: 'Notas publicadas sobre calidad de tests en microservicios.',
    writing: [
      {
        title: 'Microservices: High quality code development — The Theory',
        meta: 'intive · Abril 2023',
        href: links.mediumTheory,
      },
      {
        title: 'Microservices: High quality code development — Going into practice',
        meta: 'intive · Junio 2023',
        href: links.mediumPractice,
      },
    ],
    educationTitle: 'Formación',
    education: [
      'Programador Universitario · Universidad Nacional de Tucumán (2016–2019)',
      'Ingeniería en Computación, 4 de 5 años · Universidad Nacional de Tucumán (2012–2016)',
      'Primer premio, concurso de desarrollo web · Laboratorio I y II, UNT (2015)',
    ],
    contactTitle: 'Hablemos',
    contactLead: 'Si hay un rol, un producto o un desafío de arquitectura, escribime.',
    location: 'Córdoba, Argentina · UTC-3',
    emailLabel: 'Email',
    phoneLabel: 'Teléfono',
    linkedinLabel: 'LinkedIn',
    footer: 'Eduardo Nicolás Quintana',
  },
  en: {
    metaTitle: 'Eduardo Nicolás Quintana — Senior Frontend Engineer',
    skip: 'Skip',
    menuOpen: 'Menu',
    menuClose: 'Close',
    languageLabel: 'Language',
    nav: {
      about: 'About',
      experience: 'Experience',
      projects: 'Work',
      writing: 'Writing',
      contact: 'Contact',
    },
    contactCta: 'Contact',
    cvDownload: 'Download CV',
    heroKicker: 'Senior Frontend & Full-Stack Engineer',
    heroTitle: 'Eduardo Nicolás Quintana',
    heroLead:
      'I design Micro Frontend architectures, Design Systems, and high-scale web products for fintech and retail.',
    heroMeta: 'Córdoba, Argentina · Remote',
    heroPortraitAlt: 'Outdoor portrait of Eduardo Nicolás Quintana',
    headerPortraitAlt: 'Eduardo Nicolás Quintana',
    aboutPortraitAlt: 'Portrait of Eduardo Nicolás Quintana',
    companiesTitle: 'Companies and teams',
    aboutTitle: 'Product frontend, with architectural judgment',
    aboutBody: [
      'I am a Senior Frontend & Full-Stack Engineer with 7+ years building web applications for fintech and retail. I work across UI, state, APIs, and the way several teams ship in parallel.',
      'At intive / Cencosud I architected a Micro Frontend ecosystem with Module Federation and led a multi-tenant React Design System. At GlobalLogic / Synchrony I built payment microfrontends for an international financial client, in a fully English-speaking environment.',
      'At Kaitel / Itti / ueno bank I built card backoffices and web channels with Node.js, Fastify, React, Kong, and hexagonal architecture. I care about real quality: TDD, Testing Library, and mutation testing.',
    ],
    languages: 'Languages: Spanish native · English C1',
    skills: [
      {
        title: 'Frontend',
        items: ['React', 'TypeScript', 'Redux / RTK', 'Jotai', 'XState', 'Material UI'],
        note: 'Product applications with complex state and reusable component systems.',
      },
      {
        title: 'Architecture',
        items: ['Micro Frontends', 'Module Federation', 'Hexagonal', 'Clean Architecture'],
        note: 'Hosts, internal packages, and clear boundaries between teams and products.',
      },
      {
        title: 'Quality',
        items: ['TDD', 'Jest', 'Testing Library', 'Mutation testing', 'MSW'],
        note: 'Coverage that matters: tests that catch regressions, not only executed lines.',
      },
      {
        title: 'Backend & delivery',
        items: ['Node.js', 'Fastify', 'Laravel', 'PostgreSQL', 'Kong', 'Docker'],
        note: 'Services, gateways, and the path from commit to production.',
      },
    ],
    experienceTitle: 'Production work that backs the claim',
    experienceLead:
      'Technical leadership, shared platforms, and concrete delivery in banking, payments, and retail.',
    expand: 'Show detail',
    collapse: 'Hide detail',
    roles: [
      {
        id: 'intive-2026',
        title: 'Senior Frontend Engineer',
        company: 'intive',
        period: 'Dec 2026 – Present',
        headline: 'Back at intive, continuing to build frontend product at scale.',
        details: [
          'Current role as Senior Frontend Engineer.',
          'Continuity across React, TypeScript, frontend architecture, and international teams.',
        ],
      },
      {
        id: 'itti',
        title: 'Senior Software Engineer',
        company: 'Kaitel / Itti / ueno bank',
        period: 'Dec 2025 – Nov 2026',
        headline: 'Backoffices and web channels for personal and corporate cards.',
        details: [
          'Designed the unified backoffice search for accounts and cards.',
          'Led card blocking and reporting from design through production.',
          'Delivered corporate banking epics, including account onboarding and additional cards.',
          'Built support-file and statement backoffices, plus a reconciliation processor.',
          'Helped migrate to Kong, adopt a new design system, and move toward hexagonal architecture.',
        ],
        stack: 'TypeScript, Node.js, Fastify, React, Micro Frontends, Kong, Docker, New Relic',
      },
      {
        id: 'globallogic',
        title: 'Senior Software Engineer',
        company: 'GlobalLogic / Synchrony',
        period: 'Sep 2024 – Dec 2025',
        headline: 'Payment microfrontends for an international financial client.',
        details: [
          'Built payment tools across accounts and products.',
          'Led the migration from XState to Jotai and from XForm to react-hook-form.',
          'Worked in a fully international, English-speaking environment.',
        ],
        stack: 'React, TypeScript, Jotai, XState, MSW, Vite',
      },
      {
        id: 'cencosud-ds',
        title: 'Senior Software Engineer & Tech Lead',
        company: 'intive / Cencosud',
        period: 'Nov 2023 – May 2024',
        headline: 'Global multi-tenant Design System and frontend team leadership.',
        details: [
          'Implemented a React library optimized for tree shaking and reuse.',
          'Introduced mutation testing into the quality pipeline.',
          'Led 4 frontend developers and collaborated with 4 UX/UI designers.',
        ],
      },
      {
        id: 'cencosud-mfe',
        title: 'Senior Software Engineer & Tech Lead',
        company: 'intive / Cencosud',
        period: 'Jul 2021 – May 2024',
        headline: 'Micro Frontend platform with Module Federation for multiple products.',
        details: [
          'Architected the microfrontend ecosystem with React and TypeScript.',
          'Built the host application and an internal npm package to mount autonomous apps.',
          'Mentored a team of up to 6 frontend developers.',
        ],
      },
      {
        id: 'ecobuy',
        title: 'Lead Front End Developer',
        company: 'Grupo BDM / ECOBUY',
        period: 'Sep 2020 – Aug 2021',
        headline: 'Three PWAs for a recycling-linked coupon system.',
        details: [
          'Led end-to-end product development.',
          'Applied Clean Architecture with React, the BLoC pattern, Laravel 8, and PostgreSQL.',
        ],
      },
      {
        id: 'cocacola',
        title: 'Lead Front End Developer',
        company: 'Grupo BDM / Coca-Cola Andina',
        period: 'Mar 2020 – Aug 2021',
        headline: 'Staff site and admin panel for news and event games.',
        details: [
          'Implemented authentication, CMS, notifications, and reward mechanics.',
          'Stack: React, Laravel, and PostgreSQL.',
        ],
      },
      {
        id: 'lavoz',
        title: 'Front End Developer',
        company: 'La Voz del Interior',
        period: 'Aug 2020 – Jun 2021',
        headline: 'Media sites on the Washington Post ARC CMS.',
        details: [
          'Maintained platforms for La Voz, Diario Los Andes, and Vía País.',
          'Built React components to consume CMS media and data.',
        ],
      },
      {
        id: 'wg',
        title: 'Full Stack Developer',
        company: 'Grupo WG',
        period: 'Jun 2019 – Aug 2020',
        headline: 'Digital clinical records and fleet tracking.',
        details: [
          'Built a system for patients, queues, and prescriptions.',
          'Designed JSON serialization in PostgreSQL for clinical templates.',
          'Built fleet telemetry for fuel, routes, and geolocation.',
        ],
      },
    ],
    earlierTitle: 'Before 2019',
    earlier: [
      'Teaching assistant, Universidad Nacional de Tucumán (2016–2019).',
      'Configurable interactive floors in Unity 3D for Area Visual.',
      'Virtual museum for the UNT School of Arts / CONICET, with Unity and WebGL.',
      'Consulting for Holcim: a state machine for an industrial stacker.',
    ],
    projectsTitle: 'Case studies',
    projectsLead: 'Work where architecture, product, and quality show up in the result.',
    projects: [
      {
        id: 'mfe',
        category: 'Frontend architecture',
        title: 'Micro Frontend platform for Cencosud',
        summary:
          'A host, Module Federation, and an internal package so several teams could mount autonomous apps on the same base.',
        facts: [
          { label: 'Teams', value: 'Multi-product' },
          { label: 'Stack', value: 'React + MF' },
        ],
      },
      {
        id: 'ds',
        category: 'Design System',
        title: 'Global multi-tenant design system',
        summary:
          'A React library built for tree shaking, with design and engineering aligned to shared visual standards.',
        facts: [
          { label: 'Frontend', value: '4 engineers' },
          { label: 'Design', value: '4 UX/UI' },
        ],
      },
      {
        id: 'payments',
        category: 'Fintech',
        title: 'Payment microfrontends at Synchrony',
        summary:
          'Payment tools for multiple accounts, plus a migration of legacy state and forms to Jotai and react-hook-form.',
        facts: [
          { label: 'Setting', value: 'English-only' },
          { label: 'Migration', value: 'XState → Jotai' },
        ],
      },
      {
        id: 'cards',
        category: 'Banking',
        title: 'Card backoffices at ueno bank',
        summary:
          'Unified search, card reporting, corporate onboarding, and file processors, with Kong and Node services.',
        facts: [
          { label: 'Channels', value: 'Retail & corporate' },
          { label: 'Stack', value: 'React + Fastify' },
        ],
      },
      {
        id: 'ecobuy',
        category: 'Product',
        title: 'ECOBUY: recycling rewards',
        summary:
          'Three PWAs with Clean Architecture that assigned virtual currency from waste collection.',
        facts: [
          { label: 'Apps', value: '3 PWAs' },
          { label: 'Stack', value: 'React + Laravel' },
        ],
      },
      {
        id: 'museum',
        category: 'Interactive',
        title: 'Virtual museum for the School of Arts',
        summary:
          'A Unity WebGL museum to share UNT heritage, with a landing page and usage guide.',
        facts: [
          { label: 'Engine', value: 'Unity 3D' },
          { label: 'Status', value: 'Public site' },
        ],
        href: links.museum,
        hrefLabel: 'Open museum',
      },
    ],
    writingTitle: 'Technical writing',
    writingLead: 'Published notes on test quality for microservices.',
    writing: [
      {
        title: 'Microservices: High quality code development — The Theory',
        meta: 'intive · April 2023',
        href: links.mediumTheory,
      },
      {
        title: 'Microservices: High quality code development — Going into practice',
        meta: 'intive · June 2023',
        href: links.mediumPractice,
      },
    ],
    educationTitle: 'Education',
    education: [
      'University Programmer · Universidad Nacional de Tucumán (2016–2019)',
      'Computer Engineering, 4 of 5 years · Universidad Nacional de Tucumán (2012–2016)',
      'First prize, web development contest · Lab I & II, UNT (2015)',
    ],
    contactTitle: 'Let’s talk',
    contactLead: 'If there is a role, a product, or an architecture problem, write to me.',
    location: 'Córdoba, Argentina · UTC-3',
    emailLabel: 'Email',
    phoneLabel: 'Phone',
    linkedinLabel: 'LinkedIn',
    footer: 'Eduardo Nicolás Quintana',
  },
}
