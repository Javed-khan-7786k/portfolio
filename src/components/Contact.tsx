import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { USER } from '../data';
import { Check, Copy, ExternalLink, Mail, MapPin, Phone, Send, Sparkles } from 'lucide-react';

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [copiedType, setCopiedType] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleCopy = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    setCopiedType(type);
    setTimeout(() => setCopiedType(null), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);

      // Open mailto as safe fallback in background
      const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
      window.location.href = `mailto:${USER.email}?subject=${subject}&body=${body}`;

      setTimeout(() => {
        setName('');
        setEmail('');
        setMessage('');
        setIsSubmitted(false);
      }, 5000);
    }, 1000);
  };

  return (
    <section id="contact" className="py-24 bg-dark text-white px-6 sm:px-12 md:px-20 lg:px-24 relative overflow-hidden">
      
      {/* Toast Notification for 1-Click Copy */}
      <AnimatePresence>
        {copiedType && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-6 right-6 z-[200] glass-panel px-4 py-3 rounded-lg shadow-2xl border border-accent/40 flex items-center gap-2.5"
          >
            <span className="w-5 h-5 rounded-full bg-accent/20 flex items-center justify-center text-accent">
              <Check size={13} />
            </span>
            <span className="text-xs font-mono text-white">
              {copiedType} copied to clipboard!
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="flex items-center gap-4 mb-16">
          <motion.span 
            initial={{ width: 0 }}
            whileInView={{ width: 32 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="h-[1px] bg-accent"
          />
          <span className="text-[11px] uppercase font-mono tracking-widest text-accent">Initiate Contact</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Direct Info & Quick Copy (5 cols) */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <h2 className="text-[52px] sm:text-[68px] font-display text-white uppercase leading-[0.88] mb-6">
                LET'S BUILD <br />
                <span className="text-accent">SOMETHING GREAT</span>
              </h2>
              <p className="text-gray-300 font-light text-sm sm:text-base leading-relaxed">
                I am currently open to full-time MERN Stack Developer roles, internships, and freelance projects. Reach out via email, phone, or the contact form.
              </p>
            </div>

            {/* Quick Interactive Info Cards */}
            <div className="space-y-4">
              
              {/* Email Card with 1-Click Copy */}
              <div className="glass-card p-4 rounded-lg flex items-center justify-between group">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-9 h-9 rounded-md bg-white/5 border border-white/10 flex items-center justify-center text-accent shrink-0">
                    <Mail size={17} />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[10px] font-mono uppercase tracking-wider text-gray-500">Email Address</div>
                    <a href={`mailto:${USER.email}`} className="text-xs sm:text-sm font-light text-gray-200 hover:text-accent transition-colors truncate block">
                      {USER.email}
                    </a>
                  </div>
                </div>

                <button
                  onClick={() => handleCopy(USER.email, 'Email address')}
                  className="p-2 rounded hover:bg-white/10 text-gray-400 hover:text-white transition-colors cursor-pointer shrink-0 ml-2"
                  title="Copy email to clipboard"
                >
                  <Copy size={15} />
                </button>
              </div>

              {/* Phone Card with 1-Click Copy */}
              <div className="glass-card p-4 rounded-lg flex items-center justify-between group">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-9 h-9 rounded-md bg-white/5 border border-white/10 flex items-center justify-center text-accent shrink-0">
                    <Phone size={17} />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[10px] font-mono uppercase tracking-wider text-gray-500">Phone / WhatsApp</div>
                    <a href={`tel:${USER.phone}`} className="text-xs sm:text-sm font-light text-gray-200 hover:text-accent transition-colors block">
                      {USER.phone}
                    </a>
                  </div>
                </div>

                <button
                  onClick={() => handleCopy(USER.phone, 'Phone number')}
                  className="p-2 rounded hover:bg-white/10 text-gray-400 hover:text-white transition-colors cursor-pointer shrink-0 ml-2"
                  title="Copy phone to clipboard"
                >
                  <Copy size={15} />
                </button>
              </div>

              {/* Location Card */}
              <div className="glass-card p-4 rounded-lg flex items-center gap-3.5">
                <div className="w-9 h-9 rounded-md bg-white/5 border border-white/10 flex items-center justify-center text-accent shrink-0">
                  <MapPin size={17} />
                </div>
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-wider text-gray-500">Location</div>
                  <div className="text-xs sm:text-sm font-light text-gray-200">
                    {USER.location}
                  </div>
                </div>
              </div>

            </div>

            {/* Current Availability Status Tag */}
            <div className="p-4 rounded-lg bg-emerald-950/20 border border-emerald-500/20 flex items-center gap-3">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse shrink-0" />
              <div className="text-xs font-mono text-emerald-300">
                {USER.statusNote}
              </div>
            </div>

          </div>

          {/* Right Column: Modern Contact Form (7 cols) */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-card p-8 sm:p-10 rounded-xl relative overflow-hidden"
            >
              <div className="flex items-center justify-between mb-8">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-accent">Direct Transmission</span>
                  <h3 className="text-2xl font-light text-white mt-1">Send a Message</h3>
                </div>
                <Sparkles size={18} className="text-accent" />
              </div>

              {isSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-12 flex flex-col items-center text-center space-y-4"
                >
                  <div className="w-14 h-14 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                    <Check size={26} />
                  </div>
                  <h4 className="text-xl font-light text-white">Transmission Dispatched</h4>
                  <p className="text-gray-400 text-sm font-light max-w-sm">
                    Thank you! Your inquiry has been initialized. I'll get back to you within 24 hours.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono uppercase tracking-wider text-gray-400">Your Full Name</label>
                    <input 
                      type="text" 
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      placeholder="e.g. Alex Henderson"
                      className="w-full bg-black/40 border border-white/10 rounded-md px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-accent transition-colors font-light"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono uppercase tracking-wider text-gray-400">Your Email Address</label>
                    <input 
                      type="email" 
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      placeholder="e.g. alex@company.com"
                      className="w-full bg-black/40 border border-white/10 rounded-md px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-accent transition-colors font-light"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono uppercase tracking-wider text-gray-400">Project / Inquiry Details</label>
                    <textarea 
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      required
                      placeholder="Tell me about your project, team, or opportunity..."
                      className="w-full bg-black/40 border border-white/10 rounded-md px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-accent transition-colors font-light resize-none"
                    />
                  </div>

                  <button 
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 px-6 rounded-md bg-accent text-dark font-mono text-xs uppercase font-semibold tracking-wider flex items-center justify-center gap-2 hover:brightness-110 shadow-[0_0_20px_rgba(242,125,38,0.3)] transition-all cursor-pointer disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <span className="inline-block animate-pulse">Dispatching...</span>
                    ) : (
                      <>
                        <Send size={15} />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </motion.div>
          </div>

        </div>

        {/* Modern Editorial Footer */}
        <footer className="mt-24 pt-8 border-t border-thin flex flex-col sm:flex-row items-center justify-between gap-6 text-xs font-mono text-gray-500">
          <div className="flex items-center gap-3">
            <span className="text-white font-display text-sm tracking-widest">{USER.name.toUpperCase()}</span>
            <span>•</span>
            <span>2026 EDITION</span>
          </div>

          <div className="flex items-center gap-6 text-gray-400">
            <a 
              href={USER.github} 
              target="_blank" 
              rel="noreferrer"
              className="hover:text-accent transition-colors flex items-center gap-1"
            >
              <span>GitHub</span>
              <ExternalLink size={11} />
            </a>
            <a 
              href={USER.linkedin} 
              target="_blank" 
              rel="noreferrer"
              className="hover:text-accent transition-colors flex items-center gap-1"
            >
              <span>LinkedIn</span>
              <ExternalLink size={11} />
            </a>
            <a 
              href="#home" 
              className="hover:text-accent transition-colors"
            >
              Back to Top ↑
            </a>
          </div>
        </footer>

      </div>
    </section>
  );
}
