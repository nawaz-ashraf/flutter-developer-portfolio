import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import * as Icons from 'lucide-react';
import { projectsData, techStackData } from './data/projects';
import ProjectCard from './components/ProjectCard';
import ProjectDetails from './components/ProjectDetails';

export default function App() {
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<string>('All');
  const [emailCopied, setEmailCopied] = useState<boolean>(false);
  const [scrolled, setScrolled] = useState<boolean>(false);

  // Form State
  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formSubject, setFormSubject] = useState('');
  const [formMessage, setFormMessage] = useState('');
  const [isFormSubmitting, setIsFormSubmitting] = useState(false);
  const [isFormSubmitted, setIsFormSubmitted] = useState(false);

  // References for smooth scrolling
  const heroRef = useRef<HTMLDivElement>(null);
  const skillsRef = useRef<HTMLDivElement>(null);
  const projectsRef = useRef<HTMLDivElement>(null);
  const contactRef = useRef<HTMLDivElement>(null);

  // Email for copying
  const contactEmail = 'sr.nawaz446@gmail.com';

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (elementRef: React.RefObject<HTMLDivElement | null>) => {
    elementRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(contactEmail);
    setEmailCopied(true);
    setTimeout(() => setEmailCopied(false), 2000);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName || !formEmail || !formMessage) return;

    setIsFormSubmitting(true);
    // Simulate real database or api call
    setTimeout(() => {
      setIsFormSubmitting(false);
      setIsFormSubmitted(true);
      setFormName('');
      setFormEmail('');
      setFormSubject('');
      setFormMessage('');
      // Reset success banner after 5 seconds
      setTimeout(() => setIsFormSubmitted(false), 5000);
    }, 1200);
  };

  // Get selected project details
  const selectedProject = projectsData.find(p => p.id === selectedProjectId);

  // Filter projects by category
  const categories = [
    'All', 
    'Trading Education', 
    'Arcade Games', 
    'Personalized News', 
    'Motivational Quotes', 
    'Wallpaper App', 
    'Puzzle Game', 
    'Productivity App', 
    'Islamic Utility'
  ];
  
  const filteredProjects = activeCategoryFilter === 'All'
    ? projectsData
    : projectsData.filter(p => p.category === activeCategoryFilter);

  // Get category specific icon
  const getIcon = (name: string, size = 18, className = "text-[#E63946]") => {
    const IconComp = Icons[name as keyof typeof Icons] as React.ComponentType<{ size?: number; className?: string }>;
    if (IconComp) return <IconComp size={size} className={className} />;
    return <Icons.Smartphone size={size} className={className} />;
  };

  return (
    <div className="min-h-screen bg-[#F8F7F4] text-[#1A1A1A] font-sans antialiased selection:bg-[#E63946] selection:text-white">
      
      {/* 1. Header & Navigation */}
      <nav className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled 
          ? 'bg-[#F8F7F4]/95 backdrop-blur-md border-b-2 border-[#1A1A1A] py-4 shadow-sm' 
          : 'bg-transparent py-6 border-b border-[#1A1A1A]/10'
      }`}>
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 flex justify-between items-center">
          
          {/* Logo Brand */}
          <button 
            onClick={() => scrollToSection(heroRef)}
            className="flex items-center gap-2 text-left focus:outline-none group"
            id="brand-logo"
          >
            <span className="text-xl font-display font-extrabold tracking-tight text-[#1A1A1A] uppercase">
              Nawaz<span className="text-[#E63946]">.</span>
            </span>
          </button>

          {/* Nav Links */}
          <div className="hidden md:flex items-center gap-8 text-xs font-display font-bold uppercase tracking-wider text-[#1A1A1A]/70">
            <button onClick={() => scrollToSection(heroRef)} className="hover:text-[#1A1A1A] transition-colors duration-150 pb-1 hover:border-b-2 hover:border-[#E63946]">Home</button>
            <button onClick={() => scrollToSection(skillsRef)} className="hover:text-[#1A1A1A] transition-colors duration-150 pb-1 hover:border-b-2 hover:border-[#E63946]">Skills</button>
            <button onClick={() => scrollToSection(projectsRef)} className="hover:text-[#1A1A1A] transition-colors duration-150 pb-1 hover:border-b-2 hover:border-[#E63946]">Projects</button>
            <button onClick={() => scrollToSection(contactRef)} className="hover:text-[#E63946] transition-colors duration-150 pb-1 hover:border-b-2 hover:border-[#E63946]">Contact</button>
          </div>

          {/* Header CTA Button */}
          <div>
            <button 
              onClick={() => scrollToSection(contactRef)}
              className="bg-[#1A1A1A] text-white px-5 py-2.5 rounded-[6px] text-xs font-display font-bold uppercase tracking-wider hover:bg-[#E63946] transition-all duration-150 cursor-pointer border border-transparent hover:border-[#1A1A1A]/10"
              id="nav-cta-contact"
            >
              Get In Touch
            </button>
          </div>

        </div>
      </nav>

      {/* 2. Hero Section */}
      <section 
        ref={heroRef}
        className="relative min-h-screen pt-36 pb-20 px-6 sm:px-8 lg:px-12 flex items-center overflow-hidden bg-[#F8F7F4]"
        id="hero-section"
      >
        {/* Aesthetic Minimal Grid Background */}
        <div className="absolute inset-0 bg-[radial-gradient(rgba(0,0,0,0.04)_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />
        
        {/* Ambient Subtle Glow */}
        <div className="absolute top-1/4 right-1/4 w-[32rem] h-[32rem] bg-[#E63946]/5 rounded-full filter blur-[100px] pointer-events-none" />

        <div className="max-w-4xl mx-auto w-full text-center flex flex-col items-center space-y-10 relative z-10">
          
          <div className="space-y-4 flex flex-col items-center">
            {/* Status Pill */}
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1 bg-white border border-[#1A1A1A]/10 rounded-full text-[10px] font-display font-bold uppercase tracking-[0.12em] text-[#E63946] shadow-2xs"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Available for New Projects
            </motion.div>

            {/* Display Headings */}
            <motion.h1 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display text-5xl sm:text-7xl lg:text-8xl font-extrabold tracking-tight text-[#1A1A1A] leading-[1.0] uppercase"
            >
              Flutter & Mobile<br/><span className="text-[#E63946]">Architect</span>
            </motion.h1>

            {/* Sub-text description */}
            <motion.p 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-[#1A1A1A]/80 text-sm sm:text-base leading-relaxed max-w-xl font-sans pt-2"
            >
              Engineering exceptionally beautiful, secure, and fast multi-platform mobile apps. Specialize in custom graphics rendering, offline databases, and seamless animations.
            </motion.p>
          </div>

          {/* Action Call-to-actions */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap justify-center gap-4"
          >
            <button 
              onClick={() => scrollToSection(projectsRef)}
              className="bg-[#1A1A1A] text-white hover:bg-[#E63946] px-7 py-3.5 rounded-[6px] text-xs font-display font-bold uppercase tracking-wider transition-all duration-150 cursor-pointer shadow-sm"
              id="hero-btn-view-projects"
            >
              Explore Projects
            </button>
            <button 
              onClick={() => scrollToSection(contactRef)}
              className="border-2 border-[#1A1A1A] text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-[#F8F7F4] px-7 py-3.5 rounded-[6px] text-xs font-display font-bold uppercase tracking-wider transition-all duration-150 cursor-pointer"
              id="hero-btn-contact-me"
            >
              Get In Touch
            </button>
          </motion.div>

          {/* Mini Highlight Stats */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="pt-12 border-t border-[#1A1A1A]/10 w-full grid grid-cols-2 md:grid-cols-4 gap-4 text-left max-w-3xl"
          >
            <div>
              <span className="block font-display text-2xl sm:text-3xl font-extrabold text-[#E63946]">12+</span>
              <span className="block text-[10px] font-mono uppercase tracking-wider text-[#1A1A1A]/50 mt-1">Apps Published</span>
            </div>
            <div>
              <span className="block font-display text-2xl sm:text-3xl font-extrabold text-[#1A1A1A]">60 FPS</span>
              <span className="block text-[10px] font-mono uppercase tracking-wider text-[#1A1A1A]/50 mt-1">Guaranteed Performance</span>
            </div>
            <div>
              <span className="block font-display text-2xl sm:text-3xl font-extrabold text-[#1A1A1A]">100%</span>
              <span className="block text-[10px] font-mono uppercase tracking-wider text-[#1A1A1A]/50 mt-1">Offline-First Capable</span>
            </div>
            <div>
              <span className="block font-display text-2xl sm:text-3xl font-extrabold text-[#E63946]">4.8 ★</span>
              <span className="block text-[10px] font-mono uppercase tracking-wider text-[#1A1A1A]/50 mt-1">Average Store Rating</span>
            </div>
          </motion.div>

        </div>
      </section>

      {/* 3. Skills Section */}
      <section 
        ref={skillsRef}
        className="py-24 px-6 sm:px-8 lg:px-12 bg-white border-t-2 border-b-2 border-[#1A1A1A]"
        id="skills-section"
      >
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="font-display text-[10px] font-bold uppercase tracking-[0.18em] text-[#E63946]">
              Core Competencies
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#1A1A1A] mt-3 uppercase">
              Core Technical <span className="text-[#E63946]">Capabilities</span>
            </h2>
            <p className="text-[#1A1A1A]/70 text-sm mt-3 font-sans">
              Hand-picked, production-proven tools and architectural practices optimized for building fluid, secure, and responsive native products.
            </p>
          </div>

          {/* Organized Bento-grid Skills Category */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            
            {/* Core Development Card */}
            <div className="p-6 rounded-2xl bg-[#F8F7F4] border border-[#1A1A1A]/10 hover:border-[#E63946] transition-all duration-300 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-xl bg-[#E63946]/10 flex items-center justify-center">
                  <Icons.Smartphone className="text-[#E63946]" size={20} />
                </div>
                <div>
                  <h3 className="font-display font-extrabold text-sm text-[#1A1A1A] uppercase tracking-wider">Mobile Frameworks</h3>
                  <p className="text-xs text-[#1A1A1A]/70 mt-1">Structuring robust, high-performance engines on Flutter & Android SDKs.</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-1.5 pt-6 mt-6 border-t border-[#1A1A1A]/5">
                <span className="px-2.5 py-1 bg-white border border-[#1A1A1A]/10 rounded-[6px] text-[10px] font-mono text-[#E63946] font-bold">Flutter</span>
                <span className="px-2.5 py-1 bg-white border border-[#1A1A1A]/10 rounded-[6px] text-[10px] font-mono text-[#1A1A1A]/80">Dart</span>
                <span className="px-2.5 py-1 bg-white border border-[#1A1A1A]/10 rounded-[6px] text-[10px] font-mono text-[#1A1A1A]/80">Android JNI</span>
              </div>
            </div>

            {/* Offline Storage & DB */}
            <div className="p-6 rounded-2xl bg-[#F8F7F4] border border-[#1A1A1A]/10 hover:border-[#E63946] transition-all duration-300 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-xl bg-[#E63946]/10 flex items-center justify-center">
                  <Icons.Database className="text-[#E63946]" size={20} />
                </div>
                <div>
                  <h3 className="font-display font-extrabold text-sm text-[#1A1A1A] uppercase tracking-wider">Local Persistence</h3>
                  <p className="text-xs text-[#1A1A1A]/70 mt-1">Securing user records and cache matrices through encrypted local repositories.</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-1.5 pt-6 mt-6 border-t border-[#1A1A1A]/5">
                <span className="px-2.5 py-1 bg-white border border-[#1A1A1A]/10 rounded-[6px] text-[10px] font-mono text-[#1A1A1A]/80">SQLite</span>
                <span className="px-2.5 py-1 bg-white border border-[#1A1A1A]/10 rounded-[6px] text-[10px] font-mono text-[#E63946] font-bold">Hive Store</span>
                <span className="px-2.5 py-1 bg-white border border-[#1A1A1A]/10 rounded-[6px] text-[10px] font-mono text-[#1A1A1A]/80">AES Security</span>
              </div>
            </div>

            {/* Services & Integrations */}
            <div className="p-6 rounded-2xl bg-[#F8F7F4] border border-[#1A1A1A]/10 hover:border-[#E63946] transition-all duration-300 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-xl bg-[#E63946]/10 flex items-center justify-center">
                  <Icons.Globe className="text-[#E63946]" size={20} />
                </div>
                <div>
                  <h3 className="font-display font-extrabold text-sm text-[#1A1A1A] uppercase tracking-wider">Cloud Integrations</h3>
                  <p className="text-xs text-[#1A1A1A]/70 mt-1">Configuring secure API requests, analytics triggers, and push reminders.</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-1.5 pt-6 mt-6 border-t border-[#1A1A1A]/5">
                <span className="px-2.5 py-1 bg-white border border-[#1A1A1A]/10 rounded-[6px] text-[10px] font-mono text-[#E63946] font-bold">REST APIs</span>
                <span className="px-2.5 py-1 bg-white border border-[#1A1A1A]/10 rounded-[6px] text-[10px] font-mono text-[#1A1A1A]/80">Firebase</span>
                <span className="px-2.5 py-1 bg-white border border-[#1A1A1A]/10 rounded-[6px] text-[10px] font-mono text-[#1A1A1A]/80">AdMob Ads</span>
              </div>
            </div>

          </div>

          {/* Quick interactive tags for developer tools */}
          <div className="mt-12 p-5 rounded-2xl bg-[#F8F7F4] border border-[#1A1A1A]/10 text-center">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#1A1A1A]/50 block mb-4">Complete Technology Set:</span>
            <div className="flex flex-wrap justify-center gap-2">
              {techStackData.map((tech, idx) => (
                <div 
                  key={idx} 
                  className="px-3 py-1.5 bg-white border border-[#1A1A1A]/10 rounded-[8px] flex items-center gap-2 text-xs font-medium text-[#1A1A1A]/80 hover:border-[#E63946] transition-colors duration-150 cursor-default"
                >
                  {getIcon(tech.icon, 13, "text-[#E63946]")}
                  <span>{tech.name}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* 4. Projects Section */}
      <section 
        ref={projectsRef}
        className="py-24 px-6 sm:px-8 lg:px-12 bg-[#F8F7F4]"
        id="projects-section"
      >
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="font-display text-[10px] font-bold uppercase tracking-[0.18em] text-[#E63946]">
              Showcase Portfolio
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#1A1A1A] mt-3 uppercase">
              Featured <span className="text-[#E63946]">Applications</span>
            </h2>
            <p className="text-[#1A1A1A]/70 text-sm mt-3 font-sans">
              Interact directly with the slideshows below. Click **"Try Interactive Simulator"** on any project to try its live, fully-functional mobile simulation mockup!
            </p>
          </div>

          {/* Dynamic Category Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-1.5 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategoryFilter(cat)}
                className={`px-4 py-2 rounded-[6px] text-xs font-display font-bold uppercase tracking-wider border transition-all duration-150 cursor-pointer ${
                  activeCategoryFilter === cat
                    ? 'bg-[#E63946] text-white border-[#E63946] shadow-md scale-[1.02]'
                    : 'bg-white text-[#1A1A1A]/70 border-[#1A1A1A]/10 hover:text-[#1A1A1A] hover:bg-white/90'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Custom Project Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <ProjectCard 
                key={project.id} 
                project={project} 
                onViewDetails={(id) => setSelectedProjectId(id)} 
              />
            ))}
          </div>

        </div>
      </section>

      {/* 5. Live Simulator Overlay Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
            onClick={() => setSelectedProjectId(null)}
          >
            {/* Modal Box */}
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="bg-[#F8F7F4] rounded-2xl border-2 border-[#1A1A1A] w-full max-w-6xl max-h-[90vh] overflow-y-auto relative p-6 md:p-10 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Floating Close Button */}
              <button
                onClick={() => setSelectedProjectId(null)}
                className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white border border-[#1A1A1A]/10 text-[#1A1A1A] hover:text-white hover:bg-[#E63946] hover:border-[#E63946] flex items-center justify-center transition-all duration-150 shadow-md cursor-pointer z-50"
                aria-label="Close Simulator"
              >
                <Icons.X size={18} />
              </button>

              {/* Embed ProjectDetails Directly in Modal context */}
              <ProjectDetails 
                project={selectedProject} 
                onBack={() => setSelectedProjectId(null)} 
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 6. Get in Touch Section */}
      <section 
        ref={contactRef}
        className="py-24 px-6 sm:px-8 lg:px-12 bg-white border-t-2 border-[#1A1A1A]"
        id="contact-section"
      >
        <div className="max-w-7xl mx-auto">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Left Info Column */}
            <div className="lg:col-span-5 space-y-6">
              <span className="font-display text-[10px] font-bold uppercase tracking-[0.18em] text-[#E63946]">
                Get in touch
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#1A1A1A] uppercase font-display leading-[1.05]">
                Let's Build Something <span className="text-[#E63946]">Exceptional</span> Together
              </h2>
              <p className="text-[#1A1A1A]/70 text-sm leading-relaxed font-sans">
                Have an exciting app concept, feature enhancement, or native SDK issue? Write me a line directly through the form, or reach out instantly via email or social platforms.
              </p>

              {/* Interactive Quick Copy Contact Box */}
              <div className="p-5 rounded-xl bg-[#F8F7F4] border border-[#1A1A1A]/10 space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#E63946]/10 flex items-center justify-center shrink-0">
                    <Icons.Mail size={16} className="text-[#E63946]" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[9px] font-mono uppercase tracking-wider text-[#1A1A1A]/40 block">Direct Email</span>
                    <a href={`mailto:${contactEmail}`} className="text-xs sm:text-sm font-bold text-[#1A1A1A] hover:text-[#E63946] transition-colors duration-150 block truncate">
                      {contactEmail}
                    </a>
                  </div>
                </div>
                
                <button 
                  onClick={handleCopyEmail}
                  className="w-full inline-flex items-center justify-center gap-2 text-[10px] font-display font-bold uppercase tracking-wider bg-white hover:bg-[#1A1A1A] text-[#1A1A1A] hover:text-white py-2 rounded-[6px] border border-[#1A1A1A]/10 cursor-pointer transition-all duration-150"
                  id="btn-copy-email"
                >
                  {emailCopied ? (
                    <>
                      <Icons.Check size={12} className="text-emerald-600" />
                      Email Copied!
                    </>
                  ) : (
                    <>
                      <Icons.Copy size={12} />
                      Copy Email Address
                    </>
                  )}
                </button>
              </div>

              {/* Social Channels List */}
              <div className="space-y-2">
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#1A1A1A]/40 block">Connect via Networks:</span>
                <div className="grid grid-cols-3 gap-2">
                  <a 
                    href="https://linkedin.com" 
                    target="_blank" 
                    referrerPolicy="no-referrer"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center justify-center p-3 bg-[#F8F7F4] hover:bg-[#1A1A1A] border border-[#1A1A1A]/10 rounded-[6px] text-[#1A1A1A]/70 hover:text-white transition-all duration-200"
                  >
                    <Icons.Linkedin size={18} className="text-blue-600 mb-1" />
                    <span className="text-[9px] font-display font-bold uppercase tracking-wider block">LinkedIn</span>
                  </a>

                  <a 
                    href="https://github.com" 
                    target="_blank" 
                    referrerPolicy="no-referrer"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center justify-center p-3 bg-[#F8F7F4] hover:bg-[#1A1A1A] border border-[#1A1A1A]/10 rounded-[6px] text-[#1A1A1A]/70 hover:text-white transition-all duration-200"
                  >
                    <Icons.Github size={18} className="text-[#1A1A1A] group-hover:text-white mb-1" />
                    <span className="text-[9px] font-display font-bold uppercase tracking-wider block">GitHub</span>
                  </a>

                  <a 
                    href="https://whatsapp.com" 
                    target="_blank" 
                    referrerPolicy="no-referrer"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center justify-center p-3 bg-[#F8F7F4] hover:bg-[#1A1A1A] border border-[#1A1A1A]/10 rounded-[6px] text-[#1A1A1A]/70 hover:text-white transition-all duration-200"
                  >
                    <Icons.Phone size={18} className="text-emerald-600 mb-1" />
                    <span className="text-[9px] font-display font-bold uppercase tracking-wider block">WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Right Interactive Contact Form */}
            <div className="lg:col-span-7 bg-[#F8F7F4] p-6 sm:p-8 rounded-2xl border border-[#1A1A1A]/10 shadow-sm relative">
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#1A1A1A]/40 block mb-4">Direct Message Service</span>
              
              <form onSubmit={handleFormSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-display font-bold uppercase tracking-wider text-[#1A1A1A]/70 block">Your Name *</label>
                    <input 
                      type="text" 
                      required
                      value={formName}
                      onChange={(e) => setFormName(e.target.value)}
                      placeholder="Jane Doe" 
                      className="w-full bg-white border border-[#1A1A1A]/10 focus:border-[#E63946] rounded-[6px] px-3.5 py-2.5 text-xs focus:outline-none transition-colors"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-display font-bold uppercase tracking-wider text-[#1A1A1A]/70 block">Email Address *</label>
                    <input 
                      type="email" 
                      required
                      value={formEmail}
                      onChange={(e) => setFormEmail(e.target.value)}
                      placeholder="jane@example.com" 
                      className="w-full bg-white border border-[#1A1A1A]/10 focus:border-[#E63946] rounded-[6px] px-3.5 py-2.5 text-xs focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-display font-bold uppercase tracking-wider text-[#1A1A1A]/70 block">Subject</label>
                  <input 
                    type="text" 
                    value={formSubject}
                    onChange={(e) => setFormSubject(e.target.value)}
                    placeholder="Project Inquiry" 
                    className="w-full bg-white border border-[#1A1A1A]/10 focus:border-[#E63946] rounded-[6px] px-3.5 py-2.5 text-xs focus:outline-none transition-colors"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-display font-bold uppercase tracking-wider text-[#1A1A1A]/70 block">Message Body *</label>
                  <textarea 
                    rows={4}
                    required
                    value={formMessage}
                    onChange={(e) => setFormMessage(e.target.value)}
                    placeholder="Tell me about your product requirements..." 
                    className="w-full bg-white border border-[#1A1A1A]/10 focus:border-[#E63946] rounded-[6px] px-3.5 py-2.5 text-xs focus:outline-none transition-colors resize-none"
                  />
                </div>

                {/* Success Banner */}
                <AnimatePresence>
                  {isFormSubmitted && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-[6px] text-[11px] text-emerald-800 flex items-center gap-2"
                    >
                      <Icons.CheckCircle2 size={14} className="text-emerald-600 shrink-0" />
                      <span>Thank you! Your message has been sent. Nawaz will contact you shortly.</span>
                    </motion.div>
                  )}
                </AnimatePresence>

                <button
                  type="submit"
                  disabled={isFormSubmitting}
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#1A1A1A] hover:bg-[#E63946] disabled:bg-slate-400 text-white font-display font-bold uppercase tracking-wider py-3 rounded-[6px] cursor-pointer transition-all duration-200 text-xs shadow-sm"
                >
                  {isFormSubmitting ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-3 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      Sending Message...
                    </>
                  ) : (
                    <>
                      <Icons.Send size={13} />
                      Send Direct Message
                    </>
                  )}
                </button>
              </form>
            </div>

          </div>

        </div>
      </section>

      {/* 7. Footer */}
      <footer className="bg-[#1A1A1A] border-t-2 border-[#1A1A1A] py-12 px-6 sm:px-8 lg:px-12 text-[#F8F7F4]/60">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-left">
          
          <div>
            <div className="flex items-center justify-center md:justify-start space-x-2 mb-2">
              <span className="font-display text-lg font-bold tracking-tight text-white uppercase">
                Nawaz<span className="text-[#E63946]">.</span>
              </span>
            </div>
            <p className="text-xs text-[#F8F7F4]/80 mt-1">
              Building beautiful & high-performance mobile applications worldwide.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-6 text-xs font-mono text-[#F8F7F4]/70">
            <span>© {new Date().getFullYear()} Nawaz Dev — All Rights Reserved.</span>
            <span className="hidden sm:inline">•</span>
            <button 
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="hover:text-white hover:underline flex items-center gap-1 focus:outline-none cursor-pointer"
            >
              <Icons.ArrowUp size={12} /> Back to top
            </button>
          </div>

        </div>
      </footer>

    </div>
  );
}
