import { motion } from 'framer-motion';
import { ArrowRight, Download, Linkedin, Sparkles } from 'lucide-react';
import { PROFILE } from '@/data/portfolio';
import DeveloperAvatar from './DeveloperAvatar';

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};
const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' as const } },
};

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen overflow-hidden pt-28 pb-16">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-8">
        {/* Left: text */}
        <motion.div variants={container} initial="hidden" animate="show" className="order-2 lg:order-1">
          <motion.div
            variants={item}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/10 px-4 py-1.5 text-xs font-medium text-violet-200"
          >
            <Sparkles className="h-3.5 w-3.5 text-fuchsia-400" />
            <span>Open to internships & opportunities</span>
          </motion.div>

          <motion.h1
            variants={item}
            className="font-display text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl md:text-6xl"
          >
            Hi, I'm <span className="text-gradient neon-text">Vandana M S</span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-4 font-mono text-sm text-violet-200/80 sm:text-base"
          >
            {PROFILE.role}
          </motion.p>

          <motion.p
            variants={item}
            className="mt-5 max-w-xl text-base leading-relaxed text-violet-100/70"
          >
            {PROFILE.description}
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-6 py-3 text-sm font-semibold text-white transition-all hover:shadow-glow"
            >
              <span className="relative z-10">View My Projects</span>
              <ArrowRight className="relative z-10 h-4 w-4 transition-transform group-hover:translate-x-1" />
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-fuchsia-500 to-violet-500 transition-transform duration-500 group-hover:translate-x-0" />
            </a>

            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 rounded-xl border border-violet-400/30 bg-white/5 px-6 py-3 text-sm font-semibold text-violet-100 backdrop-blur transition-all hover:border-violet-400/60 hover:bg-violet-500/10 hover:shadow-glow"
            >
              <Download className="h-4 w-4" />
              Download Resume
            </a>

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex items-center justify-center rounded-xl border border-sky-400/30 bg-sky-500/10 p-3 text-sky-300 transition-all hover:border-sky-400/60 hover:bg-sky-500/20 hover:shadow-glow-blue"
            >
              <Linkedin className="h-5 w-5" />
            </a>
          </motion.div>

          {/* Stats strip */}
          <motion.div
            variants={item}
            className="mt-10 flex flex-wrap gap-6 border-t border-violet-400/10 pt-6"
          >
            {[
              { value: '8.7', label: 'CGPA' },
              { value: '5+', label: 'Projects' },
              { value: '6+', label: 'Certifications' },
            ].map((s) => (
              <div key={s.label}>
                <div className="font-display text-2xl font-bold text-gradient-static">{s.value}</div>
                <div className="text-xs uppercase tracking-wider text-violet-100/50">{s.label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Right: avatar */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: 'easeOut', delay: 0.2 }}
          className="order-1 lg:order-2"
        >
          <DeveloperAvatar />
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2"
      >
        <div className="flex h-9 w-5 items-start justify-center rounded-full border border-violet-400/30 p-1">
          <motion.span
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="h-1.5 w-1 rounded-full bg-violet-300"
          />
        </div>
      </motion.div>
    </section>
  );
}
