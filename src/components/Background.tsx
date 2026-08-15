import { useMemo } from 'react';

const CODE_SYMBOLS = ['{ }', '</>', '()', '=>', '[]', '&&', '||', '++', '#', '01', '10', 'λ'];

interface Particle {
  left: string;
  top: string;
  size: number;
  delay: string;
  duration: string;
  color: string;
}

export default function Background() {
  const particles = useMemo<Particle[]>(() => {
    const colors = ['#a855f7', '#6366f1', '#ec4899', '#3b82f6'];
    return Array.from({ length: 32 }).map((_, i) => ({
      left: `${(i * 37) % 100}%`,
      top: `${(i * 53) % 100}%`,
      size: 1 + (i % 3),
      delay: `${(i % 7) * 0.6}s`,
      duration: `${4 + (i % 5)}s`,
      color: colors[i % colors.length],
    }));
  }, []);

  const symbols = useMemo(
    () =>
      Array.from({ length: 14 }).map((_, i) => ({
        left: `${(i * 29 + 5) % 95}%`,
        top: `${(i * 41 + 8) % 90}%`,
        delay: `${(i % 6) * 0.8}s`,
        duration: `${9 + (i % 6)}s`,
        text: CODE_SYMBOLS[i % CODE_SYMBOLS.length],
      })),
    [],
  );

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Base gradient */}
      <div className="absolute inset-0 bg-ink-950" />

      {/* Grid */}
      <div className="absolute inset-0 grid-bg [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)] opacity-60" />

      {/* Gradient blobs */}
      <div className="absolute -top-32 -left-24 h-[34rem] w-[34rem] rounded-full bg-violet-600/25 blur-[120px] animate-float-slow" />
      <div className="absolute top-1/3 -right-24 h-[30rem] w-[30rem] rounded-full bg-indigo-600/20 blur-[120px] animate-float" />
      <div className="absolute bottom-0 left-1/4 h-[28rem] w-[28rem] rounded-full bg-fuchsia-600/15 blur-[120px] animate-float-slow" />
      <div className="absolute top-1/2 left-1/2 h-[22rem] w-[22rem] rounded-full bg-blue-600/15 blur-[110px] animate-float" />

      {/* Particles */}
      {particles.map((p, i) => (
        <span
          key={i}
          className="absolute rounded-full animate-twinkle"
          style={{
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
            boxShadow: `0 0 ${p.size * 4}px ${p.color}`,
            animationDelay: p.delay,
            animationDuration: p.duration,
          }}
        />
      ))}

      {/* Floating code symbols */}
      {symbols.map((s, i) => (
        <span
          key={`sym-${i}`}
          className="absolute font-mono text-xs text-violet-300/25 animate-float select-none"
          style={{
            left: s.left,
            top: s.top,
            animationDelay: s.delay,
            animationDuration: s.duration,
          }}
        >
          {s.text}
        </span>
      ))}

      {/* Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(7,3,20,0.7)_100%)]" />
    </div>
  );
}
