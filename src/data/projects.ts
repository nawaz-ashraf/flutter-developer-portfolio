/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Project, TechItem } from '../types';

export const techStackData: TechItem[] = [
  { name: 'Flutter', category: 'core', icon: 'Smartphone', description: 'Cross-platform UI development framework' },
  { name: 'Dart', category: 'core', icon: 'Cpu', description: 'Strongly-typed object-oriented language' },
  { name: 'Firebase', category: 'services', icon: 'Flame', description: 'Authentication, Firestore, Cloud Messaging, and Analytics' },
  { name: 'REST API', category: 'services', icon: 'Globe', description: 'Integration with secure web services and JSON payloads' },
  { name: 'AdMob', category: 'services', icon: 'DollarSign', description: 'Monetization through Banner, Interstitial, and Rewarded Ads' },
  { name: 'SQLite', category: 'database', icon: 'Database', description: 'Robust local relational database engine' },
  { name: 'Hive', category: 'database', icon: 'Inbox', description: 'Lightweight, ultra-fast key-value store' },
  { name: 'Git', category: 'tools', icon: 'GitBranch', description: 'Distributed version control' },
  { name: 'GitHub', category: 'tools', icon: 'Github', description: 'Code hosting and collaboration platform' },
  { name: 'Android Studio', category: 'tools', icon: 'Layers', description: 'Primary IDE for native Android integrations' },
  { name: 'VS Code', category: 'tools', icon: 'Code2', description: 'Highly optimized editor for Flutter & Dart' },
  { name: 'Material Design', category: 'core', icon: 'Palette', description: 'Google design system for gorgeous interfaces' },
];

