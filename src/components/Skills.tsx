import { motion } from 'framer-motion';
import { SKILLS } from '@/data/portfolio';
import SectionHeading from './SectionHeading';

export default function Skills() {
  return (
    <section id="skills" className="relative py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="03 — Skills"
          title={
            <>
              Technical <span className="text-gradient-static">Arsenal</span>
            </>
          }
          subtitle="A toolkit built across coursework, projects, and self-driven learning — no inflated metrics, just what I work with."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SKILLS.map((group, i) => {
            const Icon = group.icon;
            return (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
                whileHover={{ y: -6 }}
                className="glass glow-border group relative overflow-hidden rounded-2xl p-6 transition-shadow hover:shadow-glow"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`inline-flex rounded-xl bg-gradient-to-br ${group.accent} p-2.5 text-white shadow-lg`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-white">{group.title}</h3>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {group.skills.map((skill, j) => (
                    <motion.span
                      key={skill}
                      initial={{ opacity: 0, scale: 0.85 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: j * 0.05 + 0.1 }}
                      className="rounded-lg border border-violet-400/20 bg-violet-500/10 px-3 py-1.5 font-mono text-xs text-violet-100 transition-colors group-hover:border-violet-400/40 group-hover:bg-violet-500/20"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>

                <div
                  className={`absolute -right-10 -top-10 h-24 w-24 rounded-full bg-gradient-to-br ${group.accent} opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-20`}
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
