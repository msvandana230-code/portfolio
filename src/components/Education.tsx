import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { EDUCATION } from '@/data/portfolio';
import SectionHeading from './SectionHeading';

export default function Education() {
  return (
    <section id="education" className="relative py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="02 — Education"
          title={
            <>
              Academic <span className="text-gradient-static">Journey</span>
            </>
          }
        />

        <div className="relative mt-16">
          {/* Vertical line */}
          <div className="absolute left-4 top-2 bottom-2 w-px bg-gradient-to-b from-violet-500/60 via-fuchsia-500/40 to-transparent sm:left-1/2" />

          <div className="space-y-12">
            {EDUCATION.map((edu, i) => {
              const left = i % 2 === 0;
              return (
                <motion.div
                  key={edu.degree}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className={`relative flex items-center gap-6 sm:gap-0 ${
                    left ? 'sm:flex-row' : 'sm:flex-row-reverse'
                  }`}
                >
                  {/* Node */}
                  <div className="absolute left-4 z-10 -translate-x-1/2 sm:left-1/2">
                    <motion.span
                      whileInView={{ scale: [0, 1.3, 1] }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: i * 0.1 + 0.2 }}
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-violet-400/40 bg-ink-900 text-violet-300 shadow-glow"
                    >
                      <GraduationCap className="h-4 w-4" />
                    </motion.span>
                  </div>

                  {/* Spacer for desktop alternating */}
                  <div className="hidden sm:block sm:w-1/2" />

                  {/* Card */}
                  <div className={`ml-12 w-full sm:ml-0 sm:w-1/2 ${left ? 'sm:pr-12' : 'sm:pl-12'}`}>
                    <motion.div
                      whileHover={{ y: -5 }}
                      className="glass glow-border group relative overflow-hidden rounded-2xl p-6 transition-shadow hover:shadow-glow"
                    >
                      <div className="mb-2 inline-block rounded-full bg-violet-500/15 px-3 py-1 font-mono text-xs text-violet-200">
                        {edu.period}
                      </div>
                      <h3 className="font-display text-lg font-semibold leading-snug text-white">
                        {edu.degree}
                      </h3>
                      <p className="mt-1 text-sm text-violet-100/70">{edu.school}</p>
                      <div className="mt-3 inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-violet-500/15 to-fuchsia-500/15 px-3 py-1.5 text-sm font-semibold text-fuchsia-200">
                        {edu.score}
                      </div>
                    </motion.div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
