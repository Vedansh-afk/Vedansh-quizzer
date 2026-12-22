interface VedanshLogoProps {
  size?: number;
  className?: string;
}

/** Custom geometric brand emblem for vedansh quizzerr: open study book forming a crisp rising spark */
export function VedanshLogo({ size = 32, className = '' }: VedanshLogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <defs>
        <linearGradient id="vq-bg" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0284C7" />
          <stop offset="100%" stopColor="#0369A1" />
        </linearGradient>
        <linearGradient id="vq-spark" x1="20" y1="5" x2="20" y2="20" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FDE047" />
          <stop offset="100%" stopColor="#F59E0B" />
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="11" fill="url(#vq-bg)" />
      {/* Open book wings forming a subtle V for Vedansh */}
      <path
        d="M8.5 16.5C12.2 15.8 16.2 16.9 20 19.8C23.8 16.9 27.8 15.8 31.5 16.5V28.5C27.5 27.8 23.8 28.8 20 31.5C16.2 28.8 12.5 27.8 8.5 28.5V16.5Z"
        fill="#FFFFFF"
      />
      <path d="M20 19.8V31.5" stroke="#BAE6FD" strokeWidth="1.6" strokeLinecap="round" />
      {/* Rising spark diamond representing curiosity & quiz mastery */}
      <path
        d="M20 5.5L22.3 10.7L27.5 13L22.3 15.3L20 20.5L17.7 15.3L12.5 13L17.7 10.7L20 5.5Z"
        fill="url(#vq-spark)"
      />
      <circle cx="20" cy="13" r="1.4" fill="#FFFFFF" />
    </svg>
  );
}
