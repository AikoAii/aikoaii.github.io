export interface SocialLinkItem {
  label: string;
  category: string;
  href: string;
}

export interface ServiceItem {
  index: string;
  title: string;
  summary: string;
  deliverables: string[];
}

export interface FeaturedProjectConfig {
  marqueeText: string;
  title: string;
  year: string;
  discipline: string;
  summary: string;
  stack: string[];
  slotLabel: string;
  imageSrc: string;
  liveUrl: string;
  repoUrl: string;
}

export interface ProjectGalleryItem {
  id: string;
  index: string;
  title: string;
  year: string;
  discipline: string;
  role: string;
  summary: string;
  stack: string[];
  aspectRatio: '16:9' | '4:3' | '3:4';
  slotLabel: string;
  imageSrc: string;
  liveUrl: string;
}

export interface PhotoJournalItem {
  id: string;
  frameCode: string;
  title: string;
  caption: string;
  date: string;
  location: string;
  cameraMeta: string;
  aspectRatio: '3:4' | '4:3' | '16:10';
  imageSrc: string;
}

export interface PortfolioConfig {
  identity: {
    name: string;
    brandMark: string;
    role: string;
    location: string;
    availability: string;
    email: string;
    copyrightYear: string;
    socials: SocialLinkItem[];
  };
  navigation: {
    brandLabel: string;
    links: { label: string; href: string }[];
    ctaLabel: string;
    ctaHref: string;
  };
  hero: {
    kicker: string;
    headlineLines: string[];
    introStatement: string;
    mascotLabel: string;
    scrollLabel: string;
  };
  about: {
    sectionTitle: string;
    sectionIndex: string;
    headlineLines: string[];
    paragraphs: string[];
    closingMicrocopy: string;
    portraitImageSrc: string;
    portraitLabel: string;
    floatingLabel: string;
  };
  services: {
    sectionTitle: string;
    sectionSubtitle: string;
    items: ServiceItem[];
  };
  featuredProject: FeaturedProjectConfig;
  moreProjects: {
    sectionTitle: string;
    sectionIntro: string;
    items: ProjectGalleryItem[];
  };
  photography: {
    enabled: boolean;
    sectionTitle: string;
    sectionSubtitle: string;
    rollLabel: string;
    sectionDescription: string;
    galleryItems: PhotoJournalItem[];
  };
  music: {
    enabled: boolean;
    sectionTitle: string;
    sectionSubtitle: string;
    instrument: string;
    trackTitle: string;
    tuning: string;
    tempo: string;
    description: string;
    audioSrc: string;
    externalLinkLabel: string;
    externalLinkUrl: string;
  };
  contact: {
    headline: string;
    subtext: string;
  };
}

/**
 * CENTRALIZED PORTFOLIO CONFIGURATION
 */
