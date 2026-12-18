import type { StaticImageData } from 'next/image';
import heroMascotCleanImg from '@/src/assets/images/hero_mascot_clean_1797439428942.jpg';
import aboutConceptPortraitImg from '@/src/assets/images/about_concept_portrait_1797552507182.jpg';
import nuronekoEditorialKeyartImg from '@/src/assets/images/nuroneko_editorial_keyart_1797552507902.jpg';
import pawshootGameArtworkImg from '@/src/assets/images/pawshoot_game_artwork_1797552506838.jpg';
import journalUrbanStudiesImg from '@/src/assets/images/journal_urban_studies_1797552510509.jpg';
import journalQuietLandscapesImg from '@/src/assets/images/journal_quiet_landscapes_1797552509599.jpg';
import journalHumanMomentsImg from '@/src/assets/images/journal_human_moments_1797552509797.jpg';
import type { SynthTrackPreset } from '@/lib/audio-synth';

export type Language = 'en' | 'id';
export type LocalizedText = Record<Language, string>;
export type AssetSource = string | StaticImageData;

export interface SocialLinkItem {
  label: string;
  category: LocalizedText;
  href: string;
}

export interface ServiceItem {
  index: string;
  title: LocalizedText;
  summary: LocalizedText;
  deliverables: LocalizedText[];
}

export interface FeaturedProjectConfig {
  marqueeText: LocalizedText;
  title: string;
  year: string;
  discipline: LocalizedText;
  summary: LocalizedText;
  stack: string[];
  slotLabel: LocalizedText;
  artworkKindLabel: LocalizedText;
  imageSrc: AssetSource;
  liveUrl: string;
  repoUrl: string;
}

export interface ProjectGalleryItem {
  id: string;
  index: string;
  title: string;
  year: string;
  discipline: LocalizedText;
  role: LocalizedText;
  summary: LocalizedText;
  stack: string[];
  aspectRatio: '16:9' | '4:3' | '3:4' | '9:16';
  slotLabel: LocalizedText;
  artworkKindLabel: LocalizedText;
  imageSrc: AssetSource;
  liveUrl: string;
  repoUrl?: string;
}

export type JournalGfxTheme = 'urban' | 'landscape' | 'everyday' | 'human';

export interface PhotoJournalItem {
  id: string;
  frameCode: string;
  title: LocalizedText;
  themeLabel: LocalizedText;
  gfxTheme: JournalGfxTheme;
  caption: LocalizedText;
  studyKind: LocalizedText;
  seriesLabel: LocalizedText;
  mediumLabel: LocalizedText;
  aspectRatio: '3:4' | '4:3' | '16:10';
  imageSrc?: AssetSource;
}

export interface MusicTrackItem {
  id: string;
  index: string;
  title: string;
  genre: LocalizedText;
  bpm: number;
  duration: string;
  synthPreset: SynthTrackPreset;
  /** Optional external audio file path (e.g. '/audio/track-01.mp3'). Overrides procedural Web Audio synth loop when provided. */
  audioSrc: string;
}

