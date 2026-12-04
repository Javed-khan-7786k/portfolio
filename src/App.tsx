import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useMotionTemplate, useScroll } from 'motion/react';
import Sidebar from './components/Sidebar';
import Hero from './components/Hero';
import About from './components/About';
import Resume from './components/Resume';
import Portfolio from './components/Portfolio';
import Contact from './components/Contact';

function CustomCursor() {
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfigOuter = { stiffness: 220, damping: 24 };
  const springConfigInner = { stiffness: 850, damping: 35 };

  const outerX = useSpring(cursorX, springConfigOuter);
  const outerY = useSpring(cursorY, springConfigOuter);
  const innerX = useSpring(cursorX, springConfigInner);
  const innerY = useSpring(cursorY, springConfigInner);

  const [hovered, setHovered] = useState(false);
  const [clicked, setClicked] = useState(false);
  const [hidden, setHidden] = useState(true);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      setHidden(false);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      if (
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.closest('a') ||
        target.closest('button') ||
        target.classList.contains('clickable') ||
        target.getAttribute('role') === 'button' ||
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA'
      ) {
        setHovered(true);
      } else {
        setHovered(false);
      }
    };

    const handleMouseDown = () => setClicked(true);
    const handleMouseUp = () => setClicked(false);
    const handleMouseLeave = () => setHidden(true);
    const handleMouseEnter = () => setHidden(false);

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mouseover', handleMouseOver);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mouseover', handleMouseOver);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [cursorX, cursorY]);

  if (hidden) return null;

  return (
    <>
      {/* Outer expanding ring */}
      <motion.div
        className="fixed top-0 left-0 w-10 h-10 rounded-full border border-accent pointer-events-none z-[9999] hidden md:block -ml-5 -mt-5"
        style={{
          x: outerX,
          y: outerY,
          scale: hovered ? 1.5 : 1,
          backgroundColor: hovered ? 'rgba(242, 125, 38, 0.18)' : 'rgba(242, 125, 38, 0)',
        }}
        animate={{
          borderColor: clicked ? '#ffffff' : '#F27D26',
        }}
        transition={{ duration: 0.15 }}
      />
      {/* Inner pinpoint dot */}
      <motion.div
        className="fixed top-0 left-0 w-2 h-2 bg-accent rounded-full pointer-events-none z-[9999] hidden md:block -ml-1 -mt-1 shadow-[0_0_10px_#F27D26]"
        style={{
          x: innerX,
          y: innerY,
          scale: hovered ? 0.5 : 1,
        }}
        animate={{
          backgroundColor: clicked ? '#ffffff' : '#F27D26',
        }}
      />
    </>
  );
}

function AmbientBackground() {
  const mouseX = useMotionValue(typeof window !== 'undefined' ? window.innerWidth / 2 : 0);
  const mouseY = useMotionValue(typeof window !== 'undefined' ? window.innerHeight / 2 : 0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  const spotlightTemplate = useMotionTemplate`radial-gradient(650px circle at ${mouseX}px ${mouseY}px, rgba(242, 125, 38, 0.08), transparent 80%)`;

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Dot matrix grid */}
      <div className="absolute inset-0 bg-dot-grid opacity-35" />

      {/* Dynamic mouse spotlight */}
      <motion.div
        className="absolute inset-0"
        style={{ background: spotlightTemplate }}
      />

      {/* Ambient background glows */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-accent/10 rounded-full blur-[140px] pointer-events-none animate-pulse-subtle" />
      <div className="absolute top-1/2 -right-40 w-96 h-96 bg-orange-600/10 rounded-full blur-[160px] pointer-events-none animate-pulse-subtle" style={{ animationDelay: '2.5s' }} />
      <div className="absolute -bottom-40 left-1/3 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[180px] pointer-events-none" />
    </div>
  );
}

function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      style={{ scaleX: scrollYProgress }}
      className="fixed top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-accent via-orange-400 to-amber-300 origin-left z-[100] shadow-[0_0_12px_rgba(242,125,38,0.8)]"
    />
  );
}

export default function App() {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const sections = ['home', 'about', 'portfolio', 'resume', 'contact'];

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 250;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="flex bg-dark min-h-screen font-sans selection:bg-accent selection:text-white relative">
      <ScrollProgress />
      <CustomCursor />
      <AmbientBackground />
      <Sidebar activeSection={activeSection} />
      <main className="flex-1 pt-14 md:pt-0 md:ml-16 relative flex flex-col overflow-x-hidden z-10">
        <Hero />
        <About />
        <Portfolio />
        <Resume />
        <Contact />
      </main>
    </div>
  );
}
