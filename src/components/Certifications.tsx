import { motion } from 'framer-motion';
import { Award, BadgeCheck, Calendar, MapPin } from 'lucide-react';
import { CERTIFICATIONS } from '@/data/portfolio';
import SectionHeading from './SectionHeading';

export default function Certifications() {
  return (
    <section id="certifications" className="relative py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="05 — Certifications"
          title={
            <>
              Certifications & <span className="text-gradient-static">Credentials</span>
            </>
          }
          subtitle="Continuous learning across cloud, security, full-stack, and core engineering."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CERTIFICATIONS.map((cert, i) => (
            <motion.div
              key={cert.title + i}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
              whileHover={{ y: -6 }}
              className="group relative overflow-hidden rounded-2xl glass glow-border p-6 transition-shadow hover:shadow-glow"
            >
              {/* Certificate ribbon top */}
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-violet-500 via-fuchsia-500 to-sky-500 opacity-60" />

              <div className="flex items-start justify-between gap-3">
                <div className="inline-flex rounded-xl bg-violet-500/15 p-2.5 text-violet-300 transition-colors group-hover:bg-violet-500/25">
                  {cert.issuer === 'EduSkills' ? (
                    <BadgeCheck className="h-5 w-5" />
                  ) : (
                    <Award className="h-5 w-5" />
                  )}
                </div>
                {cert.score && (
                  <span className="rounded-full bg-emerald-500/15 px-2.5 py-1 text-[11px] font-semibold text-emerald-300">
                    {cert.score}
                  </span>
                )}
              </div>

              <h3 className="mt-4 font-display text-base font-semibold leading-snug text-white">
                {cert.title}
              </h3>
              <p className="mt-1 text-sm text-violet-200/70">{cert.issuer}</p>

              {cert.meta && (
                <p className="mt-2 flex items-center gap-1.5 text-xs text-violet-100/50">
                  <MapPin className="h-3 w-3" /> {cert.meta}
                </p>
              )}
              {cert.category && (
                <p className="mt-1.5 text-xs font-medium text-fuchsia-300">{cert.category}</p>
              )}
              {cert.date && (
                <p className="mt-2 flex items-center gap-1.5 text-xs text-violet-100/50">
                  <Calendar className="h-3 w-3" /> {cert.date}
                </p>
              )}

              <div className="absolute -right-8 -bottom-8 h-20 w-20 rounded-full bg-fuchsia-500/10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