export interface PortfolioConfig {
  identity: {
    name: string;
    jpName: string;
    brandMark: string;
    role: LocalizedText;
    location: string;
    availability: LocalizedText;
    email: string;
    copyrightYear: string;
    socials: SocialLinkItem[];
  };
  navigation: {
    brandLabel: string;
    links: { key: string; label: LocalizedText; href: string }[];
    ctaLabel: LocalizedText;
    ctaHref: string;
  };
  hero: {
    kicker: LocalizedText;
    headlineLines: string[];
    introStatement: LocalizedText;
    identityLabel: LocalizedText;
    mascotImage: StaticImageData;
    mascotLabel: string;
    mascotAlt: LocalizedText;
    scrollLabel: LocalizedText;
  };
  about: {
    sectionTitle: LocalizedText;
    sectionIndex: LocalizedText;
    headlineLines: LocalizedText[];
    paragraphs: LocalizedText[];
    closingMicrocopy: LocalizedText;
    portraitImageSrc: AssetSource;
    portraitAlt: LocalizedText;
    portraitLabel: LocalizedText;
    portraitKindLabel: LocalizedText;
    floatingLabel: LocalizedText;
    footerTag: string;
  };
  services: {
    sectionTitle: LocalizedText;
    sectionSubtitle: LocalizedText;
    stampLabel: LocalizedText;
    focusPracticeLabel: LocalizedText;
    footerDisciplinesLabel: LocalizedText;
    items: ServiceItem[];
  };
  featuredProject: FeaturedProjectConfig;
  moreProjects: {
    sectionTitle: LocalizedText;
    sectionIntro: LocalizedText;
    items: ProjectGalleryItem[];
  };
  photography: {
    enabled: boolean;
    sectionTitle: LocalizedText;
    sectionSubtitle: LocalizedText;
    rollLabel: LocalizedText;
    stampLabel: LocalizedText;
    sectionDescription: LocalizedText;
    galleryItems: PhotoJournalItem[];
  };
  music: {
    enabled: boolean;
    sectionTitle: LocalizedText;
    sectionSubtitle: LocalizedText;
    stampLabel: LocalizedText;
    instrument: LocalizedText;
    tuning: string;
    description: LocalizedText;
    externalLinkLabel: LocalizedText;
    externalLinkUrl: string;
    tracks: MusicTrackItem[];
  };
  contact: {
    sectionLabel: LocalizedText;
    stampLabel: LocalizedText;
    headline: LocalizedText;
    subtext: LocalizedText;
    directInboxLabel: LocalizedText;
    sendEmailLabel: LocalizedText;
    copyEmailLabel: LocalizedText;
    emailCopiedLabel: LocalizedText;
    elsewhereLabel: LocalizedText;
    endOfIssueLabel: LocalizedText;
  };
  ui: {
    introSubtitle: string;
    introPlate: LocalizedText;
    returnToFreeScroll: LocalizedText;
    freeScrollShort: LocalizedText;
    focusedBadge: LocalizedText;
    brandReturnTooltip: LocalizedText;
    brandTopTooltip: LocalizedText;
    openMenuAria: LocalizedText;
    closeMenuAria: LocalizedText;
    audioMixerTitle: LocalizedText;
    audioUiSfx: LocalizedText;
    audioPianoTracks: LocalizedText;
    audioCatRunner: LocalizedText;
    audioMutedHint: LocalizedText;
    audioOn: LocalizedText;
    audioOff: LocalizedText;
    langSwitchAria: LocalizedText;
    prev: LocalizedText;
    next: LocalizedText;
    details: LocalizedText;
    hide: LocalizedText;
    viewProject: LocalizedText;
    githubRepo: LocalizedText;
    previewPendingNotice: LocalizedText;
    repoPendingNotice: LocalizedText;
    workHeaderTitle: LocalizedText;
    workFeaturedBadge: LocalizedText;
    workArchiveBadge: LocalizedText;
    workRoleLabel: LocalizedText;
    workResolutionLabel: LocalizedText;
    workFormatLabel: LocalizedText;
    workFormatValue: LocalizedText;
    workFocusLabel: LocalizedText;
    workFocusValue: LocalizedText;
    workSourceLabel: LocalizedText;
    workSourceValue: LocalizedText;
    photoSelectPlate: LocalizedText;
    photoFramePrefix: LocalizedText;
    photoPlateOverlay: LocalizedText;
    soundSynthTab: LocalizedText;
    soundTracksTab: LocalizedText;
    soundTrackLogHeader: LocalizedText;
    soundSlotsLabel: LocalizedText;
    soundFooterTag: LocalizedText;
    waveformPolyLive: LocalizedText;
    waveformPlayingPrefix: LocalizedText;
    waveformStaticTrace: LocalizedText;
    waveformActive: LocalizedText;
    waveformStandby: LocalizedText;
    synthNotePrefix: LocalizedText;
    synthKeysActive: LocalizedText;
    synthTapHint: LocalizedText;
    synthSwipeHint: LocalizedText;
    synthFocusLocked: LocalizedText;
    synthClickToType: LocalizedText;
    synthMutedBanner: LocalizedText;
    synthEnableBtn: LocalizedText;
    catRunnerTitle: LocalizedText;
    catBestLabel: LocalizedText;
    catScoreLabel: LocalizedText;
    catIdlePrompt: LocalizedText;
    catGameOver: LocalizedText;
    catRestart: LocalizedText;
    catControlsFooter: LocalizedText;
    catEngineFooter: LocalizedText;
    cursorLabels: {
      VIEW: LocalizedText;
      OPEN: LocalizedText;
      PLAY: LocalizedText;
      COPY: LocalizedText;
      GO: LocalizedText;
      FREE: LocalizedText;
      TOP: LocalizedText;
      SCROLL: LocalizedText;
      EXIT: LocalizedText;
    };
    transitions: Record<string, LocalizedText>;
  };
}

/**
 * CENTRALIZED PORTFOLIO ASSET, CONTENT & BILINGUAL (ID | EN) CONFIGURATION
 * Replace any imageSrc with a static import or public root path (e.g. '/images/photo.jpg').
 * Replace any track audioSrc with a local static path (e.g. '/audio/track-01.mp3') to override procedural Web Audio synthesis.
 */
