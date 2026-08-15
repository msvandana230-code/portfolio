import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Phone,
  Mail,
  MapPin,
  Linkedin,
  Send,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { PROFILE } from '@/data/portfolio';
import SectionHeading from './SectionHeading';

type Status = 'idle' | 'sending' | 'success' | 'error';

export default function Contact() {
  const [status, setStatus] = useState<Status>('idle');
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      setStatus('error');
      return;
    }
    setStatus('sending');
    // Open the user's mail client with a pre-filled message (no backend needed).
    const subject = encodeURIComponent(`Portfolio message from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    setTimeout(() => {
      window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
      setStatus('success');
    }, 600);
  };

  const contactItems = [
    { icon: Phone, label: 'Phone', value: PROFILE.phone, href: `tel:${PROFILE.phone}` },
    { icon: Mail, label: 'Email', value: PROFILE.email, href: `mailto:${PROFILE.email}` },
    { icon: MapPin, label: 'Location', value: PROFILE.location },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: 'vandana-m-s-3a09a2385',
      href: PROFILE.linkedin,
    },
  ];

  return (
    <section id="contact" className="relative py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="07 — Contact"
          title={
            <>
              Let's Build Something <span className="text-gradient-static">Amazing</span>
            </>
          }
          subtitle="I'm always interested in learning, building, and exploring new opportunities in technology."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            {contactItems.map((item, i) => {
              const Icon = item.icon;
              const content = (
                <motion.div
                  whileHover={{ x: 6 }}
                  className="group flex items-center gap-4 rounded-2xl glass glow-border p-5 transition-shadow hover:shadow-glow"
                >
                  <div className="inline-flex rounded-xl bg-violet-500/15 p-3 text-violet-300 transition-colors group-hover:bg-violet-500/25">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs uppercase tracking-wider text-violet-200/50">
                      {item.label}
                    </div>
                    <div className="truncate font-medium text-white">{item.value}</div>
                  </div>
                </motion.div>
              );
              return item.href ? (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith('http') ? '_blank' : undefined}
                  rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                >
                  {content}
                </a>
              ) : (
                <div key={item.label}>{content}</div>
              );
            })}
          </motion.div>

          {/* Form */}
          <motion.form
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
            onSubmit={handleSubmit}
            className="glass-strong glow-border space-y-5 rounded-2xl p-6 sm:p-8"
          >
            <div>
              <label htmlFor="name" className="mb-2 block text-sm font-medium text-violet-100">
                Name
              </label>
              <input
                id="name"
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Your name"
                className="w-full rounded-xl border border-violet-400/20 bg-ink-900/60 px-4 py-3 text-sm text-white placeholder:text-violet-200/40 transition-colors focus:border-violet-400/60 focus:outline-none focus:ring-2 focus:ring-violet-500/30"
              />
            </div>
            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-medium text-violet-100">
                Email
              </label>
              <input
                id="email"
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@example.com"
                className="w-full rounded-xl border border-violet-400/20 bg-ink-900/60 px-4 py-3 text-sm text-white placeholder:text-violet-200/40 transition-colors focus:border-violet-400/60 focus:outline-none focus:ring-2 focus:ring-violet-500/30"
              />
            </div>
            <div>
              <label htmlFor="message" className="mb-2 block text-sm font-medium text-violet-100">
                Message
              </label>
              <textarea
                id="message"
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell me about the opportunity or idea..."
                className="w-full resize-none rounded-xl border border-violet-400/20 bg-ink-900/60 px-4 py-3 text-sm text-white placeholder:text-violet-200/40 transition-colors focus:border-violet-400/60 focus:outline-none focus:ring-2 focus:ring-violet-500/30"
              />
            </div>

            <button
              type="submit"
              disabled={status === 'sending'}
              className="group relative inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-6 py-3.5 text-sm font-semibold text-white transition-all hover:shadow-glow disabled:opacity-60"
            >
              <span className="relative z-10">
                {status === 'sending' ? 'Sending...' : 'Send Message'}
              </span>
              {status !== 'sending' && <Send className="relative z-10 h-4 w-4 transition-transform group-hover:translate-x-1" />}
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-fuchsia-500 to-violet-500 transition-transform duration-500 group-hover:translate-x-0" />
            </button>

            {status === 'success' && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-2 rounded-xl border border-emerald-400/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300"
              >
                <CheckCircle2 className="h-4 w-4" /> Your mail app should have opened with the message ready to send.
              </motion.div>
            )}
            {status === 'error' && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-2 rounded-xl border border-rose-400/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-300"
              >
                <AlertCircle className="h-4 w-4" /> Please fill in all fields before sending.
              </motion.div>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
}
