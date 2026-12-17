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
  aspectRatio: '16:9' | '4:3' | '3:4' | '9:16';
  slotLabel: string;
  imageSrc: string;
  liveUrl: string;
  repoUrl?: string;
}

export type JournalGfxTheme = 'urban' | 'landscape' | 'everyday' | 'human';

export interface PhotoJournalItem {
  id: string;
  frameCode: string;
  title: string;
  themeLabel: string;
  gfxTheme: JournalGfxTheme;
  caption: string;
  date: string;
  location: string;
  cameraMeta: string;
  aspectRatio: '3:4' | '4:3' | '16:10';
  imageSrc: string;
}

export interface MusicTrackItem {
  id: string;
  index: string;
  title: string;
  genre: string;
  bpm: number;
  duration: string;
  audioSrc: string;
}

export interface MusicConfig {
  enabled: boolean;
  sectionTitle: string;
  sectionSubtitle: string;
  instrument: string;
  tuning: string;
  description: string;
  externalLinkLabel: string;
  externalLinkUrl: string;
  tracks: MusicTrackItem[];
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
  music: MusicConfig;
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
    email: 'annurmusthofa.id@gmail.com',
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
    sectionTitle: 'Explore',
    sectionSubtitle: 'Creative Practice',
    items: [
      {
        index: '01',
        title: 'Programming & Software Development',
        summary:
          'Exploring software development across multiple programming languages, from low-level programming and system architecture to building applications and development tools.',
        deliverables: [
          'C',
          'C++',
          'Rust',
          'JavaScript',
          'TypeScript',
          'Python',
          'Low-Level Programming',
          'System Architecture',
          'Application Development',
        ],
      },
      {
        index: '02',
        title: 'Indie Game Development',
        summary:
          'Designing and prototyping interactive games, exploring gameplay mechanics, game systems, physics, and 2D/3D asset creation.',
        deliverables: [
          'Game Design',
          'Gameplay Mechanics',
          'Game Systems',
          'Prototyping',
          'Game Physics',
          '3D Modelling',
        ],
      },
      {
        index: '03',
        title: 'Photography & Visual Storytelling',
        summary:
          'Observing light, colors, and composition to capture meaningful moments and tell visual stories through photography and thoughtful editing.',
        deliverables: [
          'Composition',
          'Lighting',
          'Color Grading',
          'Visual Storytelling',
        ],
      },
      {
        index: '04',
        title: 'Music & Guitar',
        summary:
          'Playing guitar and exploring different musical instruments, arranging songs, and experimenting with melody, harmony, rhythm, and sound.',
        deliverables: [
          'Guitar',
          'Multi-Instrumental',
          'Song Arrangement',
          'Music Composition',
        ],
      },
    ],
  },
  featuredProject: {
    marqueeText: 'LATEST PROJECT · SELECTED CASE STUDY · FEATURED BUILD',
    title: 'NURONEKO',
    year: '2026',
    discipline: 'Linux Desktop Environment / Dotfiles',
    summary:
      'A modular Linux desktop environment and dotfiles project built around Hyprland, focused on customization, modularity, and desktop experience.',
    stack: ['Artix Linux', 'Hyprland', 'Shell', 'Lua', 'Rust'],
    slotLabel: 'NURONEKO · DESKTOP SCREENSHOT',
    imageSrc: '',
    liveUrl: '',
    repoUrl: '',
  },
  moreProjects: {
    sectionTitle: 'More Projects',
    sectionIntro:
      'Selected builds, prototypes, and experiments—each entry expands inline with architecture notes and repository links.',
    items: [
      {
        id: 'pawshoot',
        index: '01',
        title: 'PAWSHOOT',
        year: '2026',
        discipline: 'Game Development',
        role: 'Gameplay & Systems Prototype',
        summary:
          'A C++ and Raylib 2D top-down shooter prototype exploring gameplay mechanics, player movement, and interactive game systems.',
        stack: ['C++', 'Raylib', 'Game Development'],
        aspectRatio: '9:16',
        slotLabel: 'PAWSHOOT · GAMEPLAY (540 × 960)',
        imageSrc: '',
        liveUrl: '',
        repoUrl: '',
      },
    ],
  },
  photography: {
    enabled: true,
    sectionTitle: 'Visual Journal',
    sectionSubtitle: 'Selected Frames',
    rollLabel: 'CONTACT SHEET · ROLL 01',
    sectionDescription:
      'Four recurring visual studies across urban geometry, quiet landscapes, everyday textures, and human presence—presented as risograph zine plates until replaced with photographs via imageSrc.',
    galleryItems: [
      {
        id: 'urban-studies',
        frameCode: '01A',
        title: 'URBAN STUDIES',
        themeLabel: 'ARCHITECTURE & STREET',
        gfxTheme: 'urban',
        caption:
          'Concrete facades, overhead utility lines, and sharp afternoon shadows cutting across quiet city streets.',
        date: 'SERIES 01',
        location: 'STREET GEOMETRY',
        cameraMeta: '35MM STUDY · CONTRAST & SHADOW',
        aspectRatio: '3:4',
        imageSrc: '',
      },
      {
        id: 'quiet-landscapes',
        frameCode: '02A',
        title: 'QUIET LANDSCAPES',
        themeLabel: 'NATURE & HORIZON',
        gfxTheme: 'landscape',
        caption:
          'Distant ridgelines, wind-bent trees, and unhurried skies observed in stillness before dusk.',
        date: 'SERIES 02',
        location: 'OPEN HORIZON',
        cameraMeta: '50MM STUDY · TREES & ATMOSPHERE',
        aspectRatio: '16:10',
        imageSrc: '',
      },
      {
        id: 'everyday-fragments',
        frameCode: '03A',
        title: 'EVERYDAY FRAGMENTS',
        themeLabel: 'STILL LIFE & TEXTURE',
        gfxTheme: 'everyday',
        caption:
          'Window light falling across ceramic cups, open paper pages, and small tactile details of daily routine.',
        date: 'SERIES 03',
        location: 'TABLETOP STUDY',
        cameraMeta: '35MM STUDY · OBJECTS & LIGHT',
        aspectRatio: '4:3',
        imageSrc: '',
      },
      {
        id: 'human-moments',
        frameCode: '04A',
        title: 'HUMAN MOMENTS',
        themeLabel: 'CANDID & SILHOUETTES',
        gfxTheme: 'human',
        caption:
          'Fleeting silhouettes at pedestrian crossings, brief pauses, and unposed gestures of everyday life.',
        date: 'SERIES 04',
        location: 'PASSING FIGURES',
        cameraMeta: '50MM STUDY · MOTION & PRESENCE',
        aspectRatio: '3:4',
        imageSrc: '',
      },
    ],
  },
  music: {
    enabled: true,
    sectionTitle: 'Sound Notes',
    sectionSubtitle: 'Music & Guitar',
    instrument: 'ELECTRIC / ACOUSTIC GUITAR · KEYS',
    tuning: 'TUNING · E A D G B E',
    description:
      'Tape sketches, guitar arrangements, and two-octave synth notes. Add real audio files via audioSrc in portfolio-config.ts to enable track playback.',
    externalLinkLabel: 'YOUTUBE / SOUND ARCHIVE',
    externalLinkUrl: '',
    tracks: [
      {
        id: 'sketch-01',
        index: '01',
        title: 'TAPE SKETCH 01',
        genre: 'Ambient Guitar',
        bpm: 84,
        duration: '02:14',
        audioSrc: '',
      },
      {
        id: 'sketch-02',
        index: '02',
        title: 'RAINY CHORD STUDY',
        genre: 'Indie Instrumental',
        bpm: 96,
        duration: '01:48',
        audioSrc: '',
      },
      {
        id: 'sketch-03',
        index: '03',
        title: 'NIGHT LOOP NO. 3',
        genre: 'Lo-Fi / Guitar & Keys',
        bpm: 78,
        duration: '02:36',
        audioSrc: '',
      },
    ],
  },
  contact: {
    headline: "LET'S MAKE SOMETHING THAT RESONATES.",
    subtext:
      'Have an idea, a project, or simply want to say hello? My inbox is always open.',
  },
};
