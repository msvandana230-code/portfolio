import { motion } from 'framer-motion';
import { Trophy, Code2, Puzzle, Globe, BookOpen, type LucideIcon } from 'lucide-react';
import { ACHIEVEMENTS, INTERESTS } from '@/data/portfolio';
import SectionHeading from './SectionHeading';

const INTEREST_ICARDS: { icon: LucideIcon; accent: string }[] = [
  { icon: Code2, accent: 'from-violet-500 to-fuchsia-500' },
  { icon: Puzzle, accent: 'from-sky-500 to-indigo-500' },
  { icon: Globe, accent: 'from-emerald-500 to-teal-500' },
  { icon: BookOpen, accent: 'from-rose-500 to-pink-500' },
];

export default function Achievements() {
  return (
    <section id="achievements" className="relative py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="06 — Highlights"
          title={
            <>
              Achievements & <span className="text-gradient-static">Interests</span>
            </>
          }
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-2 lg:gap-12">
          {/* Achievements */}
          <div>
            <h3 className="mb-5 font-display text-lg font-semibold text-violet-100">Achievements</h3>
            <div className="space-y-5">
              {ACHIEVEMENTS.map((a, i) => (
                <motion.div
                  key={a.title}
                  initial={{ opacity: 0, x: -24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  whileHover={{ x: 6 }}
                  className="group flex gap-4 rounded-2xl glass glow-border p-5 transition-shadow hover:shadow-glow"
                >
                  <div className="inline-flex shrink-0 rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 p-3 text-white shadow-lg">
                    <Trophy className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-display text-base font-semibold text-white">{a.title}</h4>
                    <p className="mt-1 text-sm leading-relaxed text-violet-100/70">{a.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Interests */}
          <div>
            <h3 className="mb-5 font-display text-lg font-semibold text-violet-100">Interests</h3>
            <div className="grid grid-cols-2 gap-4">
              {INTERESTS.map((interest, i) => {
                const { icon: Icon, accent } = INTEREST_ICARDS[i];
                return (
                  <motion.div
                    key={interest}
                    initial={{ opacity: 0, y: 22 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ duration: 0.45, delay: i * 0.08 }}
                    whileHover={{ y: -6 }}
                    className="group relative overflow-hidden rounded-2xl glass glow-border p-5 text-center transition-shadow hover:shadow-glow"
                  >
                    <div
                      className={`mx-auto mb-3 inline-flex rounded-2xl bg-gradient-to-br ${accent} p-3 text-white shadow-lg transition-transform group-hover:scale-110`}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                    <div className="font-display text-sm font-semibold text-white">{interest}</div>
                    <div
                      className={`absolute -bottom-6 left-1/2 h-12 w-12 -translate-x-1/2 rounded-full bg-gradient-to-br ${accent} opacity-0 blur-xl transition-opacity group-hover:opacity-30`}
                    />
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
