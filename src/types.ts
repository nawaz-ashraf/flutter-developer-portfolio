/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Project {
  id: string;
  name: string;
  category: string;
  tagline: string;
  shortDescription: string;
  description: string;
  features: string[];
  techStack: string[];
  featureChips: string[];
  challengesSolved: string[];
  playStoreUrl: string;
  githubUrl: string;
  accentColor: string; // Tailwind gradient classes
  iconName: string; // Lucide icon identifier
  images: {
    cover: string;
    screens: string[];
  };
  mockupTheme: {
    bg: string;
    accent: string;
    type: 'trading' | 'arcade' | 'news' | 'quote' | 'wallpaper' | 'puzzle-arrow' | 'puzzle-dot' | 'shortcut' | 'islamic' | 'notes';
  };
}

export interface TechItem {
  name: string;
  category: 'core' | 'database' | 'services' | 'tools';
  icon: string; // Lucide icon or text representation
  description: string;
}