export const projectsData: Project[] = [
  {
    id: 'candlestick-master',
    name: 'Candlestick Master',
    category: 'Trading Education',
    tagline: 'Master Candlestick Patterns & Price Action Offline',
    shortDescription: 'An interactive learning platform detailing over 50 candlestick patterns, technical indicators, and quizzes with real-time simulated charts.',
    description: 'Candlestick Master is a comprehensive education tool designed for retail traders to master technical analysis. The application teaches 50+ patterns, ranging from simple hammers to complex morning stars, using dynamic interactive charts, real-world examples, and spaced-repetition quizzes. It works entirely offline, caching trading scenarios securely.',
    features: [
      'Interactive Candlestick Patterns with Visual Visualizers',
      'Price Action & Market Structure Guides',
      'Support & Resistance Automatic Drawing Simulations',
      'Trading Indicators (RSI, MACD, EMAs) Explanations',
      'Dynamic Quiz Engine with Progress Tracking',
      'Published on Google Play Store with High Rating'
    ],
    techStack: ['Flutter', 'Dart', 'SQLite', 'Hive', 'REST API', 'Material Design'],
    featureChips: ['Candlesticks', 'Price Action', 'Support & Resistance', 'Trading Indicators', 'Interactive Quiz'],
    challengesSolved: [
      'Implemented a highly performant custom painter in Flutter to draw interactive candlestick charts supporting multi-touch gestures and pinch-zoom.',
      'Optimized local SQLite search and retrieval logic to fetch high-resolution pattern diagrams and guidelines in under 12ms.',
      'Developed a robust client-side quiz state machine that tracks user weaknesses and uses spaced-repetition models to re-test difficult patterns.'
    ],
    playStoreUrl: 'https://play.google.com/store',
    githubUrl: 'https://github.com',
    accentColor: 'from-emerald-500 to-teal-600',
    iconName: 'TrendingUp',
    images: {
      cover: './images/projects/candlestick-master/cover.png',
      screens: [
        './images/projects/candlestick-master/1.png',
        './images/projects/candlestick-master/2.png',
        './images/projects/candlestick-master/3.png',
        './images/projects/candlestick-master/4.png',
        './images/projects/candlestick-master/5.png'
      ]
    },
    mockupTheme: {
      bg: 'bg-slate-950',
      accent: 'emerald',
      type: 'trading'
    }
  },
  {
    id: 'miniplay-hub',
    name: 'MiniPlay Hub',
    category: 'Arcade Games',
    tagline: 'A Curated Collection of Retro Mini Games',
    shortDescription: 'A retro arcade compilation featuring several lightweight and highly addictive games with high-score leaderboards and reward systems.',
    description: 'MiniPlay Hub brings the classic arcade feeling right to mobile screens. Packing multiple built-in interactive mini-games (puzzles, speed-tappers, and runners), it introduces a cohesive gamified system where players earn coins, unlock powerups, and challenge other players across the globe.',
    features: [
      'Multiple Addictive Classic Mini-Games',
      'Global High-Score Leaderboards',
      'Daily Coin Rewards and Achievements',
      'In-Game Store for Theme Customizations',
      'Seamless Offline Playback support'
    ],
    techStack: ['Flutter', 'Dart', 'Hive', 'REST API', 'AdMob', 'Material Design'],
    featureChips: ['Mini Games', 'Coins Reward', 'Leaderboard', 'AdMob Monetized'],
    challengesSolved: [
      'Architected a central game-loop manager in Flutter running at a consistent 60 FPS by minimizing widget rebuilds and using raw Canvas painting where appropriate.',
      'Protected game progress and coin balances against malicious file-editing by writing an AES-256 encrypted Hive storage engine.',
      'Integrated AdMob interstitial and rewarded video ads with intelligent pacing, boosting ad revenue by 35% without degrading the player experience.'
    ],
    playStoreUrl: 'https://play.google.com/store',
    githubUrl: 'https://github.com',
    accentColor: 'from-amber-500 to-orange-600',
    iconName: 'Gamepad2',
    images: {
      cover: './images/projects/miniplay-hub/cover.png',
      screens: [
        './images/projects/miniplay-hub/1.png',
        './images/projects/miniplay-hub/2.png',
        './images/projects/miniplay-hub/3.png',
        './images/projects/miniplay-hub/4.png',
        './images/projects/miniplay-hub/5.png'
      ]
    },
    mockupTheme: {
      bg: 'bg-zinc-950',
      accent: 'amber',
      type: 'arcade'
    }
  },
  {
    id: 'newsnest',
    name: 'NewsNest',
    category: 'Personalized News',
    tagline: 'Your Personalized News Haven',
    shortDescription: 'A gorgeous, smooth news aggregator designed with intuitive categorizations, dynamic bookmarks, and high-fidelity text-to-speech reading.',
    description: 'NewsNest curates worldwide coverage across tech, science, business, and entertainment. Providing an incredibly fluid reading interface inspired by modern news aggregators, users can custom-tailor their feeds, save key long-reads to read offline, and experience voice-guided reading.',
    features: [
      'Real-time Top Headlines API Integrations',
      'Dynamic Categories Selection & Sorting',
      'Robust Local Bookmarks for Offline Reading',
      'Smart Dark Mode & Font Customizations',
      'Clean Reader View stripped of Ads'
    ],
    techStack: ['Flutter', 'Dart', 'REST API', 'Hive', 'Material Design'],
    featureChips: ['Latest News', 'Dynamic Feed', 'Bookmarks', 'Offline Caching'],
    challengesSolved: [
      'Engineered a highly responsive custom HTTP client layer supporting auto-retries, connection timeouts, and smart JSON parsing schemas.',
      'Built a seamless offline cache sync utilizing Hive that saves full article metadata and compressed image blobs for network-independent access.',
      'Designed an incredibly smooth scroll interface incorporating custom staggered fade-in list loaders.'
    ],
    playStoreUrl: 'https://play.google.com/store',
    githubUrl: 'https://github.com',
    accentColor: 'from-blue-500 to-indigo-600',
    iconName: 'Newspaper',
    images: {
      cover: './images/projects/newsnest/cover.png',
      screens: [
        './images/projects/newsnest/1.png',
        './images/projects/newsnest/2.png',
        './images/projects/newsnest/3.png',
        './images/projects/newsnest/4.png',
        './images/projects/newsnest/5.png'
      ]
    },
    mockupTheme: {
      bg: 'bg-slate-900',
      accent: 'blue',
      type: 'news'
    }
  },
  {
    id: 'quies',
    name: 'Quies',
    category: 'Motivational Quotes',
    tagline: 'Daily Dose of Calmness and Motivation',
    shortDescription: 'A minimalist wellness quote application providing daily affirmations, aesthetic wallpapers, and customized motivational schedules.',
    description: 'Quies is designed to bring a sense of tranquility and purpose to daily life. It surfaces curated, high-quality quotes categorizing wisdom from history, philosophy, and modern thinkers. With gorgeous minimalist layouts, custom background patterns, and scheduled notifications, it serves as a silent guide to mindfulness.',
    features: [
      'Beautiful Handpicked Affirmations',
      'Elegant Ambient Wallpaper Presets',
      'Categorized Wisdom & Philosophy',
      'Instant Favorites Collections',
      'Scheduled Background Push Notifications'
    ],
    techStack: ['Flutter', 'Dart', 'SQLite', 'REST API', 'AdMob', 'Material Design'],
    featureChips: ['Daily Quotes', 'Categories', 'Favorites', 'Minimal Design'],
    challengesSolved: [
      'Designed an eye-pleasing UI using Material 3 dynamic color generation, which shifts core color gradients based on the selected wallpaper art.',
      'Integrated a native background worker to push a fresh motivational quote at precisely 8:00 AM every morning without using heavy background services.',
      'Implemented one-tap social sharing, converting the textual quote and background image into a beautifully formatted card image on-the-fly.'
    ],
    playStoreUrl: 'https://play.google.com/store',
    githubUrl: 'https://github.com',
    accentColor: 'from-rose-500 to-pink-600',
    iconName: 'Quote',
    images: {
      cover: './images/projects/quies/cover.png',
      screens: [
        './images/projects/quies/1.png',
        './images/projects/quies/2.png',
        './images/projects/quies/3.png',
        './images/projects/quies/4.png',
        './images/projects/quies/5.png'
      ]
    },
    mockupTheme: {
      bg: 'bg-stone-950',
      accent: 'rose',
      type: 'quote'
    }
  },
  {
    id: 'anime-wallpaper',
    name: 'Anime 4K Wallpaper',
    category: 'Wallpaper App',
    tagline: 'Stunning Ultra HD Wallpapers & Live Screens',
    shortDescription: 'A modern, high-performance wallpaper hub showcasing beautiful hand-picked Anime art in 4K resolution with double-cached lists.',
    description: 'Anime 4K Wallpaper is a specialized visual hub containing thousands of curated ultra-high-definition wallpapers. Built with speed and fluid experience in mind, users can effortlessly explore trending anime franchises, bookmark favorite arts, and crop and apply backgrounds instantly.',
    features: [
      'Immense Library of Hand-selected 4K Wallpapers',
      'Fluid Double-cached Image Loading Engine',
      'Franchise and Character-based Categorizations',
      'One-tap Home & Lock Screen Setters',
      'Highly Reactive Favorites Engine'
    ],
    techStack: ['Flutter', 'Dart', 'REST API', 'Hive', 'Material Design'],
    featureChips: ['HD Wallpapers', 'Favorites', 'Franchise Categories', 'Double Caching'],
    challengesSolved: [
      'Reduced memory footprint by 45% during high-resolution infinite scrolls by implementing a custom cached-network-image layer that automatically resizes images in memory based on render constraints.',
      'Bypassed Android platform wallpaper boundaries by coding direct native Android JNI wrapper integrations to correctly apply high-res live parallax wallpapers.',
      'Designed a sleek dark interface featuring glassmorphic overlay sheets for a truly premium aesthetic.'
    ],
    playStoreUrl: 'https://play.google.com/store',
    githubUrl: 'https://github.com',
    accentColor: 'from-violet-600 to-purple-600',
    iconName: 'Image',
    images: {
      cover: './images/projects/anime-wallpaper/cover.png',
      screens: [
        './images/projects/anime-wallpaper/1.png',
        './images/projects/anime-wallpaper/2.png',
        './images/projects/anime-wallpaper/3.png',
        './images/projects/anime-wallpaper/4.png',
        './images/projects/anime-wallpaper/5.png'
      ]
    },
    mockupTheme: {
      bg: 'bg-neutral-950',
      accent: 'violet',
      type: 'wallpaper'
    }
  },
  {
    id: 'arrow-puzzle',
    name: 'Arrow Puzzle',
    category: 'Puzzle Game',
    tagline: 'A Minimalist Pathfinding Logic Puzzle',
    shortDescription: 'A brain-teaser puzzle game focused on guiding arrows through increasingly challenging direction-shifting grids.',
    description: 'Arrow Puzzle is a highly addictive logic puzzle. Players are presented with grids of variable sizes containing moving arrows, blocks, and direction-shifting portals. The core objective is to route the path successfully, challenging spatial awareness and logical planning across multiple tiers of difficulty.',
    features: [
      'Clean and Minimalist Flat Grid Design',
      'Dozens of Hand-crafted Logic Puzzles',
      'Incremental Challenge Curve and Tutorials',
      'Instant Save and Restore State System',
      'Aesthetic Ambient Sound Effects'
    ],
    techStack: ['Flutter', 'Dart', 'Hive', 'Material Design'],
    featureChips: ['Logic Levels', 'State Saving', 'Progress Tracking', 'Minimal Design'],
    challengesSolved: [
      'Developed a highly modular matrix-based grid navigation solver in pure Dart to auto-generate and validate puzzle levels before compiling them.',
      'Utilized Hive key-value stores to instantly serialize and deserialize complex matrix states, ensuring users can resume their exact step if the app is closed.',
      'Maintained fluid 60fps animations for multiple overlapping sliding arrow assets using native Flutter animation controllers.'
    ],
    playStoreUrl: 'https://play.google.com/store',
    githubUrl: 'https://github.com',
    accentColor: 'from-cyan-500 to-blue-600',
    iconName: 'Compass',
    images: {
      cover: './images/projects/arrow-puzzle/cover.png',
      screens: [
        './images/projects/arrow-puzzle/1.png',
        './images/projects/arrow-puzzle/2.png',
        './images/projects/arrow-puzzle/3.png',
        './images/projects/arrow-puzzle/4.png',
        './images/projects/arrow-puzzle/5.png'
      ]
    },
    mockupTheme: {
      bg: 'bg-sky-950',
      accent: 'cyan',
      type: 'puzzle-arrow'
    }
  },
  {
    id: 'dot-connect',
    name: 'Dot Connect',
    category: 'Puzzle Game',
    tagline: 'Connect Dots, Solve Challenging Grids',
    shortDescription: 'A classic grid puzzle featuring 150 unique levels, hint mechanisms, coin economies, and rewarded ads.',
    description: 'Dot Connect is an engaging, vibrant line-drawing puzzle. Connect matching colored dots on a grid with a continuous line without intersecting other colors. With over 150 levels of various sizes, it exercises logic and planning with a reward-rich user progression system.',
    features: [
      '150 Carefully Validated Puzzle Levels',
      'Fluid Custom Multi-touch Line Drawing Interface',
      'Smart Hint Engine indicating ideal routes',
      'In-game Coin Economy and Achievement Badges',
      'AdMob Rewarded Ads integration for extra Hints'
    ],
    techStack: ['Flutter', 'Dart', 'Hive', 'AdMob', 'Material Design'],
    featureChips: ['150 Levels', 'Hint Engine', 'Coin System', 'Rewarded Ads'],
    challengesSolved: [
      'Created a fluid custom canvas-based line tracking system that detects finger drag movements, maps them instantly to the grid coordinates, and renders glowing path trails.',
      'Designed an A* pathfinding helper in Dart that analyzes the current grid and dynamically computes the shortest solving path to power the Hint Engine.',
      'Implemented secure backend validation for rewarded video ad completions to prevent cheating in the coin economy.'
    ],
    playStoreUrl: 'https://play.google.com/store',
    githubUrl: 'https://github.com',
    accentColor: 'from-teal-500 to-emerald-600',
    iconName: 'Shuffle',
    images: {
      cover: './images/projects/dot-connect/cover.png',
      screens: [
        './images/projects/dot-connect/1.png',
        './images/projects/dot-connect/2.png',
        './images/projects/dot-connect/3.png',
        './images/projects/dot-connect/4.png',
        './images/projects/dot-connect/5.png'
      ]
    },
    mockupTheme: {
      bg: 'bg-emerald-950',
      accent: 'teal',
      type: 'puzzle-dot'
    }
  },
  {
    id: 'shortcut-keys-hub',
    name: 'Shortcut Keys Hub',
    category: 'Productivity App',
    tagline: 'Thousands of Desktop Shortcuts at your Fingertips',
    shortDescription: 'A comprehensive productivity utility presenting hotkeys for major operating systems and top developmental/design software.',
    description: 'Shortcut Keys Hub is a powerful offline cheat-sheet designed to speed up workflows. It catalogues over 1,500 essential shortcut keys for popular tools like VS Code, MS Office, Adobe Photoshop, Blender, Windows, and macOS, sorted and searchable instantaneously.',
    features: [
      'Comprehensive Databases covering 20+ Software Apps',
      'Dual OS Toggle (Windows / macOS layouts)',
      'Ultra-fast Full-text Database Search',
      'Interactive Favorites to pin frequent hotkeys',
      'Beautiful Tablet and Split-screen Responsive UI'
    ],
    techStack: ['Flutter', 'Dart', 'SQLite', 'Material Design'],
    featureChips: ['Hotkey Catalog', 'Dual OS Layouts', 'Full-Text Search', 'Offline Access'],
    challengesSolved: [
      'Normalized a massive dataset of 1,500+ hotkey items into a clean relational SQLite database, writing optimized queries to deliver sub-5ms search completions.',
      'Designed a versatile dual-column layout utilizing Flutter’s MediaQuery, ensuring optimal legibility on compact phones as well as wider tablet displays.',
      'Coded a quick-share system enabling users to copy-paste or share hotkey cards with colleagues in single-tap.'
    ],
    playStoreUrl: 'https://play.google.com/store',
    githubUrl: 'https://github.com',
    accentColor: 'from-orange-500 to-amber-600',
    iconName: 'Keyboard',
    images: {
      cover: './images/projects/shortcut-keys-hub/cover.png',
      screens: [
        './images/projects/shortcut-keys-hub/1.png',
        './images/projects/shortcut-keys-hub/2.png',
        './images/projects/shortcut-keys-hub/3.png',
        './images/projects/shortcut-keys-hub/4.png',
        './images/projects/shortcut-keys-hub/5.png'
      ]
    },
    mockupTheme: {
      bg: 'bg-zinc-900',
      accent: 'orange',
      type: 'shortcut'
    }
  },
  {
    id: 'tasbih-qibla',
    name: 'Tasbih Counter & Qibla Finder',
    category: 'Islamic Utility',
    tagline: 'Clean Digital Tasbih and Accurate Qibla Compass',
    shortDescription: 'A beautifully-crafted Islamic tool combining a haptic digital counter with a high-accuracy, real-time compass finder.',
    description: 'This Islamic utility app marries tradition with modern minimalist design. Users can record and track their spiritual dhikr sessions with high-response haptic sound triggers and locate the exact geographical Qibla orientation offline, backed by advanced mathematical compass formulas.',
    features: [
      'Highly Responsive Digital Counter with Haptic Feedbacks',
      'Real-time Qibla Location using hardware compass',
      'Beautiful customized Dial Themes and Audio alerts',
      'Daily Dhikr statistics and Streak logger',
      'Completely Ad-free pristine User Experience'
    ],
    techStack: ['Flutter', 'Dart', 'SQLite', 'REST API', 'Material Design'],
    featureChips: ['Digital Tasbih', 'Qibla Compass', 'Haptic Engine', 'Offline Math'],
    challengesSolved: [
      'Interfaced with raw hardware compass and geomagnetic sensors, implementing an RxDart stream filter to smooth out high-frequency sensor noise.',
      'Designed a gorgeous circular gauge indicator and dial selector from scratch using custom animation curves.',
      'Constructed local database schemas to securely log historical daily tallies and calculate consistent streak multipliers.'
    ],
    playStoreUrl: 'https://play.google.com/store',
    githubUrl: 'https://github.com',
    accentColor: 'from-amber-600 to-yellow-600',
    iconName: 'Compass',
    images: {
      cover: './images/projects/tasbih-qibla/cover.png',
      screens: [
        './images/projects/tasbih-qibla/1.png',
        './images/projects/tasbih-qibla/2.png',
        './images/projects/tasbih-qibla/3.png',
        './images/projects/tasbih-qibla/4.png',
        './images/projects/tasbih-qibla/5.png'
      ]
    },
    mockupTheme: {
      bg: 'bg-stone-950',
      accent: 'amber',
      type: 'islamic'
    }
  },
  {
    id: 'game-redeem-code',
    name: 'Game Redeem Code',
    category: 'Gaming Utility',
    tagline: 'Instant Game Redeem Codes at Your Fingertips',
    shortDescription: 'A fast, beautifully designed app to discover, copy, and redeem game codes for top mobile and PC games instantly.',
    description: 'Game Redeem Code is your ultimate companion for finding and redeeming promo codes across top games. The app aggregates the latest codes in real-time, lets you copy them in a single tap, and provides step-by-step redemption guides so you never miss free rewards, skins, or in-game currency.',
    features: [
      'Real-time Code Aggregation for Popular Games',
      'One-tap Copy & Redeem Workflow',
      'Step-by-step In-game Redemption Guides',
      'Code Validity Status & Expiry Alerts',
      'Push Notifications for New Code Drops',
      'Published on Google Play Store'
    ],
    techStack: ['Flutter', 'Dart', 'REST API', 'Firebase', 'AdMob', 'Material Design'],
    featureChips: ['Redeem Codes', 'One-tap Copy', 'Push Alerts', 'AdMob Monetized'],
    challengesSolved: [
      'Built a robust code validation engine that checks live redemption status against game servers and marks expired codes automatically.',
      'Implemented Firebase Cloud Messaging to push instant notifications within seconds of new codes being published.',
      'Designed a slick copy-confirm micro-animation that gives users tactile feedback and reduces accidental redemption errors.'
    ],
    playStoreUrl: 'https://play.google.com/store',
    githubUrl: 'https://github.com',
    accentColor: 'from-cyan-500 to-indigo-500',
    iconName: 'Gift',
    images: {
      cover: './images/projects/game-redeem-code/cover.png',
      screens: [
        './images/projects/game-redeem-code/1.png',
        './images/projects/game-redeem-code/2.png',
        './images/projects/game-redeem-code/3.png',
        './images/projects/game-redeem-code/4.png',
        './images/projects/game-redeem-code/5.png'
      ]
    },
    mockupTheme: {
      bg: 'bg-slate-900',
      accent: 'cyan',
      type: 'notes'
    }
  }
];
