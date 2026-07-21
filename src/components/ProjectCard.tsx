import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import * as Icons from 'lucide-react';
import { Project } from '../types';

interface ProjectCardProps {
  key?: string | React.Key;
  project: Project;
  onViewDetails: (id: string) => void;
}

export default function ProjectCard({ project, onViewDetails }: ProjectCardProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  // Combine cover and screenshots for the slideshow
  const slides = [project.images.cover, ...project.images.screens].filter(Boolean);

  // Get Lucide icon dynamically
  const getIcon = (name: string, size = 18, className = "text-white") => {
    const IconComp = Icons[name as keyof typeof Icons] as React.ComponentType<{ size?: number; className?: string }>;
    if (IconComp) return <IconComp size={size} className={className} />;
    return <Icons.Smartphone size={size} className={className} />;
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group bg-white rounded-2xl border border-[#1A1A1A]/10 overflow-hidden flex flex-col hover:border-[#E63946] hover:shadow-xl transition-all duration-300 h-full relative"
      id={`project-card-${project.id}`}
    >
      {/* 1. Screenshot Slideshow Area */}
      <div className="relative h-64 sm:h-72 w-full bg-slate-950 overflow-hidden flex items-center justify-center">
        {/* Slide Image */}
        <AnimatePresence mode="wait">
          <motion.img
            key={currentSlide}
            src={slides[currentSlide]}
            alt={`${project.name} slide ${currentSlide + 1}`}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.02 }}
            transition={{ duration: 0.25 }}
            className="h-full w-full object-cover opacity-85 select-none pointer-events-none"
            referrerPolicy="no-referrer"
          />
        </AnimatePresence>

        {/* Ambient Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-slate-950/25 pointer-events-none" />

        {/* Floating Category Tag */}
        <span className="absolute top-4 right-4 text-[9px] font-extrabold font-mono uppercase bg-white/95 backdrop-blur-sm text-[#E63946] px-2.5 py-1 rounded-[6px] shadow-sm z-10 border border-[#1A1A1A]/5">
          {project.category}
        </span>

        {/* Slideshow Arrow Controls (Visible on hover on desktop, always visible on mobile) */}
        <div className={`absolute inset-x-3 top-1/2 -translate-y-1/2 flex justify-between items-center z-20 transition-opacity duration-200 ${isHovered ? 'opacity-100' : 'opacity-0 sm:opacity-0'}`}>
          <button
            onClick={handlePrev}
            className="w-8 h-8 rounded-full bg-white/90 hover:bg-[#E63946] text-[#1A1A1A] hover:text-white flex items-center justify-center shadow-lg hover:scale-105 active:scale-95 transition-all duration-150 cursor-pointer"
            aria-label="Previous screenshot"
          >
            <Icons.ChevronLeft size={16} />
          </button>
          <button
            onClick={handleNext}
            className="w-8 h-8 rounded-full bg-white/90 hover:bg-[#E63946] text-[#1A1A1A] hover:text-white flex items-center justify-center shadow-lg hover:scale-105 active:scale-95 transition-all duration-150 cursor-pointer"
            aria-label="Next screenshot"
          >
            <Icons.ChevronRight size={16} />
          </button>
        </div>

        {/* Slide Counter Indicator */}
        <div className="absolute bottom-4 right-4 bg-slate-900/80 backdrop-blur-md px-2 py-0.5 rounded-[4px] border border-white/10 text-[9px] font-mono text-white/90 z-10 select-none">
          {currentSlide + 1} / {slides.length}
        </div>

        {/* Dot Indicators */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={(e) => {
                e.stopPropagation();
                setCurrentSlide(idx);
              }}
              className={`w-1.5 h-1.5 rounded-full transition-all duration-200 cursor-pointer ${
                currentSlide === idx 
                  ? 'bg-[#E63946] w-3.5' 
                  : 'bg-white/50 hover:bg-white'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>

      {/* 2. Floating App Logo overlapping the image */}
      <div className="absolute top-[236px] left-5 z-20">
        <div className={`w-14 h-14 rounded-2xl bg-gradient-to-tr ${project.accentColor} p-0.5 shadow-xl flex items-center justify-center border-2 border-white transform transition-transform duration-300 group-hover:scale-105`}>
          <div className="w-full h-full rounded-[12px] bg-slate-950/15 flex items-center justify-center">
            {getIcon(project.iconName, 26)}
          </div>
        </div>
      </div>

      {/* 3. Project Body Content */}
      <div className="px-5 pb-5 pt-8 flex-1 flex flex-col justify-between">
        <div className="space-y-4">
          {/* Title & Tagline */}
          <div className="space-y-1">
            <h3 className="font-display font-extrabold text-base text-[#1A1A1A] tracking-tight group-hover:text-[#E63946] transition-colors duration-200 uppercase">
              {project.name}
            </h3>
            <p className="text-[10px] font-display font-semibold text-[#E63946] tracking-wider uppercase">
              {project.tagline}
            </p>
          </div>

          {/* Description */}
          <p className="text-[11px] text-[#1A1A1A]/70 leading-relaxed">
            {project.shortDescription}
          </p>

          {/* Keypoints (Exactly 2-3 High-Impact Points as requested) */}
          <div className="space-y-2 pt-2 border-t border-[#1A1A1A]/5">
            <span className="text-[9px] font-mono font-bold uppercase tracking-wider text-[#1A1A1A]/40 block">Key Highlights:</span>
            <ul className="space-y-1.5">
              {project.features.slice(0, 3).map((feat, i) => (
                <li key={i} className="flex items-start gap-2 text-[11px] text-[#1A1A1A]/85 leading-tight">
                  <Icons.CheckCircle2 size={12} className="text-[#E63946] shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Tech stack badges */}
          <div className="flex flex-wrap gap-1 pt-1">
            {project.techStack.map((tech, i) => (
              <span key={i} className="text-[9px] font-mono bg-[#F8F7F4] text-[#1A1A1A]/80 border border-[#1A1A1A]/10 px-2 py-0.5 rounded-[4px] font-medium">
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* 4. Action Buttons Footer */}
        <div className="pt-4 border-t border-[#1A1A1A]/10 mt-5 flex items-center justify-between">
          <button
            onClick={() => onViewDetails(project.id)}
            className="text-xs font-display font-bold text-[#E63946] hover:text-[#E63946]/80 flex items-center gap-1.5 group/btn cursor-pointer uppercase tracking-wider"
            id={`btn-details-${project.id}`}
          >
            Try Interactive Simulator 
            <Icons.ArrowRight size={13} className="group-hover/btn:translate-x-0.5 transition-transform duration-150" />
          </button>

          <div className="flex gap-1.5">
            <a 
              href={project.playStoreUrl} 
              target="_blank" 
              referrerPolicy="no-referrer"
              rel="noopener noreferrer" 
              className="p-2 rounded-[6px] bg-[#F8F7F4] hover:bg-[#E63946] border border-[#1A1A1A]/10 text-[#1A1A1A]/70 hover:text-white hover:border-[#E63946] transition-all duration-200 flex items-center justify-center"
              title="Google Play Store"
            >
              <Icons.Play size={12} />
            </a>
            <a 
              href={project.githubUrl} 
              target="_blank" 
              referrerPolicy="no-referrer"
              rel="noopener noreferrer" 
              className="p-2 rounded-[6px] bg-[#F8F7F4] hover:bg-[#E63946] border border-[#1A1A1A]/10 text-[#1A1A1A]/70 hover:text-white hover:border-[#E63946] transition-all duration-200 flex items-center justify-center"
              title="GitHub Repository"
            >
              <Icons.Github size={12} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
