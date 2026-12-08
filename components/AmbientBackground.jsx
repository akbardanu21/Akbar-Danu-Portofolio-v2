export default function AmbientBackground() {
  return (
    <div className="flowing-wave-container" aria-hidden="true">
      <svg
        className="flowing-waves"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 1440 400"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="ribbon-fill-light" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#C084FC" stopOpacity="0.05" />
            <stop offset="30%" stopColor="#8B5CF6" stopOpacity="0.28" />
            <stop offset="70%" stopColor="#7C3AED" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#A855F7" stopOpacity="0.05" />
          </linearGradient>

          <linearGradient id="ribbon-fill-dark" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#6D28D9" stopOpacity="0.05" />
            <stop offset="35%" stopColor="#8B5CF6" stopOpacity="0.45" />
            <stop offset="65%" stopColor="#A855F7" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#7C3AED" stopOpacity="0.05" />
          </linearGradient>

          <linearGradient id="ribbon-stroke" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#A855F7" stopOpacity="0" />
            <stop offset="25%" stopColor="#C084FC" stopOpacity="0.85" />
            <stop offset="50%" stopColor="#E9D5FF" stopOpacity="1" />
            <stop offset="75%" stopColor="#A855F7" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#7C3AED" stopOpacity="0" />
          </linearGradient>
        </defs>

        <path
          className="wave-ribbon ribbon-1"
          d="M-100,200 C250,110 520,290 860,180 C1120,100 1320,230 1540,170 C1320,255 1120,135 860,215 C520,325 250,145 -100,225 Z"
        />

        <path
          className="wave-ribbon ribbon-2"
          d="M-100,230 C280,290 560,120 900,220 C1160,295 1340,150 1540,210 C1340,170 1160,315 900,240 C560,145 280,315 -100,248 Z"
        />

        <path
          className="wave-wire wire-1"
          fill="none"
          d="M-100,212 C250,125 520,305 860,195 C1120,115 1320,245 1540,185"
        />
        <path
          className="wave-wire wire-2"
          fill="none"
          d="M-100,238 C280,300 560,130 900,230 C1160,305 1340,160 1540,220"
        />
      </svg>
    </div>
  );
}