export const portfolioConfig: PortfolioConfig = {
  identity: {
    name: 'ANNUR MUSTHOFA',
    jpName: 'アンヌル・ムストファ',
    brandMark: 'AIKO',
    role: {
      en: 'PROGRAMMER · PHOTOGRAPHER · MUSICIAN',
      id: 'PROGRAMMER · FOTOGRAFER · MUSISI',
    },
    location: 'INDONESIA · GMT+7',
    availability: {
      en: 'OPEN TO COLLABORATIONS',
      id: 'TERBUKA UNTUK KOLABORASI',
    },
    email: 'annurmusthofa.id@gmail.com',
    copyrightYear: '2026',
    socials: [
      {
        label: 'GITHUB',
        category: { en: 'Development', id: 'Pengembangan' },
        href: 'https://github.com/aikoaii',
      },
      {
        label: 'INSTAGRAM',
        category: { en: 'Visual & Journal', id: 'Visual & Jurnal' },
        href: 'https://instagram.com',
      },
      {
        label: 'YOUTUBE',
        category: { en: 'Music & Video', id: 'Musik & Video' },
        href: 'https://youtube.com',
      },
      {
        label: 'LINKEDIN',
        category: { en: 'Professional', id: 'Profesional' },
        href: 'https://linkedin.com',
      },
      {
        label: 'FACEBOOK',
        category: { en: 'Community', id: 'Komunitas' },
        href: 'https://facebook.com',
      },
    ],
  },
  navigation: {
    brandLabel: '「AIKO」',
    links: [
      { key: 'about', label: { en: 'ABOUT', id: 'TENTANG' }, href: '#about' },
      { key: 'explore', label: { en: 'EXPLORE', id: 'EKSPLORASI' }, href: '#services' },
      { key: 'work', label: { en: 'WORK', id: 'KARYA' }, href: '#work' },
      { key: 'photo', label: { en: 'PHOTO', id: 'FOTO' }, href: '#journal' },
      { key: 'sound', label: { en: 'SOUND', id: 'SUARA' }, href: '#sound' },
    ],
    ctaLabel: { en: 'CONTACT', id: 'KONTAK' },
    ctaHref: '#contact',
  },
  hero: {
    kicker: {
      en: 'ISSUE 01 — LOGIC / LIGHT / RHYTHM',
      id: 'EDISI 01 — LOGIKA / CAHAYA / RITME',
    },
    headlineLines: ['ANNUR', 'MUSTHOFA'],
    introStatement: {
      en: 'I build with code, capture moments through photography, and express ideas through music.',
      id: 'Saya membangun lewat kode, menangkap momen melalui fotografi, dan mengekspresikan ide lewat musik.',
    },
    identityLabel: { en: 'IDENTITY', id: 'IDENTITAS' },
    mascotImage: heroMascotCleanImg,
    mascotLabel: 'FIG. 01 · AIKO',
    mascotAlt: {
      en: 'AIKO editorial character concept art wearing headphones, holding a laptop, with a padded guitar bag on his back',
      id: 'Karya konsep karakter editorial AIKO mengenakan headphone, memegang laptop, dan membawa tas gitar di punggung',
    },
    scrollLabel: { en: 'Scroll to explore', id: 'Gulir untuk menjelajah' },
  },
  about: {
    sectionTitle: { en: 'About', id: 'Tentang' },
    sectionIndex: { en: '01 · PROFILE', id: '01 · PROFIL' },
    headlineLines: [
      { en: 'THREE MEDIUMS.', id: 'TIGA MEDIUM.' },
      { en: 'ONE CURIOSITY.', id: 'SATU RASA INGIN TAHU.' },
    ],
    paragraphs: [
      {
        en: "I'm Annur Musthofa. I enjoy exploring how things work, noticing the little details others might overlook, and finding different ways to turn ideas into something tangible.",
        id: 'Saya Annur Musthofa. Saya senang menelusuri cara sesuatu bekerja, memperhatikan detail kecil yang kerap terlewat, dan mencari berbagai cara untuk mewujudkan ide menjadi karya nyata.',
      },
      {
        en: 'That curiosity takes me from experimenting with code to framing a photograph or picking up a guitar. Each practice offers a different perspective, keeps me learning, and gives me another way to express what I imagine.',
        id: 'Rasa ingin tahu itu membawa saya dari bereksperimen dengan kode, membingkai fotografi, hingga memainkan gitar. Setiap disiplin memberi sudut pandang baru, menjaga semangat belajar, dan membuka cara lain untuk mengekspresikan gagasan.',
      },
    ],
    closingMicrocopy: {
      en: 'ALWAYS CURIOUS · ALWAYS EXPLORING · ALWAYS CREATING',
      id: 'SELALU PENASARAN · SELALU MENJELAJAH · SELALU BERKARYA',
    },
    portraitImageSrc: aboutConceptPortraitImg,
    portraitAlt: {
      en: 'Monochrome risograph concept illustration of a creative silhouette with headphones, 35mm film camera, and acoustic guitar',
      id: 'Ilustrasi konsep risograf monokrom siluet kreator dengan headphone, kamera film, dan gitar akustik',
    },
    portraitLabel: {
      en: 'CONCEPT ART · VISUAL STUDY',
      id: 'KARYA KONSEP · STUDI VISUAL',
    },
    portraitKindLabel: {
      en: 'EDITORIAL CONCEPT ART',
      id: 'KARYA KONSEP EDITORIAL',
    },
    floatingLabel: {
      en: 'CODE · FRAME · SOUND',
      id: 'KODE · BINGKAI · SUARA',
    },
    footerTag: 'PROFILE // ANNUR MUSTHOFA',
  },
  services: {
    sectionTitle: { en: 'Explore', id: 'Eksplorasi' },
    sectionSubtitle: { en: 'Creative Practice', id: 'Praktik Kreatif' },
    stampLabel: { en: 'CAPABILITIES', id: 'KAPABILITAS' },
    focusPracticeLabel: { en: 'FOCUS PRACTICE', id: 'BIDANG FOKUS' },
    footerDisciplinesLabel: {
      en: '04 DISCIPLINES · SYSTEM · GAME · PHOTO · SOUND',
      id: '04 DISIPLIN · SISTEM · GAME · FOTO · SUARA',
    },
    items: [
      {
        index: '01',
        title: {
          en: 'Programming & Software Development',
          id: 'Pemrograman & Pengembangan Perangkat Lunak',
        },
        summary: {
          en: 'Exploring software development across multiple programming languages, from low-level programming and system architecture to building applications and development tools.',
          id: 'Menjelajahi pengembangan perangkat lunak lintas bahasa pemrograman, mulai dari pemrograman tingkat rendah dan arsitektur sistem hingga membangun aplikasi dan perkakas pengembang.',
        },
        deliverables: [
          { en: 'C', id: 'C' },
          { en: 'C++', id: 'C++' },
          { en: 'Rust', id: 'Rust' },
          { en: 'JavaScript', id: 'JavaScript' },
          { en: 'TypeScript', id: 'TypeScript' },
          { en: 'Python', id: 'Python' },
          { en: 'Low-Level Programming', id: 'Pemrograman Tingkat Rendah' },
          { en: 'System Architecture', id: 'Arsitektur Sistem' },
          { en: 'Application Development', id: 'Pengembangan Aplikasi' },
        ],
      },
      {
        index: '02',
        title: {
          en: 'Indie Game Development',
          id: 'Pengembangan Game Indie',
        },
        summary: {
          en: 'Designing and prototyping interactive games, exploring gameplay mechanics, game systems, physics, and 2D/3D asset creation.',
          id: 'Merancang dan membuat prototipe game interaktif, mengeksplorasi mekanika bermain, sistem game, fisika, serta pembuatan aset 2D/3D.',
        },
        deliverables: [
          { en: 'Game Design', id: 'Desain Game' },
          { en: 'Gameplay Mechanics', id: 'Mekanika Gameplay' },
          { en: 'Game Systems', id: 'Sistem Game' },
          { en: 'Prototyping', id: 'Prototyping' },
          { en: 'Game Physics', id: 'Fisika Game' },
          { en: '3D Modelling', id: 'Pemodelan 3D' },
        ],
      },
      {
        index: '03',
        title: {
          en: 'Photography & Visual Storytelling',
          id: 'Fotografi & Bercerita Visual',
        },
        summary: {
          en: 'Observing light, colors, and composition to capture meaningful moments and tell visual stories through photography and thoughtful editing.',
          id: 'Mengamati cahaya, warna, dan komposisi untuk menangkap momen bermakna serta merangkai cerita visual melalui fotografi dan penyuntingan yang matang.',
        },
        deliverables: [
          { en: 'Composition', id: 'Komposisi' },
          { en: 'Lighting', id: 'Pencahayaan' },
          { en: 'Color Grading', id: 'Gradasi Warna' },
          { en: 'Visual Storytelling', id: 'Narasi Visual' },
        ],
      },
      {
        index: '04',
        title: {
          en: 'Music & Guitar',
          id: 'Musik & Gitar',
        },
        summary: {
          en: 'Playing guitar and exploring different musical instruments, arranging songs, and experimenting with melody, harmony, rhythm, and sound.',
          id: 'Bermain gitar dan mengeksplorasi berbagai instrumen musik, mengaransemen lagu, serta bereksperimen dengan melodi, harmoni, ritme, dan suara.',
        },
        deliverables: [
          { en: 'Guitar', id: 'Gitar' },
          { en: 'Multi-Instrumental', id: 'Multi-Instrumen' },
          { en: 'Song Arrangement', id: 'Aransemen Lagu' },
          { en: 'Music Composition', id: 'Komposisi Musik' },
        ],
      },
    ],
  },
  featuredProject: {
    marqueeText: {
      en: 'LATEST PROJECT · SELECTED CASE STUDY · FEATURED BUILD',
      id: 'PROYEK TERBARU · STUDI KASUS PILIHAN · KARYA UTAMA',
    },
    title: 'NURONEKO',
    year: '2026',
    discipline: {
      en: 'Linux Desktop Environment / Dotfiles',
      id: 'Lingkungan Desktop Linux / Dotfiles',
    },
    summary: {
      en: 'A modular Linux desktop environment and dotfiles project built around Hyprland, focused on customization, modularity, and desktop experience.',
      id: 'Proyek lingkungan desktop Linux modular dan dotfiles berbasis Hyprland yang berfokus pada kustomisasi, modularitas, dan pengalaman desktop yang rapi.',
    },
    stack: ['Artix Linux', 'Hyprland', 'Shell', 'Lua', 'Rust'],
    slotLabel: {
      en: 'NURONEKO · CONCEPT KEY ART',
      id: 'NURONEKO · KARYA KONSEP UTAMA',
    },
    artworkKindLabel: {
      en: 'CONCEPT KEY ART',
      id: 'KARYA KONSEP',
    },
    imageSrc: nuronekoEditorialKeyartImg,
    liveUrl: '',
    repoUrl: '',
  },
  moreProjects: {
    sectionTitle: { en: 'More Projects', id: 'Proyek Lainnya' },
    sectionIntro: {
      en: 'Selected builds, prototypes, and experiments—each entry expands inline with architecture notes and repository details.',
      id: 'Kumpulan eksperimen, prototipe, dan karya pilihan—setiap entri dapat dibuka untuk melihat catatan arsitektur dan detail proyek.',
    },
    items: [
      {
        id: 'pawshoot',
        index: '01',
        title: 'PAWSHOOT',
        year: '2026',
        discipline: { en: 'Game Development', id: 'Pengembangan Game' },
        role: {
          en: 'Gameplay & Systems Prototype',
          id: 'Prototipe Gameplay & Sistem',
        },
        summary: {
          en: 'A C++ and Raylib 2D top-down shooter prototype exploring gameplay mechanics, player movement, and interactive game systems.',
          id: 'Prototipe game 2D top-down shooter menggunakan C++ dan Raylib yang mengeksplorasi mekanika bermain, pergerakan pemain, dan sistem game interaktif.',
        },
        stack: ['C++', 'Raylib', 'Game Development'],
        aspectRatio: '9:16',
        slotLabel: {
          en: 'PAWSHOOT · GAME CONCEPT ART (9:16)',
          id: 'PAWSHOOT · KARYA KONSEP GAME (9:16)',
        },
        artworkKindLabel: {
          en: 'GAME CONCEPT ART',
          id: 'KARYA KONSEP GAME',
        },
        imageSrc: pawshootGameArtworkImg,
        liveUrl: '',
        repoUrl: '',
      },
    ],
  },
  photography: {
    enabled: true,
    sectionTitle: { en: 'Visual Journal', id: 'Jurnal Visual' },
    sectionSubtitle: { en: 'Visual Studies', id: 'Studi Visual' },
    rollLabel: {
      en: 'MONOGRAPH EDITION · 04 PLATES',
      id: 'EDISI MONOGRAF · 04 KARYA',
    },
    stampLabel: { en: 'VISUAL STUDY', id: 'STUDI VISUAL' },
    sectionDescription: {
      en: 'Four visual studies across urban geometry, quiet landscapes, everyday textures, and human presence—presented as original editorial illustrations until paired with photographs.',
      id: 'Empat studi visual seputar geometri urban, lanskap tenang, tekstur harian, dan kehadiran manusia—disajikan dalam bentuk ilustrasi editorial orisinal.',
    },
    galleryItems: [
      {
        id: 'urban-studies',
        frameCode: '01A',
        title: { en: 'URBAN STUDIES', id: 'STUDI URBAN' },
        themeLabel: { en: 'ARCHITECTURE & STREET', id: 'ARSITEKTUR & JALANAN' },
        gfxTheme: 'urban',
        caption: {
          en: 'Concrete facades, overhead utility lines, and sharp afternoon shadows cutting across quiet city streets.',
          id: 'Fasad beton, kabel listrik melintang, dan bayangan sore yang tegas membelah sudut jalan kota yang tenang.',
        },
        studyKind: { en: 'VISUAL STUDY', id: 'STUDI VISUAL' },
        seriesLabel: { en: 'PLATE 01', id: 'LEMBAR 01' },
        mediumLabel: {
          en: 'EDITORIAL ILLUSTRATION · HALFTONE',
          id: 'ILUSTRASI EDITORIAL · HALFTONE',
        },
        aspectRatio: '3:4',
        imageSrc: journalUrbanStudiesImg,
      },
      {
        id: 'quiet-landscapes',
        frameCode: '02A',
        title: { en: 'QUIET LANDSCAPES', id: 'LANSKAP TENANG' },
        themeLabel: { en: 'NATURE & HORIZON', id: 'ALAM & HORIZON' },
        gfxTheme: 'landscape',
        caption: {
          en: 'Distant ridgelines, wind-bent trees, and unhurried skies observed in stillness before dusk.',
          id: 'Punggung bukit di kejauhan, pepohonan tertiup angin, dan langit senja yang diamati dalam ketenangan.',
        },
        studyKind: { en: 'VISUAL STUDY', id: 'STUDI VISUAL' },
        seriesLabel: { en: 'PLATE 02', id: 'LEMBAR 02' },
        mediumLabel: {
          en: 'EDITORIAL ILLUSTRATION · INK & PAPER',
          id: 'ILUSTRASI EDITORIAL · TINTA & KERTAS',
        },
        aspectRatio: '16:10',
        imageSrc: journalQuietLandscapesImg,
      },
      {
        id: 'everyday-fragments',
        frameCode: '03A',
        title: { en: 'EVERYDAY FRAGMENTS', id: 'FRAGMEN HARIAN' },
        themeLabel: { en: 'STILL LIFE & TEXTURE', id: 'STILL LIFE & TEKSTUR' },
        gfxTheme: 'everyday',
        caption: {
          en: 'Window light falling across ceramic cups, open paper pages, and small tactile details of daily routine.',
          id: 'Cahaya jendela yang jatuh di atas cangkir keramik, halaman kertas terbuka, dan detail kecil keseharian.',
        },
        studyKind: { en: 'VISUAL STUDY', id: 'STUDI VISUAL' },
        seriesLabel: { en: 'PLATE 03', id: 'LEMBAR 03' },
        mediumLabel: {
          en: 'VECTOR RISOGRAPH · STILL LIFE',
          id: 'RISOGRAF VEKTOR · STILL LIFE',
        },
        aspectRatio: '4:3',
      },
      {
        id: 'human-moments',
        frameCode: '04A',
        title: { en: 'HUMAN MOMENTS', id: 'MOMEN MANUSIA' },
        themeLabel: { en: 'CANDID & SILHOUETTES', id: 'KANDID & SILUET' },
        gfxTheme: 'human',
        caption: {
          en: 'Fleeting silhouettes at pedestrian crossings, brief pauses, and unposed gestures of everyday life.',
          id: 'Siluet pejalan kaki di penyeberangan, jeda singkat, dan gerak alami kehidupan sehari-hari.',
        },
        studyKind: { en: 'VISUAL STUDY', id: 'STUDI VISUAL' },
        seriesLabel: { en: 'PLATE 04', id: 'LEMBAR 04' },
        mediumLabel: {
          en: 'EDITORIAL ILLUSTRATION · MONOCHROME',
          id: 'ILUSTRASI EDITORIAL · MONOKROM',
        },
        aspectRatio: '3:4',
        imageSrc: journalHumanMomentsImg,
      },
    ],
  },
  music: {
    enabled: true,
    sectionTitle: { en: 'Sound Notes', id: 'Catatan Suara' },
    sectionSubtitle: { en: 'Music & Guitar', id: 'Musik & Gitar' },
    stampLabel: { en: 'SYNTH & LOOPS', id: 'SYNTH & LOOP' },
    instrument: {
      en: 'ELECTRIC / ACOUSTIC GUITAR · KEYS',
      id: 'GITAR ELEKTRIK / AKUSTIK · TUTS',
    },
    tuning: 'TUNING · E A D G B E',
    description: {
      en: 'Original short instrumental loops synthesized directly with Web Audio API alongside an interactive two-octave polyphonic keyboard. All audio remains muted until you enable playback.',
      id: 'Loop instrumental pendek orisinal yang disintesis langsung lewat Web Audio API bersama keyboard polifonik dua oktaf. Seluruh audio tetap senyap hingga Anda mengaktifkannya.',
    },
    externalLinkLabel: {
      en: 'YOUTUBE / SOUND ARCHIVE',
      id: 'YOUTUBE / ARSIP SUARA',
    },
    externalLinkUrl: '',
    tracks: [
      {
        id: 'sketch-01',
        index: '01',
        title: 'TAPE SKETCH 01',
        genre: { en: 'Ambient Guitar Synth', id: 'Synth Gitar Ambien' },
        bpm: 84,
        duration: '00:11',
        synthPreset: 'ambient-guitar',
        audioSrc: '',
      },
      {
        id: 'sketch-02',
        index: '02',
        title: 'RAINY CHORD STUDY',
        genre: { en: 'Lo-Fi Instrumental', id: 'Instrumental Lo-Fi' },
        bpm: 96,
        duration: '00:10',
        synthPreset: 'lofi-study',
        audioSrc: '',
      },
      {
        id: 'sketch-03',
        index: '03',
        title: 'NIGHT LOOP NO. 3',
        genre: { en: 'Soft Electronic', id: 'Elektronik Lembut' },
        bpm: 78,
        duration: '00:12',
        synthPreset: 'soft-electronic',
        audioSrc: '',
      },
    ],
  },
  contact: {
    sectionLabel: { en: 'CONTACT', id: 'KONTAK' },
    stampLabel: { en: 'DIRECT INBOX', id: 'KOTAK MASUK' },
    headline: {
      en: "LET'S MAKE SOMETHING THAT RESONATES.",
      id: 'MARI CIPTAKAN SESUATU YANG BERGEMA.',
    },
    subtext: {
      en: 'Have an idea, a project, or simply want to say hello? My inbox is always open.',
      id: 'Punya ide, proyek, atau sekadar ingin menyapa? Kotak masuk saya selalu terbuka.',
    },
    directInboxLabel: { en: 'DIRECT INBOX', id: 'EMAIL LANGSUNG' },
    sendEmailLabel: { en: 'Send Email', id: 'Kirim Email' },
    copyEmailLabel: { en: 'Copy Email', id: 'Salin Email' },
    emailCopiedLabel: { en: 'Email Copied', id: 'Email Tersalin' },
    elsewhereLabel: { en: 'ELSEWHERE', id: 'TAUTAN LAIN' },
    endOfIssueLabel: { en: 'END OF ISSUE', id: 'AKHIR EDISI' },
  },
  ui: {
    introSubtitle: 'CODE · FRAME · SOUND',
    introPlate: { en: 'OPENING PLATE', id: 'HALAMAN PEMBUKA' },
    returnToFreeScroll: {
      en: 'ESC · RETURN TO FREE SCROLL',
      id: 'ESC · KEMBALI KE MODE GULIR',
    },
    freeScrollShort: {
      en: 'ESC · FREE SCROLL',
      id: 'ESC · MODE GULIR',
    },
    focusedBadge: { en: 'FOCUSED', id: 'FOKUS' },
    brandReturnTooltip: {
      en: 'Return to Free Scroll Mode',
      id: 'Kembali ke Mode Gulir Bebas',
    },
    brandTopTooltip: { en: 'Back to top', id: 'Kembali ke atas' },
    openMenuAria: { en: 'Open navigation menu', id: 'Buka menu navigasi' },
    closeMenuAria: { en: 'Close navigation menu', id: 'Tutup menu navigasi' },
    audioMixerTitle: { en: 'AUDIO CHANNELS', id: 'KANAL AUDIO' },
    audioUiSfx: { en: 'UI SFX', id: 'EFEK UI' },
    audioPianoTracks: { en: 'PIANO & LOOPS', id: 'PIANO & LOOP' },
    audioCatRunner: { en: 'CAT RUNNER', id: 'CAT RUNNER' },
    audioMutedHint: {
      en: 'Muted by default until enabled',
      id: 'Senyap bawaan hingga diaktifkan',
    },
    audioOn: { en: 'SFX ON', id: 'SFX AKTIF' },
    audioOff: { en: 'SFX OFF', id: 'SFX MATI' },
    langSwitchAria: { en: 'Switch language', id: 'Ganti bahasa' },
    prev: { en: 'PREV', id: 'SEBELUMNYA' },
    next: { en: 'NEXT', id: 'BERIKUTNYA' },
    details: { en: 'Details', id: 'Detail' },
    hide: { en: 'Hide', id: 'Tutup' },
    viewProject: { en: 'View Project', id: 'Lihat Proyek' },
    githubRepo: { en: 'GitHub Repository', id: 'Repositori GitHub' },
    previewPendingNotice: {
      en: 'Project preview link will be published soon.',
      id: 'Tautan pratinjau proyek akan segera tersedia.',
    },
    repoPendingNotice: {
      en: 'Repository link is being prepared.',
      id: 'Tautan repositori sedang disiapkan.',
    },
    workHeaderTitle: { en: 'WORK', id: 'KARYA' },
    workFeaturedBadge: { en: 'FEATURED', id: 'UTAMA' },
    workArchiveBadge: { en: 'ARCHIVE', id: 'ARSIP' },
    workRoleLabel: { en: 'ROLE', id: 'PERAN' },
    workResolutionLabel: { en: 'FORMAT SPEC', id: 'SPESIFIKASI' },
    workFormatLabel: { en: 'GENRE', id: 'GENRE' },
    workFormatValue: { en: '2D TOP-DOWN SHOOTER', id: '2D TOP-DOWN SHOOTER' },
    workFocusLabel: { en: 'FOCUS', id: 'FOKUS' },
    workFocusValue: {
      en: 'MOVEMENT · MECHANICS · GAME SYSTEMS',
      id: 'GERAK · MEKANIKA · SISTEM GAME',
    },
    workSourceLabel: { en: 'ARTWORK', id: 'KARYA VISUAL' },
    workSourceValue: {
      en: 'CONCEPT ART POSTER (9:16)',
      id: 'POSTER KONSEP GAME (9:16)',
    },
    photoSelectPlate: {
      en: 'SELECT PLATE · CONTACT SHEET',
      id: 'PILIH LEMBAR · KONTAK VISUAL',
    },
    photoFramePrefix: { en: 'FRAME', id: 'BINGKAI' },
    photoPlateOverlay: { en: 'CONCEPT PLATE', id: 'LEMBAR KONSEP' },
    soundSynthTab: { en: '01 · SYNTH & PIANO', id: '01 · SYNTH & PIANO' },
    soundTracksTab: { en: '02 · ORIGINAL LOOPS', id: '02 · LOOP ORISINAL' },
    soundTrackLogHeader: {
      en: 'ORIGINAL LOOPS · SYNTH',
      id: 'LOOP ORISINAL · SYNTH',
    },
    soundSlotsLabel: { en: '03 LOOPS', id: '03 LOOP' },
    soundFooterTag: {
      en: 'SOUND · WEB AUDIO SYNTH & LOOPS',
      id: 'SUARA · SYNTH & LOOP WEB AUDIO',
    },
    waveformPolyLive: {
      en: 'WEB AUDIO · POLY SYNTH LIVE',
      id: 'WEB AUDIO · POLY SYNTH AKTIF',
    },
    waveformPlayingPrefix: { en: 'PLAYING', id: 'MEMUTAR' },
    waveformStaticTrace: {
      en: 'WAVEFORM MONITOR · STANDBY',
      id: 'MONITOR GELOMBANG · SIAGA',
    },
    waveformActive: { en: 'SIGNAL ACTIVE', id: 'SINYAL AKTIF' },
    waveformStandby: { en: 'STANDBY', id: 'SIAGA' },
    synthNotePrefix: { en: 'NOTE:', id: 'NADA:' },
    synthKeysActive: {
      en: 'KEYS ACTIVE (Z–M / Q–U)',
      id: 'TOMBOL AKTIF (Z–M / Q–U)',
    },
    synthTapHint: {
      en: 'ENABLE AUDIO & TAP PIANO',
      id: 'AKTIFKAN AUDIO & TEKAN TUTS',
    },
    synthSwipeHint: {
      en: 'SWIPE KEYBED · MULTI-TOUCH READY',
      id: 'GESER TUTS · DUKUNG MULTI-SENTUH',
    },
    synthFocusLocked: {
      en: 'KEYBOARD FOCUS LOCKED',
      id: 'FOKUS KEYBOARD AKTIF',
    },
    synthClickToType: {
      en: 'CLICK KEYBOARD TO TYPE NOTES',
      id: 'KLIK PIANO UNTUK MAIN LEWAT KEYBOARD',
    },
    synthMutedBanner: {
      en: 'PIANO & LOOPS MUTED',
      id: 'AUDIO PIANO & LOOP SENYAP',
    },
    synthEnableBtn: { en: 'ENABLE AUDIO', id: 'AKTIFKAN AUDIO' },
    catRunnerTitle: { en: 'MINI GAME · CAT RUNNER', id: 'MINI GAME · CAT RUNNER' },
    catBestLabel: { en: 'BEST', id: 'TERBAIK' },
    catScoreLabel: { en: 'SCORE', id: 'SKOR' },
    catIdlePrompt: {
      en: 'PRESS SPACE / ↑ / TAP TO RUN',
      id: 'TEKAN SPASI / ↑ / SENTUH UNTUK LARI',
    },
    catGameOver: { en: 'GAME OVER', id: 'PERMAINAN SELESAI' },
    catRestart: { en: 'Restart', id: 'Main Lagi' },
    catControlsFooter: {
      en: 'CONTROLS: SPACE · ↑ · CLICK / TAP',
      id: 'KONTROL: SPASI · ↑ · KLIK / SENTUH',
    },
    catEngineFooter: {
      en: 'PIXEL CAT · TOUCH & KEYS',
      id: 'KUCING PIKSEL · SENTUH & KEYBOARD',
    },
    cursorLabels: {
      VIEW: { en: 'VIEW', id: 'LIHAT' },
      OPEN: { en: 'OPEN', id: 'BUKA' },
      PLAY: { en: 'PLAY', id: 'MAIN' },
      COPY: { en: 'COPY', id: 'SALIN' },
      GO: { en: 'OPEN', id: 'BUKA' },
      FREE: { en: 'FREE', id: 'BEBAS' },
      TOP: { en: 'TOP', id: 'ATAS' },
      SCROLL: { en: 'SCROLL', id: 'GULIR' },
      EXIT: { en: 'EXIT', id: 'KELUAR' },
    },
    transitions: {
      '#top': { en: 'FREE SCROLL // HERO', id: 'GULIR BEBAS // HERO' },
      '#about': { en: 'ABOUT // PROFILE', id: 'TENTANG // PROFIL' },
      '#services': { en: 'EXPLORE // PRACTICE', id: 'EKSPLORASI // PRAKTIK' },
      '#work': { en: 'WORK // CONCEPTS', id: 'KARYA // KONSEP' },
      '#journal': { en: 'PHOTO // VISUAL JOURNAL', id: 'FOTO // JURNAL VISUAL' },
      '#sound': { en: 'SOUND // NOTES', id: 'SUARA // CATATAN' },
      '#contact': { en: 'CONTACT // INBOX', id: 'KONTAK // KOTAK MASUK' },
    },
  },
};

export function pickText(text: LocalizedText, lang: Language): string {
  return text[lang];
}
