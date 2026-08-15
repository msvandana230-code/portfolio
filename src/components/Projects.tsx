import { motion } from 'framer-motion';
import { ArrowUpRight, Star, Sparkles } from 'lucide-react';
import { PROJECTS } from '@/data/portfolio';
import SectionHeading from './SectionHeading';
import ProjectIllustration from './ProjectIllustration';

export default function Projects() {
  const featured = PROJECTS.find((p) => p.featured)!;
  const rest = PROJECTS.filter((p) => !p.featured);

  return (
    <section id="projects" className="relative py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="04 — Projects"
          title={
            <>
              Things I've <span className="text-gradient-static">Built</span>
            </>
          }
          subtitle="A selection of projects spanning computer vision, full-stack web apps, and front-end development."
        />

        {/* Featured project */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="group relative mt-14 overflow-hidden rounded-3xl glass-strong glow-border p-1"
        >
          {/* animated gradient border layer */}
          <div className="absolute inset-0 -z-10 animate-gradient-pan bg-gradient-to-r from-violet-600/30 via-fuchsia-500/20 to-sky-500/30 bg-[length:200%_200%] opacity-60 blur-xl" />
          <div className="grid gap-6 p-6 sm:p-8 md:grid-cols-2 md:items-center">
            <div className="relative overflow-hidden rounded-2xl border border-violet-400/20">
              <div className="aspect-[200/140] w-full">
                <ProjectIllustration
                  icon={featured.icon}
                  className="transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-fuchsia-500/90 px-3 py-1 text-xs font-semibold text-white shadow-glow-pink">
                <Star className="h-3 w-3 fill-white" />
                Featured
              </div>
            </div>

            <div>
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/10 px-3 py-1 font-mono text-xs text-violet-200">
                <Sparkles className="h-3 w-3 text-fuchsia-400" />
                Computer Vision
              </div>
              <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">
                {featured.title}
              </h3>
              <p className="mt-4 text-base leading-relaxed text-violet-100/75">
                {featured.description}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {featured.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-violet-400/25 bg-violet-500/10 px-3 py-1.5 font-mono text-xs text-violet-100"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <div className="mt-6 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-5 py-2.5 text-sm font-semibold text-white opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:shadow-glow">
                View Project <ArrowUpRight className="h-4 w-4" />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Rest of the projects */}
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-2">
          {rest.map((project, i) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: (i % 2) * 0.12 }}
              whileHover={{ y: -8 }}
              className="group relative overflow-hidden rounded-2xl glass glow-border p-6 transition-shadow hover:shadow-glow"
            >
              <div className="relative mb-5 overflow-hidden rounded-xl border border-violet-400/15">
                <div className="aspect-[200/140] w-full">
                  <ProjectIllustration
                    icon={project.icon}
                    className="transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
              </div>

              <h3 className="font-display text-xl font-semibold text-white">{project.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-violet-100/70">{project.description}</p>

              <div className="mt-4 flex flex-wrap gap-2">
                {project.technologies.map((tech, j) => (
                  <motion.span
                    key={tech}
                    initial={{ opacity: 0, y: 6 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: j * 0.05 + 0.1 }}
                    className="rounded-md border border-violet-400/20 bg-violet-500/10 px-2.5 py-1 font-mono text-[11px] text-violet-100 transition-colors group-hover:border-violet-400/40"
                  >
                    {tech}
                  </motion.span>
                ))}
              </div>

              <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-violet-300 opacity-0 transition-all duration-300 group-hover:opacity-100">
                View Project <ArrowUpRight className="h-4 w-4" />
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
