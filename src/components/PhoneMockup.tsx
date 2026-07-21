/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import * as Icons from 'lucide-react';
import { Project } from '../types';

interface PhoneMockupProps {
  project: Project;
  interactive?: boolean;
}

export default function PhoneMockup({ project, interactive = true }: PhoneMockupProps) {
  // Simulator states to allow user interaction!
  const [tasbihCount, setTasbihCount] = useState<number>(33);
  const [quizScore, setQuizScore] = useState<number>(0);
  const [quizAnswered, setQuizAnswered] = useState<boolean>(false);
  const [quizSuccess, setQuizSuccess] = useState<boolean | null>(null);
  const [arcadeCoins, setArcadeCoins] = useState<number>(450);
  const [isBookmarked, setIsBookmarked] = useState<boolean>(false);
  const [likedQuote, setLikedQuote] = useState<boolean>(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('Tech');
  const [shortcutOS, setShortcutOS] = useState<'mac' | 'win'>('mac');
  const [notes, setNotes] = useState<{ id: number; text: string; completed: boolean }[]>([
    { id: 1, text: 'Review Flutter state management', completed: true },
    { id: 2, text: 'Release Candlestick Master v2.0', completed: false },
    { id: 3, text: 'Design Arrow Puzzle Level 45', completed: false },
  ]);
  const [newNote, setNewNote] = useState<string>('');
  const [wallpaperScreenIdx, setWallpaperScreenIdx] = useState<number>(0);

  // Auto-cycles indicators or resets states when project shifts
  useEffect(() => {
    setQuizAnswered(false);
    setQuizSuccess(null);
    setIsBookmarked(false);
    setLikedQuote(false);
    setWallpaperScreenIdx(0);
  }, [project.id]);

  // Handle Note Submit
  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNote.trim()) return;
    setNotes([...notes, { id: Date.now(), text: newNote, completed: false }]);
    setNewNote('');
  };

  const toggleNote = (id: number) => {
    setNotes(notes.map(n => n.id === id ? { ...n, completed: !n.completed } : n));
  };

  // Dynamically select accent color classes
  const getAccentColorHex = () => {
    switch (project.mockupTheme.type) {
      case 'trading': return '#10b981'; // emerald
      case 'arcade': return '#f59e0b'; // amber
      case 'news': return '#3b82f6'; // blue
      case 'quote': return '#f43f5e'; // rose
      case 'wallpaper': return '#8b5cf6'; // violet
      case 'puzzle-arrow': return '#06b6d4'; // cyan
      case 'puzzle-dot': return '#14b8a6'; // teal
      case 'shortcut': return '#f97316'; // orange
      case 'islamic': return '#d97706'; // amber-600
      case 'notes': return '#06b6d4'; // cyan
      default: return '#2563eb';
    }
  };

  const accentColorHex = getAccentColorHex();

  // Render simulated contents depending on app type
  const renderSimulatedAppContent = () => {
    switch (project.mockupTheme.type) {
      case 'trading':
        return (
          <div className="flex flex-col h-full bg-slate-950 text-white font-sans text-xs p-3">
            {/* Header */}
            <div className="flex justify-between items-center border-b border-slate-800 pb-2 mb-2">
              <span className="font-bold flex items-center gap-1 text-emerald-400">
                <Icons.TrendingUp size={14} /> Candlestick Master
              </span>
              <span className="text-[10px] bg-slate-800 text-slate-300 px-1.5 py-0.5 rounded">Pro Mode</span>
            </div>

            {/* Price Chart Info */}
            <div className="flex justify-between items-end mb-2">
              <div>
                <span className="text-slate-400 text-[10px] block">BTC/USDT</span>
                <span className="font-mono text-base font-bold text-emerald-400">$64,320.50</span>
              </div>
              <div className="text-right text-[10px] text-emerald-400 font-mono">
                <span>+4.25%</span>
              </div>
            </div>

            {/* Simulated Canvas Candlestick Chart */}
            <div className="h-28 bg-slate-900 rounded-lg p-2 flex flex-col justify-between border border-slate-800 relative overflow-hidden mb-2">
              <div className="absolute inset-0 opacity-10 pointer-events-none">
                <div className="w-full h-full" style={{ backgroundImage: 'radial-gradient(#10b981 1px, transparent 1px)', backgroundSize: '10px 10px' }} />
              </div>
              
              {/* Grid lines */}
              <div className="absolute inset-x-0 top-1/4 border-t border-slate-800/50" />
              <div className="absolute inset-x-0 top-2/4 border-t border-slate-800/50" />
              <div className="absolute inset-x-0 top-3/4 border-t border-slate-800/50" />

              {/* SVG Candlestick representation */}
              <svg className="w-full h-full relative z-10">
                {/* Bearish candle 1 */}
                <line x1="20" y1="10" x2="20" y2="70" stroke="#f43f5e" strokeWidth="1" />
                <rect x="15" y="25" width="10" height="30" fill="#f43f5e" rx="1" />

                {/* Bullish candle 2 */}
                <line x1="50" y1="30" x2="50" y2="90" stroke="#10b981" strokeWidth="1" />
                <rect x="45" y="40" width="10" height="40" fill="#10b981" rx="1" />

                {/* Bullish candle 3 (Hammer Pattern!) */}
                <line x1="80" y1="20" x2="80" y2="85" stroke="#10b981" strokeWidth="1" />
                <rect x="75" y="20" width="10" height="15" fill="#10b981" rx="1" />

                {/* Bullish candle 4 */}
                <line x1="110" y1="5" x2="110" y2="40" stroke="#10b981" strokeWidth="1" />
                <rect x="105" y="10" width="10" height="25" fill="#10b981" rx="1" />

                {/* Highlight Circle on Hammer */}
                <circle cx="80" cy="27" r="14" fill="none" stroke="#eab308" strokeWidth="1" strokeDasharray="3,3" />
              </svg>
              <div className="absolute bottom-1 right-1 text-[8px] bg-slate-950 text-amber-400 px-1 rounded border border-amber-500/30">Hammer Pattern Spotted</div>
            </div>

            {/* Interactive Learning/Quiz Module */}
            <div className="flex-1 bg-slate-900 border border-slate-800 rounded-lg p-2.5 flex flex-col justify-between">
              <div>
                <span className="text-[10px] text-amber-400 uppercase tracking-wider font-semibold block mb-1">Active Quiz</span>
                <p className="text-slate-200 text-xs font-medium leading-tight">What does the highlighted candlestick pattern signal?</p>
              </div>

              {!quizAnswered ? (
                <div className="grid grid-cols-2 gap-1.5 mt-2">
                  <button 
                    onClick={() => { setQuizAnswered(true); setQuizSuccess(true); setQuizScore(prev => prev + 1); }}
                    className="bg-slate-800 hover:bg-slate-700 border border-slate-700 hover:border-emerald-500 text-white py-1 px-2 rounded text-[10px] text-left transition-all duration-200"
                  >
                    📈 Bullish Reversal
                  </button>
                  <button 
                    onClick={() => { setQuizAnswered(true); setQuizSuccess(false); }}
                    className="bg-slate-800 hover:bg-slate-700 border border-slate-700 hover:border-rose-500 text-white py-1 px-2 rounded text-[10px] text-left transition-all duration-200"
                  >
                    📉 Bearish Continuation
                  </button>
                </div>
              ) : (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className={`mt-2 p-1.5 rounded text-[10px] text-center font-medium ${
                    quizSuccess ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' : 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                  }`}
                >
                  {quizSuccess ? (
                    <span>Correct! Hammer is a strong bullish reversal signal at the bottom of a downtrend.</span>
                  ) : (
                    <span>Incorrect. Try again! It indicates a Bullish Reversal.</span>
                  )}
                  <button 
                    onClick={() => setQuizAnswered(false)}
                    className="block mx-auto mt-1.5 text-[8px] underline text-slate-400 hover:text-white"
                  >
                    Retry Question
                  </button>
                </motion.div>
              )}
            </div>
          </div>
        );

      case 'arcade':
        return (
          <div className="flex flex-col h-full bg-indigo-950 text-white font-sans text-xs p-3 relative overflow-hidden">
            {/* Game Overlay Retro Grid Pattern */}
            <div className="absolute inset-0 pointer-events-none opacity-5" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)', backgroundSize: '15px 15px' }} />

            {/* Game Dashboard Header */}
            <div className="flex justify-between items-center border-b border-indigo-900 pb-2 mb-2 relative z-10">
              <span className="font-extrabold tracking-wider text-amber-400 flex items-center gap-1">
                <Icons.Gamepad2 size={14} className="animate-pulse" /> MINI PLAY HUB
              </span>
              <div className="flex items-center gap-1 bg-indigo-900/60 px-1.5 py-0.5 rounded-full text-[9px] font-mono border border-indigo-700/50">
                <Icons.Coins size={10} className="text-amber-400" />
                <span className="font-bold text-amber-300">{arcadeCoins}</span>
              </div>
            </div>

            {/* Featured Active game mini simulator */}
            <div className="bg-indigo-900/40 border border-indigo-800 rounded-lg p-2 text-center mb-2.5 relative z-10">
              <span className="text-[8px] tracking-widest text-pink-400 font-extrabold uppercase">Tapper Dash</span>
              <div className="my-2 flex flex-col items-center justify-center">
                <motion.button 
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setArcadeCoins(prev => prev + 10)}
                  className="w-14 h-14 rounded-full bg-gradient-to-tr from-pink-500 to-indigo-500 flex items-center justify-center font-bold text-[10px] border-2 border-amber-300 shadow-lg shadow-pink-500/20 active:shadow-none"
                >
                  TAP!
                </motion.button>
                <span className="text-[9px] text-indigo-200 mt-1.5 font-mono">Tap button to earn +10 coins!</span>
              </div>
            </div>

            {/* List of other Mini Games */}
            <span className="text-[9px] font-extrabold text-indigo-300 uppercase tracking-wide mb-1 block relative z-10">Select Arcade Game</span>
            <div className="flex-1 space-y-1.5 overflow-y-auto pr-0.5 relative z-10">
              {[
                { name: 'Space Dodger', score: 'High: 8,450', active: true, color: 'bg-indigo-900 border-indigo-800' },
                { name: 'Color Matcher', score: 'High: 1,220', active: false, color: 'bg-pink-950/40 border-pink-900/40' },
                { name: 'Pixel Jumper', score: 'High: 4,300', active: false, color: 'bg-emerald-950/40 border-emerald-900/40' }
              ].map((g, idx) => (
                <div key={idx} className={`p-1.5 rounded-md flex justify-between items-center border ${g.color} transition-all duration-200 hover:scale-[1.02]`}>
                  <div className="flex items-center gap-1.5">
                    <div className="w-5 h-5 rounded bg-indigo-950 flex items-center justify-center border border-indigo-700/50">
                      <Icons.Play size={8} className="text-amber-400" />
                    </div>
                    <div>
                      <span className="font-bold text-[10px] block text-white">{g.name}</span>
                      <span className="text-[8px] text-indigo-300 font-mono">{g.score}</span>
                    </div>
                  </div>
                  <Icons.ChevronRight size={10} className="text-indigo-400" />
                </div>
              ))}
            </div>
          </div>
        );

      case 'news':
        return (
          <div className="flex flex-col h-full bg-slate-900 text-slate-100 font-sans text-xs p-3">
            {/* Header */}
            <div className="flex justify-between items-center border-b border-slate-800 pb-2 mb-2">
              <span className="font-serif text-sm font-black flex items-center gap-1 tracking-tight text-white">
                <Icons.Newspaper size={14} className="text-blue-400" /> NewsNest
              </span>
              <button 
                onClick={() => setIsBookmarked(!isBookmarked)}
                className={`p-1 rounded-full transition-all duration-200 ${isBookmarked ? 'text-blue-400 bg-blue-950' : 'text-slate-400 hover:text-white bg-slate-800'}`}
              >
                <Icons.Bookmark size={10} fill={isBookmarked ? 'currentColor' : 'none'} />
              </button>
            </div>

            {/* Custom Category Selection */}
            <div className="flex gap-1.5 mb-2 overflow-x-auto pb-1 no-scrollbar text-[9px] font-medium">
              {['Tech', 'Design', 'Flutter', 'Business'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-2 py-0.5 rounded-full border transition-all duration-200 whitespace-nowrap ${
                    selectedCategory === cat 
                      ? 'bg-blue-600 text-white border-blue-500' 
                      : 'bg-slate-800 text-slate-400 border-slate-700 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Main Featured Article Card */}
            <div className="bg-slate-850 border border-slate-800 rounded-lg overflow-hidden mb-2 relative group cursor-pointer flex flex-col">
              <div className="h-20 bg-gradient-to-tr from-blue-900 to-indigo-950 p-2 relative flex flex-col justify-end">
                <span className="absolute top-2 left-2 text-[8px] bg-blue-500 text-white font-extrabold px-1 rounded">BREAKING</span>
                <span className="text-[8px] text-slate-300 font-mono">10 mins ago • 4 min read</span>
              </div>
              <div className="p-2 flex-1 flex flex-col justify-between">
                <h4 className="font-bold text-[10px] text-white leading-tight mb-1">
                  Flutter 4.0: Revolutionizing Mobile & Desktop Ecosystems with Native Speed
                </h4>
                <p className="text-[9px] text-slate-400 line-clamp-2">
                  The latest iteration brings native multi-window structures, enhanced metal graphics rendering pipeline, and major memory reduction techniques.
                </p>
              </div>
            </div>

            {/* Smaller news rows */}
            <div className="flex-1 space-y-1.5 overflow-y-auto">
              {[
                { title: 'Material You customization tips', site: 'design.dev', time: '1h ago' },
                { title: 'Securing API payloads in Dart', site: 'dartlang.org', time: '3h ago' },
                { title: 'Top Flutter packages for local storage', site: 'devpub.com', time: '5h ago' }
              ].map((item, idx) => (
                <div key={idx} className="p-1.5 bg-slate-950/40 hover:bg-slate-950 border border-slate-800/60 rounded-md flex justify-between items-center gap-2 cursor-pointer transition-all duration-200">
                  <div className="flex-1 min-w-0">
                    <h5 className="font-semibold text-[9px] text-white truncate">{item.title}</h5>
                    <span className="text-[8px] text-slate-400 font-mono">{item.site} • {item.time}</span>
                  </div>
                  <div className="w-7 h-7 bg-slate-800 rounded flex items-center justify-center text-[10px] text-blue-400">
                    <Icons.ChevronRight size={10} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'quote':
        return (
          <div className="flex flex-col h-full justify-between bg-stone-950 text-stone-100 font-sans text-xs p-4 relative overflow-hidden">
            {/* Elegant Background Glow */}
            <div className="absolute top-1/4 -left-10 w-24 h-24 bg-rose-500/10 rounded-full blur-2xl" />
            <div className="absolute bottom-1/4 -right-10 w-24 h-24 bg-indigo-500/10 rounded-full blur-2xl" />

            {/* Header */}
            <div className="flex justify-between items-center">
              <span className="font-light tracking-widest text-[9px] uppercase text-stone-400">Quies • Mindful</span>
              <span className="text-[8px] bg-stone-900 border border-stone-800 text-stone-300 px-1.5 py-0.5 rounded">Daily Quote</span>
            </div>

            {/* Centered quote card with custom styling */}
            <div className="my-auto py-4 text-center flex flex-col items-center">
              <Icons.Quote size={18} className="text-rose-500/60 mb-2.5 animate-bounce" />
              <p className="font-serif italic text-[13px] leading-relaxed text-stone-100 font-medium tracking-tight">
                "Simplicity is the ultimate sophistication. When you remove noise, beauty emerges."
              </p>
              <div className="w-4 h-[1px] bg-stone-700 my-2" />
              <span className="text-[9px] tracking-wider font-mono text-rose-400">Leonardo da Vinci</span>
            </div>

            {/* Bottom Controls / Interactivity */}
            <div className="flex justify-between items-center border-t border-stone-900 pt-3">
              <span className="text-[8px] text-stone-500">Theme: Soft Glow</span>
              <div className="flex gap-2">
                <button 
                  onClick={() => setLikedQuote(!likedQuote)}
                  className={`p-1.5 rounded-full transition-all duration-300 ${
                    likedQuote ? 'bg-rose-500 text-white scale-110' : 'bg-stone-900 hover:bg-stone-800 text-stone-400 hover:text-white border border-stone-800'
                  }`}
                >
                  <Icons.Heart size={10} fill={likedQuote ? 'currentColor' : 'none'} />
                </button>
                <button className="p-1.5 rounded-full bg-stone-900 hover:bg-stone-800 text-stone-400 hover:text-white border border-stone-800">
                  <Icons.Share2 size={10} />
                </button>
              </div>
            </div>
          </div>
        );

      case 'wallpaper':
        return (
          <div className="absolute -top-6 -bottom-2 left-0 right-0 z-40 bg-[#0B0D15] overflow-hidden flex flex-col select-none">
            {/* The beautiful full screen screenshot */}
            <img 
              src={`/images/projects/anime-wallpaper/${wallpaperScreenIdx + 1}.png`} 
              alt="AnimeVerse Screen" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />

            {/* Clickable Hotspot Areas */}
            {wallpaperScreenIdx === 0 && (
              <>
                {/* Hotspot 1: Categories tab in bottom navigation */}
                <button 
                  onClick={() => setWallpaperScreenIdx(2)}
                  className="absolute bottom-[2%] left-[18%] w-[18%] h-[10%] rounded-full cursor-pointer hover:bg-white/10 transition-colors duration-100 border border-transparent hover:border-violet-500/30"
                  title="Go to Categories"
                />
                {/* Hotspot 2: Search Input area */}
                <button 
                  onClick={() => setWallpaperScreenIdx(4)}
                  className="absolute top-[11%] left-[6%] w-[88%] h-[6%] rounded-full cursor-pointer hover:bg-white/5 transition-colors duration-100 border border-transparent hover:border-violet-500/30"
                  title="Search Naruto"
                />
                {/* Hotspot 3: Naruto circular category icon */}
                <button 
                  onClick={() => setWallpaperScreenIdx(1)}
                  className="absolute top-[48%] left-[23%] w-[15%] h-[9%] rounded-full cursor-pointer hover:bg-white/10 transition-colors duration-100 border border-transparent hover:border-violet-500/30"
                  title="Naruto Category"
                />
                {/* Hotspot 4: Demon Slayer circular category icon */}
                <button 
                  onClick={() => setWallpaperScreenIdx(3)}
                  className="absolute top-[48%] left-[58%] w-[15%] h-[9%] rounded-full cursor-pointer hover:bg-white/10 transition-colors duration-100 border border-transparent hover:border-violet-500/30"
                  title="Demon Slayer Category"
                />
                {/* Hotspot 5: Categories "View All" */}
                <button 
                  onClick={() => setWallpaperScreenIdx(2)}
                  className="absolute top-[44%] right-[5%] w-[16%] h-[4%] rounded cursor-pointer hover:bg-white/10 transition-colors duration-100"
                  title="All Categories"
                />
              </>
            )}

            {wallpaperScreenIdx === 1 && (
              <>
                {/* Hotspot 1: Back arrow in Naruto header */}
                <button 
                  onClick={() => setWallpaperScreenIdx(0)}
                  className="absolute top-[6.5%] left-[4%] w-[12%] h-[6%] rounded-full cursor-pointer hover:bg-white/10 transition-colors duration-100 border border-transparent hover:border-violet-500/30"
                  title="Back to Home"
                />
                {/* Hotspot 2: Back to Home from anywhere in Naruto header */}
                <button 
                  onClick={() => setWallpaperScreenIdx(0)}
                  className="absolute top-[6.5%] left-[16%] w-[25%] h-[6%] cursor-pointer"
                  title="Back to Home"
                />
              </>
            )}

            {wallpaperScreenIdx === 2 && (
              <>
                {/* Hotspot 1: Home tab in bottom navigation */}
                <button 
                  onClick={() => setWallpaperScreenIdx(0)}
                  className="absolute bottom-[2%] left-[0%] w-[18%] h-[10%] rounded-full cursor-pointer hover:bg-white/10 transition-colors duration-100 border border-transparent hover:border-violet-500/30"
                  title="Home"
                />
                {/* Hotspot 2: Naruto Category Row (the second row in Vertical list) */}
                <button 
                  onClick={() => setWallpaperScreenIdx(1)}
                  className="absolute top-[23%] left-[4%] w-[92%] h-[11%] rounded-xl cursor-pointer hover:bg-white/5 transition-colors duration-100 border border-transparent hover:border-violet-500/20"
                  title="Naruto Wallpapers"
                />
                {/* Hotspot 3: Demon Slayer Category Row (the fourth row in Vertical list) */}
                <button 
                  onClick={() => setWallpaperScreenIdx(3)}
                  className="absolute top-[51%] left-[4%] w-[92%] h-[11%] rounded-xl cursor-pointer hover:bg-white/5 transition-colors duration-100 border border-transparent hover:border-violet-500/20"
                  title="Demon Slayer Wallpapers"
                />
              </>
            )}

            {wallpaperScreenIdx === 3 && (
              <>
                {/* Hotspot 1: Back arrow / Home tab */}
                <button 
                  onClick={() => setWallpaperScreenIdx(0)}
                  className="absolute bottom-[2%] left-[0%] w-[18%] h-[10%] rounded-full cursor-pointer hover:bg-white/10 transition-colors duration-100 border border-transparent hover:border-violet-500/30"
                  title="Home"
                />
                {/* Hotspot 2: Categories tab */}
                <button 
                  onClick={() => setWallpaperScreenIdx(2)}
                  className="absolute bottom-[2%] left-[18%] w-[18%] h-[10%] rounded-full cursor-pointer hover:bg-white/10 transition-colors duration-100 border border-transparent hover:border-violet-500/30"
                  title="Categories"
                />
              </>
            )}

            {wallpaperScreenIdx === 4 && (
              <>
                {/* Hotspot 1: Clear Search / Back */}
                <button 
                  onClick={() => setWallpaperScreenIdx(0)}
                  className="absolute top-[8%] right-[4%] w-[12%] h-[6%] rounded-full cursor-pointer hover:bg-white/10 transition-colors duration-100"
                  title="Clear Search"
                />
                {/* Hotspot 2: Home tab */}
                <button 
                  onClick={() => setWallpaperScreenIdx(0)}
                  className="absolute bottom-[2%] left-[0%] w-[18%] h-[10%] rounded-full cursor-pointer hover:bg-white/10"
                  title="Home"
                />
              </>
            )}

            {/* Small subtle hints guide label so users know it's interactive! */}
            <div className="absolute top-[1.5%] right-[2%] z-50 flex items-center gap-1 bg-[#1A1A1A]/80 backdrop-blur-md border border-white/10 rounded-full px-2 py-0.5 pointer-events-none">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[7px] font-bold text-white uppercase tracking-wider">TAP PREVIEW TO NAVIGATE</span>
            </div>
          </div>
        );

      case 'puzzle-arrow':
        return (
          <div className="flex flex-col h-full bg-sky-950 text-white font-sans text-xs p-3">
            {/* Top Stat */}
            <div className="flex justify-between items-center border-b border-sky-900 pb-2 mb-2">
              <span className="font-extrabold flex items-center gap-1 text-cyan-400">
                <Icons.Compass size={12} /> Arrow Puzzle
              </span>
              <span className="text-[9px] bg-sky-900/60 text-cyan-300 px-1.5 py-0.5 rounded font-mono">Lvl 24/100</span>
            </div>

            {/* Grid Area */}
            <div className="flex-1 bg-sky-900/40 border border-sky-800 rounded-lg p-2.5 flex flex-col justify-center items-center">
              <div className="grid grid-cols-4 gap-1.5 mb-2">
                {[
                  { icon: 'ArrowUpRight', color: 'text-cyan-400' },
                  { icon: 'ArrowRight', color: 'text-white' },
                  { icon: 'ArrowDown', color: 'text-cyan-400' },
                  { icon: 'ArrowLeft', color: 'text-slate-500' },
                  { icon: 'ArrowRight', color: 'text-cyan-400' },
                  { icon: 'ArrowUp', color: 'text-white' },
                  { icon: 'Sparkles', color: 'text-yellow-400 animate-pulse' },
                  { icon: 'ArrowDownLeft', color: 'text-slate-500' },
                  { icon: 'ArrowLeft', color: 'text-white' },
                  { icon: 'ArrowUp', color: 'text-cyan-400' },
                  { icon: 'ArrowRight', color: 'text-white' },
                  { icon: 'Zap', color: 'text-amber-400' }
                ].map((item, i) => {
                  const IconComp = Icons[item.icon as keyof typeof Icons] as React.ComponentType<{ size?: number; className?: string }>;
                  return (
                    <div 
                      key={i} 
                      className="w-8 h-8 rounded-lg bg-sky-950 border border-sky-800/80 flex items-center justify-center hover:bg-sky-900 cursor-pointer transition-all duration-150"
                    >
                      {IconComp && <IconComp size={12} className={item.color} />}
                    </div>
                  );
                })}
              </div>
              <span className="text-[8px] text-cyan-200 font-mono uppercase tracking-wider">Solve path: Match orientation</span>
            </div>

            {/* Progress button */}
            <button className="mt-2 w-full bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-1.5 rounded-md text-[10px] uppercase tracking-wider transition-all duration-200">
              Check Solution
            </button>
          </div>
        );

      case 'puzzle-dot':
        return (
          <div className="flex flex-col h-full bg-emerald-950 text-white font-sans text-xs p-3">
            <div className="flex justify-between items-center border-b border-emerald-900 pb-2 mb-2">
              <span className="font-bold flex items-center gap-1 text-teal-400">
                <Icons.Shuffle size={12} /> Dot Connect
              </span>
              <span className="text-[9px] text-yellow-400 font-mono">💡 3 Hints left</span>
            </div>

            {/* 5x5 Grid representation */}
            <div className="flex-1 bg-emerald-900/30 border border-emerald-900 rounded-lg p-2 flex flex-col justify-center items-center relative">
              {/* Grid Lines */}
              <div className="grid grid-cols-4 gap-4 relative z-10">
                {[
                  { active: true, color: 'bg-teal-400 shadow-teal-500' },
                  { active: false, color: 'bg-emerald-900' },
                  { active: true, color: 'bg-rose-400 shadow-rose-500' },
                  { active: false, color: 'bg-emerald-900' },

                  { active: true, color: 'bg-teal-400' },
                  { active: true, color: 'bg-orange-400 shadow-orange-500' },
                  { active: false, color: 'bg-emerald-900' },
                  { active: true, color: 'bg-rose-400' },

                  { active: false, color: 'bg-emerald-900' },
                  { active: true, color: 'bg-orange-400' },
                  { active: false, color: 'bg-emerald-900' },
                  { active: false, color: 'bg-emerald-900' },
                ].map((item, i) => (
                  <div 
                    key={i} 
                    className="w-5 h-5 flex items-center justify-center relative"
                  >
                    {/* Tiny connecting glow line behind */}
                    {item.active && (
                      <div className={`absolute w-1.5 h-1.5 rounded-full ${item.color} shadow-lg`} />
                    )}
                    <div className={`w-3.5 h-3.5 rounded-full border border-emerald-800 ${item.active ? item.color + ' animate-pulse' : 'bg-emerald-900/50'}`} />
                  </div>
                ))}
              </div>
              <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
                {/* Simulated Glow Paths */}
                <svg className="w-full h-full opacity-40">
                  <path d="M 40 40 L 40 85 L 85 85" stroke="#2dd4bf" strokeWidth="3" fill="none" strokeLinecap="round" />
                  <path d="M 130 40 L 175 40 L 175 85" stroke="#f43f5e" strokeWidth="3" fill="none" strokeLinecap="round" />
                  <path d="M 85 85 L 85 130" stroke="#f97316" strokeWidth="3" fill="none" strokeLinecap="round" />
                </svg>
              </div>
            </div>

            <div className="mt-2 text-center text-[8px] text-emerald-400 uppercase tracking-widest font-bold">120 / 150 Levels Cleared</div>
          </div>
        );

      case 'shortcut':
        return (
          <div className="flex flex-col h-full bg-zinc-950 text-white font-sans text-xs p-3">
            {/* Header / OS Selector */}
            <div className="flex justify-between items-center border-b border-zinc-800 pb-2 mb-2">
              <span className="font-bold flex items-center gap-1 text-orange-400">
                <Icons.Keyboard size={12} /> KeyHub
              </span>
              <div className="flex gap-1 bg-zinc-900 p-0.5 rounded-md border border-zinc-800">
                <button 
                  onClick={() => setShortcutOS('mac')}
                  className={`px-1 rounded text-[8px] font-bold ${shortcutOS === 'mac' ? 'bg-orange-500 text-white' : 'text-zinc-500'}`}
                >
                  macOS
                </button>
                <button 
                  onClick={() => setShortcutOS('win')}
                  className={`px-1 rounded text-[8px] font-bold ${shortcutOS === 'win' ? 'bg-orange-500 text-white' : 'text-zinc-500'}`}
                >
                  Win
                </button>
              </div>
            </div>

            {/* Quick search */}
            <div className="bg-zinc-900 px-2 py-1.5 rounded-md border border-zinc-800 flex items-center gap-1 mb-2">
              <Icons.Search size={9} className="text-zinc-500" />
              <span className="text-[8px] text-zinc-500">Search VS Code hotkeys...</span>
            </div>

            {/* List of shortcut cards */}
            <span className="text-[8px] text-zinc-500 font-bold uppercase tracking-wider mb-1 block">VS Code Shortcuts</span>
            <div className="flex-1 space-y-1.5 overflow-y-auto">
              {[
                { action: 'Command Palette', mac: '⌘ + ⇧ + P', win: 'Ctrl + Shift + P' },
                { action: 'Quick Open File', mac: '⌘ + P', win: 'Ctrl + P' },
                { action: 'Multi-Cursor Select', mac: '⌥ + Click', win: 'Alt + Click' },
                { action: 'Toggle Terminal', mac: '⌃ + `', win: 'Ctrl + `' }
              ].map((sc, i) => (
                <div key={i} className="bg-zinc-900 border border-zinc-800/80 p-2 rounded-md flex justify-between items-center hover:border-orange-500/40 transition-all duration-200">
                  <span className="text-[9px] text-zinc-300 font-medium">{sc.action}</span>
                  <kbd className="font-mono text-[8px] bg-zinc-950 border border-zinc-800 px-1 py-0.5 rounded text-orange-400 font-bold whitespace-nowrap">
                    {shortcutOS === 'mac' ? sc.mac : sc.win}
                  </kbd>
                </div>
              ))}
            </div>
          </div>
        );

      case 'islamic':
        return (
          <div className="flex flex-col h-full bg-stone-950 text-stone-100 font-sans text-xs p-3">
            {/* Top Tab Bar */}
            <div className="flex justify-around items-center border-b border-stone-900 pb-1.5 mb-2.5 font-bold text-[9px] text-stone-400">
              <span className="text-amber-500 border-b-2 border-amber-500 pb-1 flex items-center gap-1">
                <Icons.Layers size={10} /> Tasbih
              </span>
              <span className="flex items-center gap-1">
                <Icons.Compass size={10} /> Qibla
              </span>
            </div>

            {/* Large Interactive Digital Click Counter */}
            <div className="flex-1 flex flex-col justify-around items-center">
              <div className="text-center">
                <span className="text-[8px] text-stone-500 uppercase tracking-widest block font-medium">Daily Counter</span>
                <span className="text-2xl font-mono font-extrabold text-amber-500">{tasbihCount}</span>
                <span className="text-[7px] text-stone-400 block mt-0.5">Target: 100 • Streak: 12 days</span>
              </div>

              {/* Click button */}
              <motion.button 
                whileTap={{ scale: 0.93 }}
                onClick={() => setTasbihCount(prev => prev + 1)}
                className="w-18 h-18 rounded-full border-2 border-amber-600/60 bg-gradient-to-tr from-stone-900 to-amber-950/40 shadow-lg flex flex-col items-center justify-center cursor-pointer active:scale-95"
              >
                <Icons.Fingerprint size={20} className="text-amber-500" />
                <span className="text-[7px] text-amber-400 font-bold uppercase tracking-wide mt-1">Tap Dhikr</span>
              </motion.button>

              {/* Reset button */}
              <button 
                onClick={() => setTasbihCount(0)}
                className="text-[8px] text-stone-500 hover:text-white flex items-center gap-1 hover:underline"
              >
                <Icons.RotateCcw size={8} /> Reset
              </button>
            </div>
          </div>
        );

      case 'notes':
        return (
          <div className="flex flex-col h-full bg-slate-950 text-white font-sans text-xs p-3">
            {/* Header */}
            <div className="flex justify-between items-center border-b border-slate-800 pb-2 mb-2">
              <span className="font-bold flex items-center gap-1 text-cyan-400">
                <Icons.CheckSquare size={12} /> MemoCare
              </span>
              <span className="text-[8px] text-slate-500">Local Cache Secure</span>
            </div>

            {/* Add note input form */}
            <form onSubmit={handleAddNote} className="flex gap-1 mb-2">
              <input 
                type="text" 
                value={newNote}
                onChange={(e) => setNewNote(e.target.value)}
                placeholder="Add checklist item..."
                className="bg-slate-900 border border-slate-800 rounded px-2 py-1 text-[9px] text-slate-200 placeholder-slate-600 focus:outline-none focus:border-cyan-500/50 flex-1"
              />
              <button 
                type="submit" 
                className="bg-cyan-600 hover:bg-cyan-500 px-2 rounded flex items-center justify-center text-white"
              >
                <Icons.Plus size={10} />
              </button>
            </form>

            {/* Notes Checklist */}
            <span className="text-[8px] text-slate-500 font-bold uppercase tracking-wider mb-1 block">Active Memo List</span>
            <div className="flex-1 space-y-1.5 overflow-y-auto">
              {notes.map((note) => (
                <div 
                  key={note.id} 
                  onClick={() => toggleNote(note.id)}
                  className={`p-2 rounded-md border flex items-center gap-2 cursor-pointer transition-all duration-150 ${
                    note.completed 
                      ? 'bg-slate-950/40 border-slate-900 text-slate-500 line-through' 
                      : 'bg-slate-900 border-slate-800/80 text-slate-100 hover:border-cyan-500/30'
                  }`}
                >
                  <div className={`w-3.5 h-3.5 rounded border flex items-center justify-center ${note.completed ? 'bg-cyan-600 border-cyan-500' : 'border-slate-700'}`}>
                    {note.completed && <Icons.Check size={8} className="text-white" />}
                  </div>
                  <span className="text-[9px] leading-tight flex-1 truncate">{note.text}</span>
                </div>
              ))}
            </div>
          </div>
        );

      default:
        return (
          <div className="flex flex-col h-full items-center justify-center bg-slate-900 p-4 text-center">
            <Icons.Smartphone size={24} className="text-slate-400 mb-2" />
            <span className="font-semibold text-xs text-white">Flutter Screen Applet</span>
            <p className="text-[10px] text-slate-400 mt-1">Ready for publishing</p>
          </div>
        );
    }
  };

  return (
    <div className="relative mx-auto w-[190px] h-[375px] sm:w-[210px] sm:h-[415px] select-none">
      {/* Glossy ambient glow background of the phone */}
      <div 
        className="absolute inset-0 rounded-[32px] filter blur-xl opacity-20 transition-all duration-1000"
        style={{ backgroundColor: accentColorHex }}
      />

      {/* Main smartphone body */}
      <div className="absolute inset-0 rounded-[32px] bg-slate-950 border-[5px] border-slate-800/90 shadow-2xl overflow-hidden flex flex-col p-1.5 ring-1 ring-white/10 z-10">
        
        {/* Hardware details: Speaker/Notch (Dynamic Island style) */}
        <div className="absolute top-3.5 left-1/2 -translate-x-1/2 w-14 h-3 rounded-full bg-black z-40 flex items-center justify-center">
          {/* Mock Camera Notch */}
          <div className="w-1.5 h-1.5 rounded-full bg-slate-900 border border-slate-800/40 mr-1" />
          <div className="w-4 h-[2px] rounded-full bg-slate-900" />
        </div>

        {/* Side Hardware Buttons */}
        <div className="absolute -left-1.5 top-16 w-1 h-8 rounded-r-md bg-slate-800" />
        <div className="absolute -left-1.5 top-28 w-1 h-8 rounded-r-md bg-slate-800" />
        <div className="absolute -right-1.5 top-20 w-1 h-12 rounded-l-md bg-slate-800" />

        {/* Screen Viewport with safe notches */}
        <div className="w-full h-full rounded-[24px] bg-slate-950 overflow-hidden pt-6 pb-2 border border-slate-900 relative">
          
          {/* Status Bar */}
          <div className="absolute top-1 inset-x-2.5 flex justify-between items-center text-[7px] text-slate-400 font-mono select-none z-30">
            <span>09:16</span>
            <div className="flex items-center gap-1">
              <Icons.Wifi size={8} />
              <Icons.Battery size={8} />
            </div>
          </div>

          {/* Actual simulated application content */}
          <div className="w-full h-full relative z-20">
            {renderSimulatedAppContent()}
          </div>

          {/* Virtual Home Bar Indicator */}
          <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-14 h-1 rounded-full bg-slate-700 z-30" />
        </div>
      </div>
    </div>
  );
}
