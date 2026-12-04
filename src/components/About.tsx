import { motion } from 'motion/react';
import { USER } from '../data';
import { Award, BookOpen, CheckCircle2, Code2, Cpu, GitCommit, Layers, Sparkles } from 'lucide-react';

export default function About() {
  const bentoCardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { type: 'spring', damping: 20, stiffness: 100 }
    }
  };

  return (
    <section id="about" className="py-24 bg-dark px-6 sm:px-12 md:px-20 lg:px-24 border-b border-thin relative">
      <div className="max-w-6xl mx-auto">
        
        {/* Section Header */}
        <div className="flex items-center gap-4 mb-14">
          <motion.span 
            initial={{ width: 0 }}
            whileInView={{ width: 32 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="h-[1px] bg-accent"
          />
          <span className="text-[11px] uppercase font-mono tracking-widest text-accent">About & Philosophy</span>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          
          {/* Main Story Card (Large col-span-7) */}
          <motion.div 
            variants={bentoCardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="md:col-span-7 glass-card p-8 sm:p-10 rounded-lg flex flex-col justify-between relative overflow-hidden group"
          >
            {/* Subtle corner glow */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl group-hover:bg-accent/10 transition-colors pointer-events-none" />

            <div>
              <div className="flex items-center gap-2 text-accent text-xs font-mono mb-4">
                <Sparkles size={14} />
                <span>Passionate Problem Solver</span>
              </div>

              <h2 className="text-[44px] sm:text-[54px] font-display text-white uppercase leading-[0.9] mb-6">
                ARCHITECTING <br />
                <span className="text-accent">CLEAN & SCALABLE</span> CODE
              </h2>

              <p className="text-gray-300 font-light text-sm sm:text-base leading-relaxed mb-6">
                I am a passionate MERN Stack Developer and undergraduate BCA student at Deen Dayal Upadhyaya Gorakhpur University. I bridge the gap between robust backend RESTful APIs and modern, responsive frontend user interfaces.
              </p>

              <p className="text-gray-400 font-light text-sm leading-relaxed">
                My approach prioritizes component reusability, semantic markup, optimized database queries with MongoDB, and fluid user interactions using React and Tailwind CSS.
              </p>
            </div>

            {/* Core Values / Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-8 pt-6 border-t border-white/5">
              <div className="flex items-center gap-2 text-xs font-mono text-gray-300">
                <CheckCircle2 size={15} className="text-accent shrink-0" />
                <span>Responsive Design</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-mono text-gray-300">
                <CheckCircle2 size={15} className="text-accent shrink-0" />
                <span>RESTful APIs</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-mono text-gray-300">
                <CheckCircle2 size={15} className="text-accent shrink-0" />
                <span>Clean Architecture</span>
              </div>
            </div>
          </motion.div>

          {/* Academic Journey Card (col-span-5) */}
          <motion.div 
            variants={bentoCardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="md:col-span-5 glass-card p-8 rounded-lg flex flex-col justify-between relative overflow-hidden group"
          >
            <div>
              <div className="w-10 h-10 rounded-md bg-accent/10 border border-accent/30 flex items-center justify-center text-accent mb-6">
                <BookOpen size={20} />
              </div>

              <span className="text-[10px] uppercase font-mono tracking-widest text-accent block mb-2">
                Education & Foundation
              </span>

              <h3 className="text-2xl font-light text-white mb-2">
                {USER.education[0].degree}
              </h3>

              <p className="text-gray-400 font-light text-sm mb-4">
                {USER.education[0].institution}
              </p>

              <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-white/5 border border-white/10 text-xs font-mono text-gray-300 mb-6">
                <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                <span>{USER.education[0].date}</span>
              </div>

              <p className="text-gray-400 font-light text-xs leading-relaxed">
                {USER.education[0].description}
              </p>
            </div>

            <div className="mt-8 pt-4 border-t border-white/5 flex items-center justify-between text-xs font-mono text-gray-500">
              <span>CS Fundamentals</span>
              <span className="text-accent">Data Structures & Web</span>
            </div>
          </motion.div>

          {/* 4 Quick Metric Cards (col-span-12) */}
          <div className="md:col-span-12 grid grid-cols-2 lg:grid-cols-4 gap-4">
            
            <motion.div
              variants={bentoCardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="glass-card p-6 rounded-lg group"
            >
              <div className="flex items-center justify-between mb-4">
                <Code2 size={20} className="text-accent group-hover:scale-110 transition-transform" />
                <span className="text-[9px] font-mono uppercase tracking-wider text-gray-500">Delivered</span>
              </div>
              <div className="text-4xl font-display text-white mb-1">10+</div>
              <div className="text-xs font-light text-gray-300">Projects Built</div>
              <div className="text-[11px] font-mono text-gray-500 mt-1">Full-stack & Frontend</div>
            </motion.div>

            <motion.div
              variants={bentoCardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="glass-card p-6 rounded-lg group"
            >
              <div className="flex items-center justify-between mb-4">
                <Layers size={20} className="text-accent group-hover:scale-110 transition-transform" />
                <span className="text-[9px] font-mono uppercase tracking-wider text-gray-500">Toolbox</span>
              </div>
              <div className="text-4xl font-display text-white mb-1">15+</div>
              <div className="text-xs font-light text-gray-300">Technologies</div>
              <div className="text-[11px] font-mono text-gray-500 mt-1">MERN Stack Ecosystem</div>
            </motion.div>

            <motion.div
              variants={bentoCardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="glass-card p-6 rounded-lg group"
            >
              <div className="flex items-center justify-between mb-4">
                <Cpu size={20} className="text-accent group-hover:scale-110 transition-transform" />
                <span className="text-[9px] font-mono uppercase tracking-wider text-gray-500">Standard</span>
              </div>
              <div className="text-4xl font-display text-white mb-1">100%</div>
              <div className="text-xs font-light text-gray-300">Responsive UI</div>
              <div className="text-[11px] font-mono text-gray-500 mt-1">Mobile & Desktop</div>
            </motion.div>

            <motion.div
              variants={bentoCardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="glass-card p-6 rounded-lg group"
            >
              <div className="flex items-center justify-between mb-4">
                <GitCommit size={20} className="text-accent group-hover:scale-110 transition-transform" />
                <span className="text-[9px] font-mono uppercase tracking-wider text-gray-500">Activity</span>
              </div>
              <div className="text-4xl font-display text-white mb-1">Active</div>
              <div className="text-xs font-light text-gray-300">GitHub Contributions</div>
              <div className="text-[11px] font-mono text-gray-500 mt-1">Daily learning & code</div>
            </motion.div>

          </div>

        </div>

      </div>
    </section>
  );
}
