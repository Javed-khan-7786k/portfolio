import React, { useState, useEffect } from 'react';
import { motion, useMotionValue, useTransform, useSpring, AnimatePresence } from 'motion/react';
import { USER } from '../data';
import { ArrowUpRight, Check, Copy, Sparkles, Terminal, Camera, X, Layers, RefreshCw } from 'lucide-react';

export default function Hero() {
  const [copiedCode, setCopiedCode] = useState(false);
  const [showReviewModal, setShowReviewModal] = useState(false);
  // Default to the enhanced background-removed cutout
  const [activePhoto, setActivePhoto] = useState<'/javed_nobg_enhanced.png' | '/javed_nobg_original.png'>('/javed_nobg_enhanced.png');

  // Mouse Coordinates for smooth tilt & parallax on md & lg screens
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { stiffness: 150, damping: 20, mass: 0.5 };
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-16, 16]), springConfig);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [12, -12]), springConfig);
  const translateX = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), springConfig);
  const orbX1 = useSpring(useTransform(mouseX, [-0.5, 0.5], [22, -22]), springConfig);
  const orbY1 = useSpring(useTransform(mouseY, [-0.5, 0.5], [-18, 18]), springConfig);

  useEffect(() => {
    const handleWindowMouseMove = (e: MouseEvent) => {
      const normalizedX = (e.clientX / window.innerWidth) - 0.5;
      const normalizedY = (e.clientY / window.innerHeight) - 0.5;
      mouseX.set(normalizedX);
      mouseY.set(normalizedY);
    };

    window.addEventListener('mousemove', handleWindowMouseMove);
    return () => window.removeEventListener('mousemove', handleWindowMouseMove);
  }, [mouseX, mouseY]);

  const togglePhoto = () => {
    setActivePhoto(prev => prev === '/javed_nobg_enhanced.png' ? '/javed_nobg_original.png' : '/javed_nobg_enhanced.png');
  };

  const codeSnippet = `const developer = {
  name: "${USER.name}",
  role: "MERN Stack Engineer",
  education: "BCA (2023 - 2026)",
  skills: ["React 19", "Node.js", "Express", "MongoDB"],
  passion: "High-performance web apps & clean UI",
  status: "Ready to contribute"
};`;

  const copyCode = () => {
    navigator.clipboard.writeText(codeSnippet);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const firstName = USER.name.split(' ')[0];
  const lastName = USER.name.split(' ')[1];

  const nameContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.04,
        delayChildren: 0.1,
      }
    }
  };

  const letterVariant = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 120
      }
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center bg-dark relative overflow-hidden px-6 sm:px-12 md:px-20 lg:px-24 border-b border-thin pt-16 md:pt-0">
      <div className="w-full max-w-6xl mx-auto relative z-10 flex flex-col justify-center py-12 md:py-20">
        
        {/* Top Floating Badge Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 backdrop-blur-md"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_#34d399]" />
            <span className="text-[11px] font-mono tracking-wide text-gray-300">
              {USER.status} <span className="text-gray-500">•</span> {USER.location.split(',')[0]}
            </span>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="hidden md:flex items-center gap-2 text-[11px] font-mono tracking-wider text-accent uppercase"
          >
            <Sparkles size={13} className="text-accent" />
            <span>MERN Stack Architecture & Design</span>
          </motion.div>
        </div>

        {/* Main Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center mb-16">
          
          {/* Left Title & Statement */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="relative">
              <div className="absolute -left-4 -top-8 text-[110px] sm:text-[150px] md:text-[200px] font-display opacity-[0.025] select-none text-white pointer-events-none">
                MERN
              </div>

              <motion.h1 
                variants={nameContainer}
                initial="hidden"
                animate="visible"
                className="text-[68px] sm:text-[90px] md:text-[116px] font-display text-white leading-[0.88] uppercase flex flex-col tracking-tight"
              >
                <span className="flex overflow-hidden">
                  {firstName.split("").map((char, i) => (
                    <motion.span key={i} variants={letterVariant} className="inline-block origin-bottom">
                      {char}
                    </motion.span>
                  ))}
                </span>
                <span className="text-accent flex overflow-hidden">
                  {lastName.split("").map((char, i) => (
                    <motion.span key={i} variants={letterVariant} className="inline-block origin-bottom">
                      {char}
                    </motion.span>
                  ))}
                </span>
              </motion.h1>
            </div>

            <motion.p 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-6 text-gray-300 text-base sm:text-lg font-light leading-relaxed max-w-xl"
            >
              {USER.tagline}
            </motion.p>

            {/* Quick Action Buttons */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="flex flex-wrap items-center gap-4 mt-8"
            >
              <a
                href="#portfolio"
                className="group relative inline-flex items-center gap-2 px-6 py-3.5 bg-accent text-dark font-display text-sm tracking-wider uppercase rounded-sm overflow-hidden transition-all duration-300 hover:shadow-[0_0_25px_rgba(242,125,38,0.4)] hover:brightness-110"
              >
                <span>View Projects</span>
                <ArrowUpRight size={17} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 border border-white/20 text-white font-mono text-xs tracking-wider uppercase rounded-sm bg-white/[0.02] hover:bg-white/[0.07] hover:border-accent transition-all duration-300"
              >
                <span>Let's Talk</span>
              </a>

              <button
                onClick={() => setShowReviewModal(true)}
                className="inline-flex items-center gap-2 px-4 py-3 border border-dashed border-accent/40 text-accent font-mono text-xs tracking-wider uppercase rounded-sm bg-accent/5 hover:bg-accent/15 transition-all cursor-pointer"
                title="Review and switch portrait photo"
              >
                <Camera size={14} />
                <span>Switch Photo</span>
              </button>
            </motion.div>
          </div>

          {/* Right: Transparent Cutout Character with Glowing Back Aura & Mouse Tracking */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center relative">
            <div 
              className="relative w-72 sm:w-80 md:w-96 h-[400px] sm:h-[450px] md:h-[480px] flex items-end justify-center cursor-pointer select-none"
              style={{ perspective: 1000 }}
              onClick={togglePhoto}
              title="Click to toggle between Enhanced Studio & Original Cutout"
            >
              {/* Glowing Warm Ambient Back-Aura */}
              <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-64 h-64 rounded-full bg-accent/20 blur-[90px] pointer-events-none" />
              <div className="absolute top-1/3 left-1/3 w-48 h-48 rounded-full bg-orange-500/15 blur-[80px] pointer-events-none" />

              {/* Glowing Pedestal / Floor Reflection Base */}
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-64 h-16 pointer-events-none">
                <div className="w-full h-full rounded-[100%] bg-accent/25 blur-xl animate-pulse" />
                <div className="absolute inset-0 rounded-[100%] border border-accent/30 scale-90 opacity-60" style={{ transform: 'rotateX(70deg)' }} />
              </div>

              {/* Character Transparent Cutout Image with Mouse Tilt */}
              <motion.div
                style={{
                  rotateX: rotateX,
                  rotateY: rotateY,
                  x: translateX,
                  transformStyle: 'preserve-3d',
                }}
                whileHover={{ scale: 1.03 }}
                transition={{ type: 'spring', stiffness: 200, damping: 20 }}
                className="relative z-10 w-full h-full flex items-end justify-center group"
              >
                <img
                  src={activePhoto}
                  alt={`${USER.name} Developer Portrait Cutout`}
                  className="w-auto h-[380px] sm:h-[430px] md:h-[460px] max-w-full object-contain drop-shadow-[0_20px_35px_rgba(242,125,38,0.25)] pointer-events-none transition-all duration-300"
                />

                {/* Floating Photo Switch Hint */}
                <div className="absolute bottom-2 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-black/75 backdrop-blur-md border border-white/10 text-[9px] font-mono text-gray-300 opacity-80 group-hover:opacity-100 transition-opacity flex items-center gap-1.5 whitespace-nowrap shadow-xl">
                  <RefreshCw size={11} className="text-accent" />
                  <span>{activePhoto.includes('enhanced') ? 'Studio Cutout' : 'Original Cutout'} • Click to Toggle</span>
                </div>
              </motion.div>

              {/* Floating Tech Badges with Parallax */}
              <motion.div 
                style={{ 
                  x: orbX1,
                  y: orbY1,
                  transformStyle: 'preserve-3d'
                }}
                className="absolute -top-2 -left-2 z-20 px-3 py-1.5 rounded-md glass-panel flex items-center gap-1.5 shadow-xl border border-white/10 animate-float-slow"
              >
                <span className="w-2.5 h-2.5 rounded-full bg-[#61DAFB] shadow-[0_0_8px_#61DAFB]" />
                <span className="text-[10px] font-mono text-gray-200">React.js</span>
              </motion.div>

              <motion.div 
                style={{ 
                  x: orbY1,
                  y: orbX1,
                  transformStyle: 'preserve-3d',
                  animationDelay: '1.2s'
                }}
                className="absolute top-1/3 -right-6 z-20 px-3 py-1.5 rounded-md glass-panel flex items-center gap-1.5 shadow-xl border border-white/10 animate-float-slow" 
              >
                <span className="w-2.5 h-2.5 rounded-full bg-[#68A063] shadow-[0_0_8px_#68A063]" />
                <span className="text-[10px] font-mono text-gray-200">Node.js</span>
              </motion.div>

              <motion.div 
                style={{ 
                  x: orbX1,
                  transformStyle: 'preserve-3d',
                  animationDelay: '2.4s'
                }}
                className="absolute bottom-12 -left-6 z-20 px-3 py-1.5 rounded-md glass-panel flex items-center gap-1.5 shadow-xl border border-white/10 animate-float-slow" 
              >
                <span className="w-2.5 h-2.5 rounded-full bg-[#47A248] shadow-[0_0_8px_#47A248]" />
                <span className="text-[10px] font-mono text-gray-200">MongoDB</span>
              </motion.div>
            </div>
          </div>

        </div>

        {/* Bottom Bento: Intro + Interactive Terminal */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-8 border-t border-thin">
          
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="h-[1px] w-8 bg-accent" />
                <span className="text-[10px] uppercase font-mono tracking-widest text-accent">About the Developer</span>
              </div>
              <p className="text-gray-400 font-light text-sm leading-relaxed">
                {USER.objective}
              </p>
            </div>

            <div className="pt-6 grid grid-cols-2 gap-4">
              <div className="glass-card p-4 rounded-sm">
                <div className="text-[10px] font-mono text-gray-500 uppercase tracking-wider mb-1">Focus</div>
                <div className="text-white text-sm font-medium">Full-Stack MERN</div>
              </div>
              <div className="glass-card p-4 rounded-sm">
                <div className="text-[10px] font-mono text-gray-500 uppercase tracking-wider mb-1">Degree</div>
                <div className="text-white text-sm font-medium">BCA (Undergrad)</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-md border border-white/10 bg-[#0c0c0f] overflow-hidden shadow-2xl">
              <div className="flex items-center justify-between px-4 py-2.5 bg-white/[0.03] border-b border-white/5">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                  <span className="text-[11px] font-mono text-gray-400 ml-2 flex items-center gap-1.5">
                    <Terminal size={12} className="text-accent" />
                    developer.config.ts
                  </span>
                </div>

                <button
                  onClick={copyCode}
                  className="flex items-center gap-1.5 text-[11px] font-mono text-gray-400 hover:text-white transition-colors px-2 py-0.5 rounded bg-white/5 cursor-pointer"
                  title="Copy snippet"
                >
                  {copiedCode ? (
                    <>
                      <Check size={12} className="text-emerald-400" />
                      <span className="text-emerald-400">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy size={12} />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <pre className="p-4 sm:p-5 text-xs sm:text-[13px] font-mono leading-relaxed text-gray-300 overflow-x-auto">
                <code>
                  <span className="text-purple-400">const</span>{' '}
                  <span className="text-blue-300">developer</span> = {'{\n'}
                  {'  '}name: <span className="text-amber-300">"{USER.name}"</span>,{'\n'}
                  {'  '}role: <span className="text-amber-300">"MERN Stack Engineer"</span>,{'\n'}
                  {'  '}education: <span className="text-amber-300">"BCA (2023 - 2026)"</span>,{'\n'}
                  {'  '}skills: [<span className="text-cyan-300">"React 19"</span>, <span className="text-green-300">"Node.js"</span>, <span className="text-purple-300">"Express"</span>, <span className="text-emerald-300">"MongoDB"</span>],{'\n'}
                  {'  '}passion: <span className="text-amber-300">"High-performance web apps & clean UI"</span>,{'\n'}
                  {'  '}status: <span className="text-emerald-400">"Ready to build"</span>{'\n'}
                  {'}'};
                </code>
              </pre>

              <div className="px-4 py-2 bg-black/40 border-t border-white/5 flex items-center justify-between text-[10px] font-mono text-gray-500">
                <span className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  API Server: Online
                </span>
                <span>TypeScript • UTF-8</span>
              </div>
            </div>
          </div>

        </div>

      </div>

      {/* Photo Selector Modal */}
      <AnimatePresence>
        {showReviewModal && (
          <div className="fixed inset-0 z-[150] flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowReviewModal(false)}
              className="absolute inset-0 bg-black/85 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 20 }}
              transition={{ type: 'spring', damping: 24, stiffness: 220 }}
              className="bg-[#0e0e12] border border-white/10 w-full max-w-2xl rounded-xl overflow-hidden relative z-10 max-h-[90vh] flex flex-col shadow-2xl"
            >
              <button
                onClick={() => setShowReviewModal(false)}
                className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors cursor-pointer z-50 p-2 bg-black/50 hover:bg-white/10 rounded-full border border-white/10"
              >
                <X size={18} />
              </button>

              <div className="overflow-y-auto p-6 sm:p-8 space-y-6">
                <div>
                  <div className="inline-flex items-center gap-2 text-[10px] uppercase font-mono tracking-widest text-accent mb-1">
                    <Sparkles size={13} />
                    <span>Cutout Photo Selector (No Background)</span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-display text-white uppercase tracking-tight">
                    Select Your Cutout Photo
                  </h3>
                  <p className="text-gray-400 text-xs sm:text-sm font-light mt-1">
                    Dono me se jo photo aapko pasand ho use click karke live select karein:
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Option 1: Enhanced Studio Cutout */}
                  <div
                    onClick={() => {
                      setActivePhoto('/javed_nobg_enhanced.png');
                      setShowReviewModal(false);
                    }}
                    className={`glass-card p-4 rounded-lg flex flex-col cursor-pointer transition-all duration-300 relative group ${
                      activePhoto === '/javed_nobg_enhanced.png'
                        ? 'border-accent shadow-[0_0_20px_rgba(242,125,38,0.3)] bg-accent/5'
                        : 'hover:border-white/20'
                    }`}
                  >
                    <div className="relative aspect-[3/4] w-full rounded-md overflow-hidden bg-dot-grid flex items-end justify-center mb-3 border border-white/10">
                      <img
                        src="/javed_nobg_enhanced.png"
                        alt="Enhanced Cutout"
                        className="w-full h-full object-contain"
                      />
                      {activePhoto === '/javed_nobg_enhanced.png' && (
                        <div className="absolute top-2 right-2 px-2 py-0.5 rounded bg-accent text-dark font-mono text-[9px] font-bold flex items-center gap-1 shadow-lg">
                          <Check size={11} />
                          <span>ACTIVE</span>
                        </div>
                      )}
                    </div>
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <h4 className="text-sm font-medium text-white">Enhanced Studio Cutout</h4>
                        <p className="text-[10px] font-mono text-gray-400 mt-1">
                          Black jacket • Studio lighting • Background removed
                        </p>
                      </div>
                      <button
                        className={`mt-4 w-full py-1.5 rounded text-xs font-mono uppercase font-semibold transition-all cursor-pointer ${
                          activePhoto === '/javed_nobg_enhanced.png'
                            ? 'bg-accent text-dark'
                            : 'bg-white/10 text-white hover:bg-white/20'
                        }`}
                      >
                        {activePhoto === '/javed_nobg_enhanced.png' ? 'Currently Selected' : 'Use Studio Cutout'}
                      </button>
                    </div>
                  </div>

                  {/* Option 2: Original Camera Cutout */}
                  <div
                    onClick={() => {
                      setActivePhoto('/javed_nobg_original.png');
                      setShowReviewModal(false);
                    }}
                    className={`glass-card p-4 rounded-lg flex flex-col cursor-pointer transition-all duration-300 relative group ${
                      activePhoto === '/javed_nobg_original.png'
                        ? 'border-accent shadow-[0_0_20px_rgba(242,125,38,0.3)] bg-accent/5'
                        : 'hover:border-white/20'
                    }`}
                  >
                    <div className="relative aspect-[3/4] w-full rounded-md overflow-hidden bg-dot-grid flex items-end justify-center mb-3 border border-white/10">
                      <img
                        src="/javed_nobg_original.png"
                        alt="Original Cutout"
                        className="w-full h-full object-contain"
                      />
                      {activePhoto === '/javed_nobg_original.png' && (
                        <div className="absolute top-2 right-2 px-2 py-0.5 rounded bg-accent text-dark font-mono text-[9px] font-bold flex items-center gap-1 shadow-lg">
                          <Check size={11} />
                          <span>ACTIVE</span>
                        </div>
                      )}
                    </div>
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <h4 className="text-sm font-medium text-white">Original Photo Cutout</h4>
                        <p className="text-[10px] font-mono text-gray-400 mt-1">
                          Real camera photo • Maroon shirt • Background removed
                        </p>
                      </div>
                      <button
                        className={`mt-4 w-full py-1.5 rounded text-xs font-mono uppercase font-semibold transition-all cursor-pointer ${
                          activePhoto === '/javed_nobg_original.png'
                            ? 'bg-accent text-dark'
                            : 'bg-white/10 text-white hover:bg-white/20'
                        }`}
                      >
                        {activePhoto === '/javed_nobg_original.png' ? 'Currently Selected' : 'Use Original Cutout'}
                      </button>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                  <span className="text-xs font-mono text-gray-400">
                    Selected: <strong className="text-accent">{activePhoto.includes('enhanced') ? 'Enhanced Studio Cutout' : 'Original Photo Cutout'}</strong>
                  </span>
                  <button
                    onClick={() => setShowReviewModal(false)}
                    className="px-6 py-2.5 rounded bg-accent text-dark font-mono text-xs uppercase font-semibold hover:brightness-110 shadow-lg cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
