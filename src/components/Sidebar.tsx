import { motion } from 'motion/react';
import { Github, Linkedin, Mail } from 'lucide-react';
import { USER } from '../data';

interface SidebarProps {
  activeSection?: string;
}

export default function Sidebar({ activeSection = 'home' }: SidebarProps) {
  const navItems = [
    { id: 'home', name: 'HOME', href: '#home' },
    { id: 'about', name: 'ABOUT', href: '#about' },
    { id: 'portfolio', name: 'PROJECTS', href: '#portfolio' },
    { id: 'resume', name: 'SKILLS', href: '#resume' },
    { id: 'contact', name: 'CONTACT', href: '#contact' },
  ];

  return (
    <>
      {/* Mobile Top Header */}
      <header className="fixed top-0 left-0 right-0 h-14 flex md:hidden items-center justify-between px-5 bg-dark/95 backdrop-blur-md border-b border-thin z-50">
        <a href="#home" className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-accent animate-pulse"></span>
          <span className="text-xs font-display tracking-widest text-white uppercase select-none">
            {USER.name}
          </span>
        </a>

        <div className="flex items-center gap-4 text-white">
          <motion.a
            href={USER.linkedin}
            target="_blank"
            rel="noreferrer"
            whileTap={{ scale: 0.9 }}
            className="p-1.5 rounded-full hover:bg-white/5 text-gray-300 hover:text-accent transition-colors"
            aria-label="LinkedIn"
          >
            <Linkedin size={17} />
          </motion.a>
          <motion.a
            href={USER.github}
            target="_blank"
            rel="noreferrer"
            whileTap={{ scale: 0.9 }}
            className="p-1.5 rounded-full hover:bg-white/5 text-gray-300 hover:text-accent transition-colors"
            aria-label="GitHub"
          >
            <Github size={17} />
          </motion.a>
          <motion.a
            href={`mailto:${USER.email}`}
            whileTap={{ scale: 0.9 }}
            className="p-1.5 rounded-full hover:bg-white/5 text-gray-300 hover:text-accent transition-colors"
            aria-label="Email"
          >
            <Mail size={17} />
          </motion.a>
        </div>
      </header>

      {/* Desktop Left Sidebar */}
      <aside className="fixed left-0 top-0 h-screen w-16 md:flex flex-col hidden z-50 border-r border-thin bg-dark/90 backdrop-blur-xl py-8 items-center justify-between">
        {/* Top brand icon */}
        <a href="#home" className="flex flex-col items-center gap-1 group">
          <div className="w-8 h-8 rounded-md bg-white/5 border border-thin flex items-center justify-center group-hover:border-accent transition-colors">
            <span className="text-accent font-display text-sm">JA</span>
          </div>
          <span className="text-[8px] uppercase tracking-tighter text-gray-500 font-mono">v2.0</span>
        </a>

        {/* Center Navigation with Active Indicator */}
        <nav className="flex flex-col items-center gap-6 my-auto relative">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                className="relative py-2 px-1 group flex items-center justify-center"
              >
                {/* Active indicator dot */}
                {isActive && (
                  <motion.span
                    layoutId="activeNavIndicator"
                    className="absolute -left-3 w-1.5 h-6 bg-accent rounded-r-full shadow-[0_0_10px_#F27D26]"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <span
                  className={`vertical-text text-[10px] tracking-[0.25em] uppercase font-medium transition-all duration-300 select-none ${isActive
                      ? 'text-accent opacity-100 font-semibold'
                      : 'text-gray-400 opacity-60 group-hover:opacity-100 group-hover:text-white'
                    }`}
                >
                  {item.name}
                </span>
              </a>
            );
          })}
        </nav>

        {/* Bottom Social Icons */}
        <div className="flex flex-col gap-4 items-center text-gray-400">
          <motion.a
            href={USER.linkedin}
            target="_blank"
            rel="noreferrer"
            whileHover={{ scale: 1.2, color: '#F27D26', y: -2 }}
            transition={{ type: 'spring', stiffness: 300, damping: 15 }}
            className="hover:text-accent transition-colors cursor-pointer p-1"
            title="LinkedIn Profile"
          >
            <Linkedin size={18} />
          </motion.a>
          <motion.a
            href={USER.github}
            target="_blank"
            rel="noreferrer"
            whileHover={{ scale: 1.2, color: '#F27D26', y: -2 }}
            transition={{ type: 'spring', stiffness: 300, damping: 15 }}
            className="hover:text-accent transition-colors cursor-pointer p-1"
            title="GitHub Repositories"
          >
            <Github size={18} />
          </motion.a>
          <motion.a
            href={`mailto:${USER.email}`}
            whileHover={{ scale: 1.2, color: '#F27D26', y: -2 }}
            transition={{ type: 'spring', stiffness: 300, damping: 15 }}
            className="hover:text-accent transition-colors cursor-pointer p-1"
            title="Send Email"
          >
            <Mail size={18} />
          </motion.a>
        </div>
      </aside>
    </>
  );
}
