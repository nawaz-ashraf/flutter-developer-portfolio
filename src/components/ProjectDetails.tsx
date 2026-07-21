/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import * as Icons from 'lucide-react';
import { Project } from '../types';
import PhoneMockup from './PhoneMockup';

interface ProjectDetailsProps {
  project: Project;
  onBack: () => void;
}

export default function ProjectDetails({ project, onBack }: ProjectDetailsProps) {
  const [activeImageIdx, setActiveImageIdx] = useState<number>(0);
  const [imageError, setImageError] = useState<boolean>(false);

  useEffect(() => {
    setImageError(false);
  }, [activeImageIdx, project.id]);
  const ProjectIcon = Icons[project.iconName as keyof typeof Icons] as React.ComponentType<{ size?: number; className?: string }>;

  // Fallback visual themes in case standard png is transparent
  const getBannerGradient = () => {
    return `bg-gradient-to-r ${project.accentColor}`;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="min-h-screen bg-[#F8F7F4] text-[#1A1A1A] pt-32 pb-16 px-4 sm:px-6 lg:px-8"
      id="project-details-view"
    >
      <div className="max-w-6xl mx-auto">
        
        {/* Back Button */}
        <button
          onClick={onBack}
          className="group mb-8 inline-flex items-center gap-2 text-xs font-display font-bold uppercase tracking-wider text-[#1A1A1A]/70 hover:text-[#1A1A1A] transition-colors duration-200 cursor-pointer"
          id="btn-back-to-portfolio"
        >
          <Icons.ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform duration-200 text-[#E63946]" />
          Back to Showcase
        </button>

        {/* Project Header Banner Block */}
        <div className="relative rounded-lg overflow-hidden border border-[#1A1A1A]/10 bg-white shadow-sm mb-12">
          {/* Main Backdrop Gradient */}
          <div className={`h-48 sm:h-64 relative overflow-hidden flex items-end ${getBannerGradient()}`}>
            <div className="absolute inset-0 bg-slate-950/20 backdrop-blur-[1px]" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A]/40 to-transparent" />
            
            {/* Absolute floating decorations */}
            <div className="absolute top-6 right-8 opacity-10 text-white">
              {ProjectIcon && <ProjectIcon size={120} />}
            </div>
          </div>

          {/* Banner Meta Info overlay */}
          <div className="p-6 sm:p-8 relative z-10 -mt-16 sm:-mt-20">
            <div className="flex flex-col md:flex-row gap-6 md:items-end justify-between">
              
              <div className="flex items-start gap-4 sm:gap-6">
                <div className={`w-16 h-16 sm:w-24 sm:h-24 rounded-lg border border-white/20 flex items-center justify-center shadow-md shrink-0 text-white bg-gradient-to-tr ${project.accentColor}`}>
                  {ProjectIcon ? <ProjectIcon size={32} /> : <Icons.Smartphone size={32} />}
                </div>

                <div>
                  <span className="px-2.5 py-0.5 bg-[#E63946]/10 text-[#E63946] text-[10px] font-display font-bold uppercase tracking-widest rounded-[4px]">
                    {project.category}
                  </span>
                  <h1 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-[#1A1A1A] mt-1.5 sm:mt-2 uppercase">
                    {project.name}
                  </h1>
                  <p className="text-sm sm:text-base text-[#1A1A1A]/70 mt-1 font-sans">
                    {project.tagline}
                  </p>
                </div>
              </div>

              {/* Action Buttons inside Banner card */}
              <div className="flex flex-wrap gap-3">
                <a
                  href={project.playStoreUrl}
                  target="_blank"
                  referrerPolicy="no-referrer"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#E63946] hover:bg-[#E63946]/90 text-white text-xs font-display font-bold uppercase tracking-wider px-4.5 py-2.5 rounded-[4px] border border-transparent transition-all duration-200 shadow-sm cursor-pointer"
                  id={`playstore-banner-${project.id}`}
                >
                  <Icons.Play size={14} />
                  Play Store
                </a>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  referrerPolicy="no-referrer"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#1A1A1A] hover:bg-[#E63946] text-white text-xs font-display font-bold uppercase tracking-wider px-4.5 py-2.5 rounded-[4px] border border-transparent transition-all duration-200 shadow-sm cursor-pointer"
                  id={`github-banner-${project.id}`}
                >
                  <Icons.Github size={14} />
                  Source Code
                </a>
              </div>

            </div>
          </div>
        </div>

        {/* Content Layout Grid (Split screen on desktop) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Media Presentation and Simulator */}
          <div className="lg:col-span-5 space-y-8 flex flex-col items-center">
            
            <div className="text-center w-full">
              <h3 className="font-display text-base font-bold text-[#1A1A1A] mb-1.5 flex items-center justify-center gap-2 uppercase tracking-wide">
                <Icons.Smartphone size={16} className="text-[#E63946]" /> Interactive App Simulator
              </h3>
              <p className="text-xs text-[#1A1A1A]/70 max-w-sm mx-auto mb-6">
                Try out the live demonstration below. Click or tap components to see the Flutter app respond in real-time!
              </p>
              
              {/* Phone Mockup render */}
              <div className="scale-105 origin-top mb-4">
                <PhoneMockup project={project} />
              </div>
            </div>

            {/* Local Image Asset Warning Note for Developer Customization */}
            <div className="bg-white border border-[#1A1A1A]/10 rounded-lg p-4 text-xs text-[#1A1A1A]/70 w-full max-w-sm shadow-sm">
              <span className="font-display font-bold text-[#1A1A1A] block mb-1 flex items-center gap-1 uppercase tracking-wider">
                <Icons.Layers size={12} className="text-[#E63946]" /> Customization Note
              </span>
              Placeholder transparent assets generated in:
              <code className="block mt-1.5 font-mono text-[10px] bg-[#F8F7F4] border border-[#1A1A1A]/5 p-1 rounded text-[#E63946] whitespace-pre-wrap select-all">
                /public/images/projects/{project.id}/
              </code>
              Simply drop your actual Flutter screenshots in as <code className="text-[#1A1A1A]">cover.png</code> and <code className="text-[#1A1A1A]">1.png</code> to <code className="text-[#1A1A1A]">5.png</code> to replace this live simulator!
            </div>

          </div>

          {/* Right Column: Case study specs, Features, Tech details */}
          <div className="lg:col-span-7 space-y-10">
            
            {/* 1. App Description */}
            <section className="space-y-4">
              <h3 className="text-sm font-display font-bold text-[#1A1A1A] border-b-2 border-[#1A1A1A] pb-2 flex items-center gap-2 uppercase tracking-wider">
                <Icons.FileText size={18} className="text-[#E63946]" /> App Overview
              </h3>
              <p className="text-[#1A1A1A]/80 leading-relaxed text-sm sm:text-base font-sans">
                {project.description}
              </p>
            </section>

            {/* 2. Key Features list */}
            <section className="space-y-4">
              <h3 className="text-sm font-display font-bold text-[#1A1A1A] border-b-2 border-[#1A1A1A] pb-2 flex items-center gap-2 uppercase tracking-wider">
                <Icons.CheckCircle2 size={18} className="text-[#E63946]" /> Core Features
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {project.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-sm text-[#1A1A1A]/80 bg-white p-3 rounded-lg border border-[#1A1A1A]/10 shadow-sm">
                    <Icons.Check size={14} className="text-emerald-600 shrink-0 mt-0.5" />
                    <span className="font-sans font-medium">{feature}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* 3. Technologies Chips Grid */}
            <section className="space-y-4">
              <h3 className="text-sm font-display font-bold text-[#1A1A1A] border-b-2 border-[#1A1A1A] pb-2 flex items-center gap-2 uppercase tracking-wider">
                <Icons.Cpu size={18} className="text-[#E63946]" /> Technologies & Architecture
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[4px] bg-white border border-[#1A1A1A]/10 text-[#1A1A1A]/80 font-mono text-xs shadow-sm"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E63946]" />
                    {tech}
                  </span>
                ))}
              </div>
            </section>

            {/* 4. Challenges Solved Section */}
            <section className="space-y-4">
              <h3 className="text-sm font-display font-bold text-[#1A1A1A] border-b-2 border-[#1A1A1A] pb-2 flex items-center gap-2 uppercase tracking-wider">
                <Icons.Award size={18} className="text-[#E63946]" /> Challenges & Solutions
              </h3>
              <div className="space-y-4">
                {project.challengesSolved.map((challenge, idx) => (
                  <div key={idx} className="p-4 rounded-lg bg-white border border-[#1A1A1A]/10 space-y-2 shadow-sm">
                    <span className="text-[10px] font-bold text-[#E63946] font-mono flex items-center gap-1 uppercase tracking-wider">
                      <Icons.Clock size={12} /> Challenge #{idx + 1}
                    </span>
                    <p className="text-[#1A1A1A]/80 text-sm leading-relaxed font-sans">
                      {challenge}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* App Screenshots Mock Gallery - Interactive */}
            <section className="space-y-4">
              <h3 className="text-sm font-display font-bold text-[#1A1A1A] border-b-2 border-[#1A1A1A] pb-2 flex items-center gap-2 uppercase tracking-wider">
                {project.id === 'anime-wallpaper' ? (
                  <>
                    <Icons.Image size={18} className="text-[#E63946]" /> Screenshot Mock Gallery
                  </>
                ) : (
                  <>
                    <Icons.Cpu size={18} className="text-[#E63946]" /> Interactive Device Simulator
                  </>
                )}
              </h3>
              <p className="text-xs text-[#1A1A1A]/70 font-sans">
                {project.id === 'anime-wallpaper' ? (
                  "Below is the gallery of high-resolution screenshots for the Anime Wallpaper app. Use the interactive tabs below to cycle through the screens!"
                ) : (
                  "This project uses a fully functional Interactive Simulator. Click or tap directly inside the simulated smartphone screen below to try out its features live!"
                )}
              </p>
              
              {project.id === 'anime-wallpaper' && (
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                  {[
                    { lbl: 'Home Screen', idx: 0 },
                    { lbl: 'Naruto Category', idx: 1 },
                    { lbl: 'All Categories', idx: 2 },
                    { lbl: 'Demon Slayer', idx: 3 },
                    { lbl: 'Search Naruto', idx: 4 }
                  ].map((tab) => (
                    <button
                      key={tab.idx}
                      onClick={() => setActiveImageIdx(tab.idx)}
                      className={`relative p-2.5 rounded-[4px] border text-center transition-all duration-200 cursor-pointer ${
                        activeImageIdx === tab.idx 
                          ? 'bg-[#1A1A1A] border-[#1A1A1A] text-white shadow-sm' 
                          : 'bg-white border-[#1A1A1A]/10 text-[#1A1A1A]/50 hover:text-[#1A1A1A] hover:bg-[#F8F7F4]'
                      }`}
                    >
                      <span className="font-semibold block text-[10px] uppercase font-mono tracking-wider">Screen #{tab.idx + 1}</span>
                      <span className="text-[9px] block mt-0.5 opacity-80">{tab.lbl}</span>
                    </button>
                  ))}
                </div>
              )}

              {/* Expanded active screen visual panel */}
              <div className="rounded-lg bg-white border border-[#1A1A1A]/10 flex flex-col items-center justify-center p-6 text-center relative overflow-hidden shadow-sm min-h-[360px] md:min-h-[580px]">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-[#E63946]/5 rounded-full filter blur-3xl pointer-events-none" />
                
                {project.id === 'anime-wallpaper' && !imageError ? (
                  <div className="relative z-10 w-full flex flex-col items-center justify-center">
                    <img 
                      src={activeImageIdx === 0 ? project.images.cover : project.images.screens[activeImageIdx - 1]} 
                      alt={`${project.name} Screen #${activeImageIdx}`} 
                      className="max-h-[500px] w-auto object-contain rounded border border-[#1A1A1A]/10 shadow-md bg-[#0F111A] transition-all duration-300 hover:scale-[1.02]"
                      referrerPolicy="no-referrer"
                      onError={() => setImageError(true)}
                    />
                  </div>
                ) : (
                  <div className="relative z-10 w-full max-w-[280px] h-[520px] rounded-2xl bg-slate-950 border-[6px] border-slate-900 shadow-xl p-3 flex flex-col overflow-hidden relative">
                    {/* Speaker, camera notch */}
                    <div className="absolute top-1 left-1/2 -translate-x-1/2 w-20 h-4 rounded-full bg-slate-900 z-50 flex items-center justify-center gap-1">
                      <div className="w-1.5 h-1.5 rounded-full bg-slate-800" />
                      <div className="w-10 h-1 rounded-full bg-slate-800" />
                    </div>
                    {/* Real phone mockup */}
                    <div className="flex-1 rounded-lg overflow-hidden relative border border-slate-800 bg-slate-900 flex flex-col">
                      <PhoneMockup project={project} />
                    </div>
                  </div>
                )}

                <div className="mt-4 relative z-10 text-[10px] text-[#1A1A1A]/50 font-mono uppercase tracking-wider">
                  {project.id === 'anime-wallpaper' ? `PATH: ${activeImageIdx === 0 ? project.images.cover : project.images.screens[activeImageIdx - 1]}` : 'LIVE INTERACTIVE SIMULATOR ACTIVE'}
                </div>
              </div>
            </section>

            {/* Back Button bottom */}
            <div className="border-t border-[#1A1A1A]/10 pt-6 flex justify-between items-center">
              <button
                onClick={onBack}
                className="inline-flex items-center gap-2 text-xs font-display font-bold uppercase tracking-wider text-[#1A1A1A]/70 hover:text-[#1A1A1A] transition-all duration-200 cursor-pointer"
                id="btn-back-bottom"
              >
                <Icons.ArrowLeft size={14} className="text-[#E63946]" />
                Back to Showcase
              </button>
              
              <span className="text-[10px] font-mono text-[#1A1A1A]/50 uppercase">
                ID: {project.id} • Built with Flutter
              </span>
            </div>

          </div>

        </div>

      </div>
    </motion.div>
  );
}
