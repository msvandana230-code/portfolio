interface Props {
  icon: string;
  className?: string;
}

/* Original minimalist SVG illustrations for each project — no copyrighted assets. */
export default function ProjectIllustration({ icon, className = '' }: Props) {
  const common = 'h-full w-full';
  return (
    <svg viewBox="0 0 200 140" className={`${common} ${className}`} aria-hidden="true">
      <defs>
        <linearGradient id={`g-${icon}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#a855f7" />
          <stop offset="100%" stopColor="#6366f1" />
        </linearGradient>
        <linearGradient id={`g2-${icon}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#22d3ee" />
          <stop offset="100%" stopColor="#ec4899" />
        </linearGradient>
      </defs>
      <rect width="200" height="140" fill="#0c0720" />
      <g opacity="0.5">
        {Array.from({ length: 5 }).map((_, r) =>
          Array.from({ length: 8 }).map((_, c) => (
            <rect
              key={`${r}-${c}`}
              x={c * 25}
              y={r * 28}
              width="24"
              height="26"
              fill="none"
              stroke="#a855f7"
              strokeOpacity="0.08"
            />
          )),
        )}
      </g>

      {icon === 'radar' && (
        <g>
          <circle cx="100" cy="70" r="50" fill="none" stroke={`url(#g-${icon})`} strokeWidth="1.5" opacity="0.5" />
          <circle cx="100" cy="70" r="32" fill="none" stroke={`url(#g-${icon})`} strokeWidth="1.5" opacity="0.6" />
          <circle cx="100" cy="70" r="14" fill="none" stroke={`url(#g-${icon})`} strokeWidth="1.5" opacity="0.7" />
          <line x1="100" y1="70" x2="140" y2="40" stroke={`url(#g2-${icon})`} strokeWidth="2">
            <animateTransform attributeName="transform" type="rotate" from="0 100 70" to="360 100 70" dur="6s" repeatCount="indefinite" />
          </line>
          <circle cx="125" cy="55" r="4" fill="#ec4899">
            <animateTransform attributeName="transform" type="rotate" from="0 100 70" to="360 100 70" dur="6s" repeatCount="indefinite" />
          </circle>
          <circle cx="100" cy="70" r="3" fill="#22d3ee" />
        </g>
      )}

      {icon === 'hospital' && (
        <g>
          <rect x="60" y="40" width="80" height="70" rx="4" fill="none" stroke={`url(#g-${icon})`} strokeWidth="2" />
          <rect x="92" y="52" width="16" height="16" rx="2" fill={`url(#g2-${icon})`} />
          <rect x="96" y="56" width="8" height="2" fill="#fff" />
          <rect x="99" y="53" width="2" height="8" fill="#fff" />
          <rect x="70" y="80" width="14" height="14" rx="2" fill="none" stroke={`url(#g-${icon})`} strokeWidth="1.5" />
          <rect x="116" y="80" width="14" height="14" rx="2" fill="none" stroke={`url(#g-${icon})`} strokeWidth="1.5" />
          <rect x="70" y="58" width="14" height="14" rx="2" fill="none" stroke={`url(#g-${icon})`} strokeWidth="1.5" />
          <rect x="116" y="58" width="14" height="14" rx="2" fill="none" stroke={`url(#g-${icon})`} strokeWidth="1.5" />
        </g>
      )}

      {icon === 'calendar' && (
        <g>
          <rect x="55" y="40" width="90" height="70" rx="6" fill="none" stroke={`url(#g-${icon})`} strokeWidth="2" />
          <rect x="55" y="40" width="90" height="20" rx="6" fill={`url(#g2-${icon})`} opacity="0.3" />
          <line x1="75" y1="32" x2="75" y2="48" stroke={`url(#g-${icon})`} strokeWidth="3" strokeLinecap="round" />
          <line x1="125" y1="32" x2="125" y2="48" stroke={`url(#g-${icon})`} strokeWidth="3" strokeLinecap="round" />
          {Array.from({ length: 12 }).map((_, k) => (
            <rect
              key={k}
              x={62 + (k % 6) * 13}
              y={68 + Math.floor(k / 6) * 16}
              width="9"
              height="9"
              rx="2"
              fill={k === 5 ? '#ec4899' : 'none'}
              stroke={`url(#g-${icon})`}
              strokeWidth="1.2"
              opacity={k === 5 ? 1 : 0.5}
            />
          ))}
        </g>
      )}

      {icon === 'check' && (
        <g>
          <rect x="50" y="38" width="100" height="74" rx="6" fill="none" stroke={`url(#g-${icon})`} strokeWidth="2" />
          {Array.from({ length: 4 }).map((_, k) => (
            <g key={k}>
              <rect x="60" y={50 + k * 16} width="80" height="10" rx="3" fill={`url(#g2-${icon})`} opacity={k === 0 ? 0.7 : 0.25} />
              <circle cx="64" cy={55 + k * 16} r="4" fill={k === 0 ? '#22d3ee' : 'none'} stroke={`url(#g-${icon})`} strokeWidth="1.5" />
              {k === 0 && <path d="M62 55 l2 2 l3 -4" stroke="#0c0720" strokeWidth="1.5" fill="none" strokeLinecap="round" />}
            </g>
          ))}
        </g>
      )}

      {icon === 'globe' && (
        <g>
          <circle cx="100" cy="70" r="40" fill="none" stroke={`url(#g-${icon})`} strokeWidth="2" />
          <ellipse cx="100" cy="70" rx="40" ry="16" fill="none" stroke={`url(#g-${icon})`} strokeWidth="1.5" opacity="0.6" />
          <ellipse cx="100" cy="70" rx="16" ry="40" fill="none" stroke={`url(#g-${icon})`} strokeWidth="1.5" opacity="0.6" />
          <ellipse cx="100" cy="70" rx="28" ry="40" fill="none" stroke={`url(#g2-${icon})`} strokeWidth="1.2" opacity="0.5" />
          <circle cx="120" cy="58" r="3" fill="#ec4899" />
          <circle cx="82" cy="82" r="2.5" fill="#22d3ee" />
        </g>
      )}
    </svg>
  );
}
