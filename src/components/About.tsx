import { motion } from 'framer-motion';
import { GraduationCap, Award, MapPin, Target } from 'lucide-react';
import { ABOUT_TEXT, ABOUT_CARDS } from '@/data/portfolio';
import SectionHeading from './SectionHeading';

const ICONS = [GraduationCap, Award, MapPin, Target];

export default function About() {
  return (
    <section id="about" className="relative py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="01 — About"
          title={
            <>
              About <span className="text-gradient-static">Me</span>
            </>
          }
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-5 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3"
          >
            {ABOUT_TEXT.map((p, i) => (
              <p key={i} className="mb-5 text-lg leading-relaxed text-violet-100/80">
                {p}
              </p>
            ))}
          </motion.div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-2">
            {ABOUT_CARDS.map((card, i) => {
              const Icon = ICONS[i];
              return (
                <motion.div
                  key={card.label}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  whileHover={{ y: -6 }}
                  className="glass glow-border group relative overflow-hidden rounded-2xl p-5"
                >
                  <div className="mb-3 inline-flex rounded-xl bg-violet-500/15 p-2.5 text-violet-300 transition-colors group-hover:bg-violet-500/25">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="text-xs uppercase tracking-wider text-violet-200/50">
                    {card.label}
                  </div>
                  <div className="mt-1 font-display text-base font-semibold leading-snug text-white">
                    {card.value}
                  </div>
                  <div className="absolute -right-6 -top-6 h-16 w-16 rounded-full bg-violet-500/10 blur-xl transition-opacity group-hover:opacity-100 opacity-0" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