export const portfolioConfig: PortfolioConfig = {
  identity: {
    name: 'ANNUR MUSTHOFA',
    brandMark: 'AIKO',
    role: 'PROGRAMMER · PHOTOGRAPHER · MUSICIAN',
    location: 'INDONESIA · GMT+7',
    availability: 'OPEN TO COLLABORATIONS',
    email: 'hello@your-domain.example',
    copyrightYear: '2026',
    socials: [
      { label: 'GITHUB', category: 'Development', href: 'https://github.com' },
      {
        label: 'INSTAGRAM',
        category: 'Photography & Personal',
        href: 'https://instagram.com',
      },
      { label: 'YOUTUBE', category: 'Music & Video', href: 'https://youtube.com' },
      { label: 'LINKEDIN', category: 'Professional', href: 'https://linkedin.com' },
      {
        label: 'FACEBOOK',
        category: 'Personal & Community',
        href: 'https://facebook.com',
      },
    ],
  },
  navigation: {
    brandLabel: '「AIKO」',
    links: [
      { label: 'ABOUT', href: '#about' },
      { label: 'EXPLORE', href: '#services' },
      { label: 'WORK', href: '#work' },
      { label: 'PHOTO', href: '#journal' },
      { label: 'SOUND', href: '#sound' },
    ],
    ctaLabel: 'CONTACT',
    ctaHref: '#contact',
  },
  hero: {
    kicker: 'ISSUE 01 — LOGIC / LIGHT / RHYTHM',
    headlineLines: ['ANNUR', 'MUSTHOFA'],
    introStatement:
      'I build with code, capture moments through photography, and express ideas through music.',
    mascotLabel: 'FIG. 01 · AIKO',
    scrollLabel: 'Scroll to explore',
  },
  about: {
    sectionTitle: 'About',
    sectionIndex: '01 · PROFILE',
    headlineLines: ['THREE MEDIUMS.', 'ONE CURIOSITY.'],
    paragraphs: [
      "I'm Annur Musthofa. I enjoy exploring how things work, noticing the little details others might overlook, and finding different ways to turn ideas into something tangible.",
      'That curiosity takes me from experimenting with code to framing a photograph or picking up a guitar. Each practice offers a different perspective, keeps me learning, and gives me another way to express what I imagine.',
    ],
    closingMicrocopy: 'ALWAYS CURIOUS · ALWAYS EXPLORING · ALWAYS CREATING',
    portraitImageSrc: '',
    portraitLabel: 'FIG. 02 — PERSONAL PORTRAIT',
    floatingLabel: 'CODE · FRAME · SOUND',
  },
  services: {
    sectionTitle: 'Capabilities',
    sectionSubtitle: 'Selected Disciplines',
    items: [
      {
        index: '01',
        title: 'Interface Design',
        summary:
          '[Placeholder description: Art-directed web interfaces, editorial layouts, and component systems crafted in Figma with clear typographic hierarchy.]',
        deliverables: ['Design Systems', 'Landing Pages', 'Interactive Prototypes'],
      },
      {
        index: '02',
        title: 'Frontend Engineering',
        summary:
          '[Placeholder description: Translating visual designs into fast, accessible, responsive production applications using modern React and TypeScript.]',
        deliverables: ['Next.js / React', 'Responsive Architecture', 'Performance'],
      },
      {
        index: '03',
        title: 'End-to-End Production',
        summary:
          '[Placeholder description: Full-cycle product execution from early wireframes and art direction through deployment and micro-interaction tuning.]',
        deliverables: ['Concept to Launch', 'Creative Direction', 'Technical Polish'],
      },
      {
        index: '04',
        title: 'Motion & Interaction',
        summary:
          '[Placeholder description: Scroll-driven choreography, tactile hover states, and fluid layout transitions tuned with restraint and clarity.]',
        deliverables: ['Scroll Choreography', 'Micro-Interactions', 'Visual Pacing'],
      },
    ],
  },
  featuredProject: {
    marqueeText: 'LATEST PROJECT · SELECTED CASE STUDY · FEATURED BUILD',
    title: '[FEATURED PROJECT TITLE]',
    year: '2026',
    discipline: 'Creative Development / UI Design',
    summary:
      '[Featured project summary placeholder: Describe the design challenge, interaction model, and frontend architecture behind your flagship build. Drop your real screenshot path into `imageSrc` inside portfolio-config.ts.]',
    stack: ['Next.js', 'TypeScript', 'Motion', 'Tailwind CSS'],
    slotLabel: 'FEATURED MEDIA SLOT · 16:9',
    imageSrc: '',
    liveUrl: '',
    repoUrl: '',
  },
  moreProjects: {
    sectionTitle: 'More Projects',
    sectionIntro:
      '[Editorial archive placeholder: Select any entry below to expand project notes, technical stack, and placeholder media details.]',
    items: [
      {
        id: 'project-01',
        index: '01',
        title: '[PROJECT TITLE 01]',
        year: '2026',
        discipline: 'Interactive Web Experience',
        role: 'Design & Frontend',
        summary:
          '[Project 01 description placeholder: Outline the visual concept, layout architecture, and custom motion behavior implemented for this build.]',
        stack: ['React', 'TypeScript', 'CSS Grid'],
        aspectRatio: '4:3',
        slotLabel: 'PROJECT 01 MEDIA · 4:3',
        imageSrc: '',
        liveUrl: '',
      },
      {
        id: 'project-02',
        index: '02',
        title: '[PROJECT TITLE 02]',
        year: '2025',
        discipline: 'Editorial Microsite',
        role: 'Art Direction & Code',
        summary:
          '[Project 02 description placeholder: Summarize typography choices, scroll pacing, and responsive grid refinements.]',
        stack: ['Next.js', 'Motion', 'Tailwind CSS'],
        aspectRatio: '3:4',
        slotLabel: 'PROJECT 02 MEDIA · 3:4',
        imageSrc: '',
        liveUrl: '',
      },
      {
        id: 'project-03',
        index: '03',
        title: '[PROJECT TITLE 03]',
        year: '2025',
        discipline: 'Design System & Web App',
        role: 'Frontend Engineer',
        summary:
          '[Project 03 description placeholder: Highlight reusable UI primitives, accessibility refinements, and state orchestration.]',
        stack: ['TypeScript', 'Component Library', 'Web APIs'],
        aspectRatio: '16:9',
        slotLabel: 'PROJECT 03 MEDIA · 16:9',
        imageSrc: '',
        liveUrl: '',
      },
      {
        id: 'project-04',
        index: '04',
        title: '[PROJECT TITLE 04]',
        year: '2024',
        discipline: 'Visual Experiment',
        role: 'Creative Coding',
        summary:
          '[Project 04 description placeholder: Note any shader, canvas, or experimental layout study explored in this piece.]',
        stack: ['Canvas', 'TypeScript', 'Motion'],
        aspectRatio: '4:3',
        slotLabel: 'PROJECT 04 MEDIA · 4:3',
        imageSrc: '',
        liveUrl: '',
      },
    ],
  },
  photography: {
    enabled: true,
    sectionTitle: 'Visual Journal',
    sectionSubtitle: 'Selected Frames',
    rollLabel: 'CONTACT SHEET · ROLL 01',
    sectionDescription:
      '[Photography note placeholder: Quiet observations in light, shadow, and architecture. Replace each slot below with your own photographs via `imageSrc`.]',
    galleryItems: [
      {
        id: 'frame-01',
        frameCode: '01A',
        title: '[FRAME TITLE 01]',
        caption: '[Caption placeholder: Late afternoon shadows across concrete stairs.]',
        date: '2026.02',
        location: '[LOCATION 01]',
        cameraMeta: '[35MM · F/2.8 · ISO 400]',
        aspectRatio: '3:4',
        imageSrc: '',
      },
      {
        id: 'frame-02',
        frameCode: '02A',
        title: '[FRAME TITLE 02]',
        caption: '[Caption placeholder: Rain reflections along an empty evening crossing.]',
        date: '2026.01',
        location: '[LOCATION 02]',
        cameraMeta: '[50MM · F/2.0 · ISO 800]',
        aspectRatio: '16:10',
        imageSrc: '',
      },
      {
        id: 'frame-03',
        frameCode: '03A',
        title: '[FRAME TITLE 03]',
        caption: '[Caption placeholder: Monochrome window light and quiet interior geometry.]',
        date: '2025.11',
        location: '[LOCATION 03]',
        cameraMeta: '[28MM · F/4.0 · ISO 200]',
        aspectRatio: '4:3',
        imageSrc: '',
      },
      {
        id: 'frame-04',
        frameCode: '04A',
        title: '[FRAME TITLE 04]',
        caption: '[Caption placeholder: Street signage and overhead power lines at dusk.]',
        date: '2025.10',
        location: '[LOCATION 04]',
        cameraMeta: '[35MM · F/2.0 · ISO 400]',
        aspectRatio: '3:4',
        imageSrc: '',
      },
    ],
  },
  music: {
    enabled: true,
    sectionTitle: 'Sound Notes',
    sectionSubtitle: 'Music & Guitar',
    instrument: '[INSTRUMENT: ELECTRIC / ACOUSTIC GUITAR]',
    trackTitle: '[TRACK / LOOP SKETCH TITLE]',
    tuning: '[TUNING: E A D G B E]',
    tempo: '[92 BPM]',
    description:
      '[Sound note placeholder: Short reflection on guitar arrangements, ambient chord voicings, or late-night tape sketches. Add an `audioSrc` path in portfolio-config.ts to enable playback.]',
    audioSrc: '',
    externalLinkLabel: '[LISTEN / ARCHIVE LINK]',
    externalLinkUrl: '',
  },
  contact: {
    headline: "LET'S BUILD SOMETHING EXPRESSIVE",
    subtext:
      '[Contact note placeholder: Open to creative frontend collaborations, design engineering roles, and selected commissions.]',
  },
};
