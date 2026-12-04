import { motion } from 'motion/react';
import { USER } from '../data';
import { Download, ExternalLink, GraduationCap, Sparkles, Terminal, Wrench } from 'lucide-react';

export default function Resume() {
  return (
    <section id="resume" className="py-24 bg-dark px-6 sm:px-12 md:px-20 lg:px-24 border-b border-thin relative">
      <div className="max-w-6xl mx-auto">

        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-16">
          <div>
            <div className="flex items-center gap-4 mb-3">
              <motion.span
                initial={{ width: 0 }}
                whileInView={{ width: 32 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="h-[1px] bg-accent"
              />
              <span className="text-[11px] uppercase font-mono tracking-widest text-accent">Tech Stack & Timeline</span>
            </div>
            <h2 className="text-[52px] sm:text-[68px] font-display text-white uppercase leading-[0.88]">
              TECHNICAL <br />
              <span className="text-accent">CAPABILITIES</span>
            </h2>
          </div>

          <motion.a
            href="/resume.pdf"
            download="Javed_Alam_Resume.pdf"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-accent text-dark font-mono text-xs uppercase font-semibold rounded-sm shadow-[0_0_20px_rgba(242,125,38,0.3)] hover:brightness-110 transition-all cursor-pointer self-start sm:self-auto"
          >
            <Download size={15} />
            <span>Download Curriculum Vitae</span>
          </motion.a>
        </div>

        {/* Skills & Academic Path Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">

          {/* Left: Categorized Skills Cards (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-2 text-xs font-mono text-gray-400 mb-2">
              <Terminal size={14} className="text-accent" />
              <span>Core Competencies by Domain</span>
            </div>

            {USER.skillCategories.map((cat, catIdx) => (
              <motion.div
                key={cat.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: catIdx * 0.08 }}
                className="glass-card p-6 rounded-lg group"
              >
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-xs uppercase font-mono tracking-[0.2em] text-accent font-semibold">
                    {cat.title}
                  </h4>
                  <span className="text-[10px] font-mono text-gray-500">
                    {cat.skills.length} Technologies
                  </span>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {cat.skills.map((skill) => (
                    <motion.div
                      key={skill.name}
                      whileHover={{ scale: 1.06, y: -2 }}
                      transition={{ type: "spring", stiffness: 300, damping: 15 }}
                      className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-md bg-white/[0.03] border border-white/10 hover:border-accent/40 transition-all cursor-default group/skill"
                      style={{
                        boxShadow: `hover: 0 0 15px ${skill.color}20`
                      }}
                    >
                      <span 
                        className="w-2 h-2 rounded-full shrink-0 transition-all group-hover/skill:scale-125"
                        style={{ backgroundColor: skill.color }}
                      />
                      <span className="text-xs font-mono text-gray-200 group-hover/skill:text-white">
                        {skill.name}
                      </span>
                      <span className="text-[9px] font-mono text-gray-500">
                        {skill.level}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Right: Academic Path & Experience (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-2 text-xs font-mono text-gray-400 mb-2">
              <GraduationCap size={15} className="text-accent" />
              <span>Academic Pathway & Milestones</span>
            </div>

            {/* University Card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="glass-card p-6 sm:p-7 rounded-lg relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-full blur-2xl pointer-events-none" />

              <div className="flex items-center justify-between mb-4">
                <span className="text-[10px] uppercase font-mono tracking-widest text-accent px-2.5 py-1 rounded bg-accent/10 border border-accent/20">
                  {USER.education[0].status}
                </span>
                <span className="text-xs font-mono text-gray-400">
                  {USER.education[0].date}
                </span>
              </div>

              <h4 className="text-2xl font-light text-white mb-2 leading-snug">
                {USER.education[0].degree}
              </h4>

              <p className="text-gray-300 font-light text-sm mb-4">
                {USER.education[0].institution}
              </p>

              <div className="p-4 rounded-md bg-black/40 border border-white/5 text-xs text-gray-400 font-light leading-relaxed">
                {USER.education[0].description}
              </div>
            </motion.div>

            {/* MERN Architecture Proficiency Card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="glass-card p-6 rounded-lg space-y-4"
            >
              <div className="flex items-center gap-2 text-xs uppercase font-mono text-accent">
                <Sparkles size={14} />
                <span>Development Workflow</span>
              </div>

              <div className="space-y-3">
                <div className="p-3 rounded-md bg-white/[0.02] border border-white/5 flex items-center justify-between">
                  <span className="text-xs text-gray-300 font-mono">1. RESTful API Design</span>
                  <span className="text-[10px] font-mono text-accent">Express & Node</span>
                </div>
                <div className="p-3 rounded-md bg-white/[0.02] border border-white/5 flex items-center justify-between">
                  <span className="text-xs text-gray-300 font-mono">2. Component Modularity</span>
                  <span className="text-[10px] font-mono text-accent">React & TypeScript</span>
                </div>
                <div className="p-3 rounded-md bg-white/[0.02] border border-white/5 flex items-center justify-between">
                  <span className="text-xs text-gray-300 font-mono">3. Responsive Utility Styling</span>
                  <span className="text-[10px] font-mono text-accent">Tailwind CSS</span>
                </div>
                <div className="p-3 rounded-md bg-white/[0.02] border border-white/5 flex items-center justify-between">
                  <span className="text-xs text-gray-300 font-mono">4. Version Control & CI/CD</span>
                  <span className="text-[10px] font-mono text-accent">Git & GitHub</span>
                </div>
              </div>
            </motion.div>

          </div>

        </div>

      </div>
    </section>
  );
}
