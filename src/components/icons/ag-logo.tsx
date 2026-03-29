export function AGLogo({ className = "size-10" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Fire glow background */}
      <defs>
        <linearGradient id="fireGrad" x1="50%" y1="100%" x2="50%" y2="0%">
          <stop offset="0%" stopColor="#ff6b00" />
          <stop offset="40%" stopColor="#ff3d00" />
          <stop offset="70%" stopColor="#ff1744" />
          <stop offset="100%" stopColor="#ffab00" />
        </linearGradient>
        <linearGradient id="letterGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#e0e0e0" />
        </linearGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="3" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Background circle */}
      <circle cx="60" cy="60" r="56" fill="#0a0a0a" stroke="url(#fireGrad)" strokeWidth="2" />

      {/* Fire element in center */}
      <g filter="url(#glow)">
        <path
          d="M60 22C60 22 52 38 52 48C52 52 54 55 56 57C54 52 56 44 60 38C64 44 66 52 64 57C66 55 68 52 68 48C68 38 60 22 60 22Z"
          fill="url(#fireGrad)"
          opacity="0.9"
        />
        <path
          d="M60 30C60 30 55 40 55 46C55 49 57 52 60 52C63 52 65 49 65 46C65 40 60 30 60 30Z"
          fill="#ffab00"
          opacity="0.8"
        />
      </g>

      {/* Letter A */}
      <g>
        <path
          d="M18 92L36 42H44L62 92H54L50 80H30L26 92H18ZM33 73H47L40 52L33 73Z"
          fill="url(#letterGrad)"
          fontWeight="bold"
        />
      </g>

      {/* Letter G */}
      <g>
        <path
          d="M68 67C68 52.5 77.5 42 90 42C97 42 102 45 105 49L99 55C97 52 94 50 90 50C82 50 77 56.5 77 67C77 77.5 82 84 90 84C94 84 97 82.5 99 80V73H89V66H107V84C103 89 97 93 90 93C77.5 93 68 83 68 67Z"
          fill="url(#letterGrad)"
        />
      </g>
    </svg>
  );
}
