import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { USER } from '../data';
import { ExternalLink, Github, X, Eye, Sparkles, Layers, CheckCircle2, Play } from 'lucide-react';

export default function Portfolio() {
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState<typeof USER.projects[0] | null>(null);

  const categories = ['All', 'MERN Stack', 'Full Stack', 'AI & Tools', 'Frontend'];

  const filteredProjects = selectedFilter === 'All' 
    ? USER.projects 
    : USER.projects.filter(p => p.category === selectedFilter);

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 35 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring',
        damping: 20,
        stiffness: 100
      }
    }
  };

  return (
    <section id="portfolio" className="py-24 bg-dark px-6 sm:px-12 md:px-20 lg:px-24 border-b border-thin relative">
      <div className="max-w-6xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-8">
          <div>
            <div className="flex items-center gap-4 mb-4">
              <motion.span 
                initial={{ width: 0 }}
                whileInView={{ width: 32 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="h-[1px] bg-accent"
              />
              <span className="text-[11px] uppercase font-mono tracking-widest text-accent">Production Deployments</span>
            </div>
            
            <h2 className="text-[52px] sm:text-[68px] font-display text-white uppercase leading-[0.88]">
              REAL LIVE <br />
              <span className="text-accent">PROJECTS</span>
            </h2>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedFilter(cat)}
                className={`px-4 py-2 rounded-sm text-xs font-mono tracking-wider uppercase transition-all duration-300 cursor-pointer ${
                  selectedFilter === cat
                    ? 'bg-accent text-dark font-semibold shadow-[0_0_15px_rgba(242,125,38,0.35)]'
                    : 'bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 border border-white/5'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Live Verification Proof Banner */}
        <div className="mb-10 p-3.5 sm:p-4 rounded-lg bg-emerald-950/20 border border-emerald-500/25 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_#34d399] shrink-0" />
            <span className="text-xs font-mono text-emerald-300">
              <strong className="font-semibold text-white">100% Real Live Demos:</strong> Visited & verified active on Vercel with real user interfaces & responsive backends.
            </span>
          </div>
          
          <a
            href="/projects/demo_walkthrough.webp"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono text-gray-200 hover:text-white transition-colors ml-auto sm:ml-0"
            title="View browser recording session"
          >
            <Play size={13} className="text-accent fill-accent" />
            <span>Recorded Live Walkthrough</span>
          </a>
        </div>

        {/* Project Cards Grid */}
        <motion.div 
          layout
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
        >
          <AnimatePresence>
            {filteredProjects.map((project, i) => (
              <motion.div 
                layout
                key={project.id}
                variants={cardVariants}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="glass-card rounded-lg overflow-hidden flex flex-col group relative hover:border-accent/50 transition-all duration-500"
              >
                {/* Real Browser Mockup Window Header */}
                <div className="flex items-center justify-between px-4 py-2.5 bg-black/60 border-b border-white/5">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                  </div>
                  <div className="text-[10px] font-mono text-emerald-400 px-3 py-0.5 rounded bg-emerald-950/40 border border-emerald-500/20 max-w-[240px] truncate flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span>{project.live ? project.live.replace('https://', '') : `javed.dev/${project.id}`}</span>
                  </div>
                  <span className="text-[10px] font-mono text-accent uppercase tracking-wider px-2 py-0.5 rounded bg-accent/10 border border-accent/20">
                    {project.category}
                  </span>
                </div>

                {/* Real UI Screenshot Preview with Zoom & Actions */}
                <div 
                  className="relative aspect-[16/10] w-full overflow-hidden bg-black/80 cursor-pointer border-b border-white/5"
                  onClick={() => setSelectedProject(project)}
                >
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                  
                  {/* Subtle Gradient Shadow */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0c0c0e] via-transparent to-transparent opacity-60" />

                  {/* Hover Overlay with Quick Actions */}
                  <div className="absolute inset-0 bg-black/65 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedProject(project);
                      }}
                      className="px-4 py-2 rounded-sm bg-accent text-dark font-mono text-xs uppercase font-semibold flex items-center gap-2 hover:brightness-110 shadow-lg cursor-pointer"
                    >
                      <Eye size={14} />
                      <span>Explore UI</span>
                    </button>
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="px-4 py-2 rounded-sm bg-white/10 hover:bg-white/20 border border-white/20 text-white font-mono text-xs uppercase flex items-center gap-2 cursor-pointer transition-colors"
                      >
                        <ExternalLink size={14} />
                        <span>Live Site</span>
                      </a>
                    )}
                  </div>
                </div>

                {/* Card Info Content */}
                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <h3 
                        onClick={() => setSelectedProject(project)}
                        className="text-2xl font-light text-white group-hover:text-accent transition-colors cursor-pointer"
                      >
                        {project.title}
                      </h3>
                      <span className="text-3xl font-display text-white/10 select-none">0{i + 1}</span>
                    </div>

                    <p className="text-gray-400 font-light text-sm line-clamp-2 leading-relaxed mb-6">
                      {project.tagline || project.description}
                    </p>
                  </div>

                  <div>
                    {/* Tech Badges */}
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {project.tech.map((t) => (
                        <span 
                          key={t} 
                          className="text-[10px] font-mono text-gray-300 px-2.5 py-1 rounded bg-white/[0.04] border border-white/5"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    {/* Bottom Links */}
                    <div className="flex items-center justify-between pt-4 border-t border-white/5">
                      <button
                        onClick={() => setSelectedProject(project)}
                        className="text-xs font-mono uppercase tracking-wider text-accent hover:text-white transition-colors cursor-pointer flex items-center gap-1.5"
                      >
                        <Sparkles size={13} />
                        <span>View Architecture & Specs</span>
                      </button>

                      <div className="flex items-center gap-3">
                        <a 
                          href={project.github}
                          target="_blank"
                          rel="noreferrer"
                          className="p-2 rounded-full hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
                          title="GitHub Repository"
                        >
                          <Github size={17} />
                        </a>
                        <a 
                          href={project.live}
                          target="_blank"
                          rel="noreferrer"
                          className="p-2 rounded-full hover:bg-white/10 text-gray-400 hover:text-accent transition-colors"
                          title="Live Preview on Vercel"
                        >
                          <ExternalLink size={17} />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>

      {/* Deep-Dive Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 sm:p-6">
            {/* Modal Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-black/85 backdrop-blur-md"
            />
            
            {/* Modal Dialog Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 20 }}
              transition={{ type: 'spring', damping: 24, stiffness: 220 }}
              className="bg-[#0e0e12] border border-white/10 w-full max-w-3xl rounded-xl overflow-hidden relative z-10 max-h-[90vh] flex flex-col shadow-2xl"
            >
              {/* Close Button */}
              <button 
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors cursor-pointer z-50 p-2 bg-black/50 hover:bg-white/10 rounded-full border border-white/10"
              >
                <X size={18} />
              </button>

              <div className="overflow-y-auto p-6 sm:p-8 space-y-6">
                
                {/* Modal Hero Screenshot Preview */}
                <div className="relative rounded-lg overflow-hidden border border-white/10 aspect-video bg-black/90">
                  <img 
                    src={selectedProject.image} 
                    alt={selectedProject.title}
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0e0e12] via-transparent to-transparent opacity-80" />
                  
                  {/* Verified badge tag */}
                  <div className="absolute bottom-3 left-3 px-3 py-1 rounded bg-black/80 backdrop-blur-md border border-emerald-500/30 text-emerald-400 font-mono text-[10px] flex items-center gap-1.5">
                    <CheckCircle2 size={13} className="text-emerald-400" />
                    <span>Real Live Deployed Interface</span>
                  </div>
                </div>

                <div>
                  <div className="inline-flex items-center gap-2 text-[10px] uppercase font-mono tracking-widest text-accent mb-2">
                    <Layers size={13} />
                    <span>{selectedProject.category} • Production App</span>
                  </div>
                  <h3 className="text-3xl sm:text-4xl font-display text-white uppercase tracking-tight">
                    {selectedProject.title}
                  </h3>
                  <p className="text-gray-300 font-light text-sm sm:text-base leading-relaxed mt-3">
                    {selectedProject.description}
                  </p>
                </div>

                {/* Features List */}
                {selectedProject.features && (
                  <div>
                    <h4 className="text-[11px] uppercase font-mono tracking-[0.2em] text-gray-400 mb-3">
                      Architectural Highlights & Real Capabilities
                    </h4>
                    <div className="space-y-2.5">
                      {selectedProject.features.map((feature, idx) => (
                        <div key={idx} className="flex items-start gap-3 p-3 rounded-md bg-white/[0.02] border border-white/5">
                          <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0" />
                          <span className="text-sm text-gray-300 font-light leading-snug">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Tech Stack */}
                <div>
                  <h4 className="text-[11px] uppercase font-mono tracking-[0.2em] text-gray-400 mb-3">
                    Technologies Deployed
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tech.map((t) => (
                      <span key={t} className="text-xs font-mono text-gray-200 px-3 py-1.5 rounded bg-white/5 border border-white/10">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action CTAs */}
                <div className="flex flex-wrap gap-4 pt-4 border-t border-white/10">
                  <a 
                    href={selectedProject.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 min-w-[140px] flex items-center justify-center gap-2 py-3 px-6 rounded-md border border-white/20 text-white font-mono text-xs uppercase hover:bg-white/5 hover:border-accent transition-colors cursor-pointer"
                  >
                    <Github size={16} />
                    <span>View Repository</span>
                  </a>
                  
                  <a 
                    href={selectedProject.live}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 min-w-[140px] flex items-center justify-center gap-2 py-3 px-6 rounded-md bg-accent text-dark font-mono text-xs uppercase font-semibold hover:brightness-110 shadow-[0_0_20px_rgba(242,125,38,0.4)] transition-all cursor-pointer"
                  >
                    <ExternalLink size={16} />
                    <span>Launch Live Site</span>
                  </a>
                </div>

              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
