import { motion } from 'framer-motion';

const CODE_CHIPS = [
  { text: '</>', top: '6%', left: '8%', delay: 0 },
  { text: '{ }', top: '14%', left: '86%', delay: 0.6 },
  { text: '=>', top: '46%', left: '94%', delay: 1.1 },
  { text: '01', top: '78%', left: '12%', delay: 0.3 },
  { text: '()', top: '84%', left: '82%', delay: 0.9 },
  { text: '#', top: '38%', left: '2%', delay: 1.4 },
];

export default function DeveloperAvatar() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-md">
      {/* Rotating halo ring */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="h-[92%] w-[92%] rounded-full border border-violet-400/20 animate-spin-slow" />
      </div>
      <div className="absolute inset-0 flex items-center justify-center">
        <div
          className="h-[78%] w-[78%] rounded-full border border-fuchsia-400/15 animate-spin-slow"
          style={{ animationDirection: 'reverse', animationDuration: '18s' }}
        />
      </div>

      {/* Pulse rings */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="h-[70%] w-[70%] rounded-full bg-violet-500/10 animate-pulse-ring" />
      </div>

      {/* Glow */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="h-[68%] w-[68%] rounded-full bg-gradient-to-br from-violet-500/30 via-indigo-500/20 to-fuchsia-500/30 blur-2xl" />
      </div>

      {/* Original anime-inspired developer illustration */}
      <motion.svg
        viewBox="0 0 400 400"
        className="relative z-10 h-full w-full drop-shadow-[0_0_30px_rgba(168,85,247,0.35)]"
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease: 'easeOut' }}
        aria-label="Anime-inspired developer illustration"
      >
        <defs>
          <linearGradient id="hairGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#7c3aed" />
            <stop offset="55%" stopColor="#a855f7" />
            <stop offset="100%" stopColor="#ec4899" />
          </linearGradient>
          <linearGradient id="hairGrad2" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#6366f1" />
            <stop offset="100%" stopColor="#c084fc" />
          </linearGradient>
          <linearGradient id="skinGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fde2d5" />
            <stop offset="100%" stopColor="#f7c9b4" />
          </linearGradient>
          <linearGradient id="hoodGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e1b4b" />
            <stop offset="100%" stopColor="#312e81" />
          </linearGradient>
          <linearGradient id="screenGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#22d3ee" />
            <stop offset="100%" stopColor="#a855f7" />
          </linearGradient>
          <radialGradient id="cheekGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fb7185" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#fb7185" stopOpacity="0" />
          </radialGradient>
          <filter id="soft" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="0.6" />
          </filter>
        </defs>

        {/* Back hair */}
        <path
          d="M120 150 C100 95 150 50 200 50 C250 50 300 95 285 160 C295 200 300 250 295 320 L275 330 C275 270 270 220 250 190 C230 210 170 210 150 190 C130 220 125 270 125 330 L105 320 C100 250 105 200 120 150 Z"
          fill="url(#hairGrad)"
        />

        {/* Hood / jacket */}
        <path
          d="M95 250 C90 200 110 170 140 160 L260 160 C290 170 310 200 305 250 L320 380 L80 380 Z"
          fill="url(#hoodGrad)"
        />
        <path
          d="M150 165 C170 200 230 200 250 165 L255 175 C235 215 165 215 145 175 Z"
          fill="#1e1b4b"
        />
        {/* Hood inner */}
        <path d="M165 158 C185 185 215 185 235 158 C225 175 175 175 165 158 Z" fill="#0c0720" />

        {/* Face */}
        <ellipse cx="200" cy="150" rx="52" ry="58" fill="url(#skinGrad)" filter="url(#soft)" />

        {/* Cheeks */}
        <circle cx="172" cy="168" r="11" fill="url(#cheekGrad)" />
        <circle cx="228" cy="168" r="11" fill="url(#cheekGrad)" />

        {/* Front hair fringe */}
        <path
          d="M148 130 C150 95 180 78 200 78 C220 78 250 95 252 130 C242 112 228 104 214 110 C224 96 210 90 200 96 C208 86 196 84 190 92 C196 84 182 84 180 94 C188 86 174 88 172 100 C162 106 152 116 148 130 Z"
          fill="url(#hairGrad2)"
        />
        <path
          d="M150 132 C160 120 175 118 186 126 C176 122 164 124 156 134 Z"
          fill="url(#hairGrad)"
        />
        {/* Side hair strands */}
        <path
          d="M148 132 C140 160 142 195 150 215 C146 190 150 160 156 138 Z"
          fill="url(#hairGrad)"
        />
        <path
          d="M252 132 C260 160 258 195 250 215 C254 190 250 160 244 138 Z"
          fill="url(#hairGrad)"
        />

        {/* Eyes - anime style */}
        <g>
          <ellipse cx="178" cy="152" rx="9" ry="12" fill="#1e1b4b" />
          <ellipse cx="222" cy="152" rx="9" ry="12" fill="#1e1b4b" />
          <ellipse cx="178" cy="150" rx="7" ry="10" fill="#a855f7" />
          <ellipse cx="222" cy="150" rx="7" ry="10" fill="#a855f7" />
          <circle cx="178" cy="149" r="3.5" fill="#3b1d6e" />
          <circle cx="222" cy="149" r="3.5" fill="#3b1d6e" />
          <circle cx="176" cy="146" r="2.2" fill="#fff" />
          <circle cx="220" cy="146" r="2.2" fill="#fff" />
          <circle cx="180" cy="153" r="1" fill="#fff" opacity="0.7" />
          <circle cx="224" cy="153" r="1" fill="#fff" opacity="0.7" />
        </g>
        {/* Eyebrows */}
        <path d="M168 138 Q178 134 188 138" stroke="#6d28d9" strokeWidth="2.4" fill="none" strokeLinecap="round" />
        <path d="M212 138 Q222 134 232 138" stroke="#6d28d9" strokeWidth="2.4" fill="none" strokeLinecap="round" />

        {/* Nose */}
        <path d="M200 162 Q202 170 199 174" stroke="#e8a98c" strokeWidth="1.6" fill="none" strokeLinecap="round" />

        {/* Mouth - soft smile */}
        <path d="M190 184 Q200 192 210 184" stroke="#db6b7a" strokeWidth="2.2" fill="none" strokeLinecap="round" />

        {/* Earrings - glowing */}
        <circle cx="148" cy="172" r="2.5" fill="#22d3ee">
          <animate attributeName="opacity" values="0.4;1;0.4" dur="2.5s" repeatCount="indefinite" />
        </circle>
        <circle cx="252" cy="172" r="2.5" fill="#22d3ee">
          <animate attributeName="opacity" values="1;0.4;1" dur="2.5s" repeatCount="indefinite" />
        </circle>

        {/* Laptop in front */}
        <g>
          <rect x="150" y="250" width="100" height="64" rx="6" fill="#0c0720" stroke="#a855f7" strokeWidth="1.5" />
          <rect x="156" y="256" width="88" height="48" rx="3" fill="url(#screenGrad)" opacity="0.9" />
          {/* code lines on screen */}
          <rect x="162" y="263" width="40" height="3" rx="1.5" fill="#fff" opacity="0.85" />
          <rect x="206" y="263" width="20" height="3" rx="1.5" fill="#fff" opacity="0.6" />
          <rect x="170" y="272" width="30" height="3" rx="1.5" fill="#fff" opacity="0.7" />
          <rect x="204" y="272" width="34" height="3" rx="1.5" fill="#fff" opacity="0.5" />
          <rect x="162" y="281" width="50" height="3" rx="1.5" fill="#fff" opacity="0.8" />
          <rect x="216" y="281" width="22" height="3" rx="1.5" fill="#fff" opacity="0.6" />
          <rect x="170" y="290" width="26" height="3" rx="1.5" fill="#fff" opacity="0.5" />
          <rect x="200" y="290" width="38" height="3" rx="1.5" fill="#fff" opacity="0.7" />
          {/* laptop base */}
          <path d="M140 314 L260 314 L268 326 L132 326 Z" fill="#1e1b4b" stroke="#a855f7" strokeWidth="1.2" />
          <rect x="188" y="316" width="24" height="3" rx="1.5" fill="#a855f7" opacity="0.6" />
        </g>

        {/* Hands on keyboard */}
        <ellipse cx="160" cy="322" rx="12" ry="7" fill="url(#skinGrad)" />
        <ellipse cx="240" cy="322" rx="12" ry="7" fill="url(#skinGrad)" />

        {/* Glowing accent dot on hoodie */}
        <circle cx="200" cy="220" r="3" fill="#22d3ee">
          <animate attributeName="opacity" values="0.4;1;0.4" dur="3s" repeatCount="indefinite" />
        </circle>
      </motion.svg>

      {/* Floating code chips */}
      {CODE_CHIPS.map((chip, i) => (
        <motion.div
          key={i}
          className="absolute font-mono text-sm font-medium text-violet-200/70 glass rounded-lg px-2.5 py-1 glow-border"
          style={{ top: chip.top, left: chip.left }}
          animate={{ y: [0, -14, 0] }}
          transition={{
            duration: 5 + i,
            delay: chip.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          {chip.text}
        </motion.div>
      ))}
    </div>
  );
}
