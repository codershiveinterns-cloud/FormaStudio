export function FormaLogo({ dark = false }) {
  return (
    <div className="flex items-center gap-2.5 select-none">
      <div
        className={`flex h-10 w-10 items-center justify-center rounded-xl shadow-sm ${
          dark
            ? 'bg-slate-900 ring-1 ring-white/15'
            : 'bg-[#0B1220] ring-1 ring-slate-900/10'
        }`}
      >
        <svg viewBox="0 0 36 36" className="h-6 w-6" aria-hidden="true">
          <path
            d="M18 4.5L30 11.4V24.6L18 31.5L6 24.6V11.4L18 4.5Z"
            fill="#0F172A"
            stroke="#60A5FA"
            strokeWidth="2"
          />
          <path d="M18 4.5V18L30 11.4L18 4.5Z" fill="#3B82F6" />
          <path d="M18 18V31.5L6 24.6V11.4L18 18Z" fill="#38BDF8" fillOpacity="0.9" />
          <path d="M18 18L30 11.4V24.6L18 31.5V18Z" fill="#1D4ED8" />
        </svg>
      </div>
      <div className="flex flex-col leading-none">
        <span
          className={`font-display text-[17px] font-extrabold tracking-tight ${
            dark ? 'text-white' : 'text-slate-950'
          }`}
        >
          FormaStudio
        </span>
        <span
          className={`mt-1 text-[9.5px] font-semibold tracking-[0.18em] uppercase ${
            dark ? 'text-slate-400' : 'text-slate-500'
          }`}
        >
          Graphic Design Studio
        </span>
      </div>
    </div>
  );
}

/**
 * Crisp bespoke vector artwork representing luxury minimalist packaging design
 */
export function PackagingMockupArt() {
  return (
    <svg
      viewBox="0 0 640 480"
      className="h-full w-full object-cover"
      role="img"
      aria-label="Solis Botanical minimalist packaging boxes and apothecary bottle design"
    >
      <defs>
        <linearGradient id="pkgBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#EFF4FB" />
          <stop offset="100%" stopColor="#DCE6F5" />
        </linearGradient>
        <linearGradient id="boxFront" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#F1F5F9" />
        </linearGradient>
        <linearGradient id="boxSide" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1D4ED8" />
          <stop offset="100%" stopColor="#1E3A8A" />
        </linearGradient>
        <linearGradient id="pedestal" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E2E8F0" />
          <stop offset="100%" stopColor="#CBD5E1" />
        </linearGradient>
      </defs>

      <rect width="640" height="480" fill="url(#pkgBg)" />
      {/* Soft architectural shadows */}
      <ellipse cx="320" cy="392" rx="220" ry="26" fill="#0F172A" fillOpacity="0.1" />
      <rect x="85" y="370" width="470" height="22" rx="4" fill="url(#pedestal)" />

      {/* Tall white packaging box */}
      <g transform="translate(155, 112)">
        <polygon points="0,0 140,0 140,260 0,260" fill="url(#boxFront)" stroke="#CBD5E1" strokeWidth="1" />
        <polygon points="140,0 185,18 185,244 140,260" fill="url(#boxSide)" />
        <rect x="26" y="34" width="88" height="2" fill="#0F172A" />
        <text x="70" y="64" textAnchor="middle" fill="#0F172A" fontSize="19" fontWeight="800" letterSpacing="4" fontFamily="Plus Jakarta Sans, sans-serif">
          SOLIS
        </text>
        <text x="70" y="82" textAnchor="middle" fill="#64748B" fontSize="8" fontWeight="600" letterSpacing="2.5" fontFamily="Inter, sans-serif">
          BOTANICAL NO. 04
        </text>
        <circle cx="70" cy="148" r="34" fill="#1D4ED8" />
        <circle cx="84" cy="134" r="14" fill="#93C5FD" />
        <path d="M40 198 H100" stroke="#0F172A" strokeWidth="1.5" />
        <text x="70" y="218" textAnchor="middle" fill="#334155" fontSize="8.5" fontWeight="600" letterSpacing="1.5" fontFamily="Inter, sans-serif">
          PURE SERUM · 50ML
        </text>
        <rect x="26" y="232" width="88" height="8" rx="1" fill="#E2E8F0" />
      </g>

      {/* Deep navy cylindrical canister */}
      <g transform="translate(365, 178)">
        <rect x="0" y="18" width="110" height="174" rx="4" fill="#0F172A" />
        <ellipse cx="55" cy="18" rx="55" ry="12" fill="#1E293B" />
        <ellipse cx="55" cy="192" rx="55" ry="10" fill="#0B1220" />
        {/* Wrap label */}
        <rect x="0" y="66" width="110" height="82" fill="#F8FAFC" />
        <rect x="0" y="66" width="18" height="82" fill="#2563EB" />
        <text x="64" y="96" textAnchor="middle" fill="#0F172A" fontSize="13" fontWeight="800" letterSpacing="3" fontFamily="Plus Jakarta Sans, sans-serif">
          SOLIS
        </text>
        <line x1="34" y1="106" x2="94" y2="106" stroke="#CBD5E1" strokeWidth="1" />
        <text x="64" y="122" textAnchor="middle" fill="#475569" fontSize="7.5" fontWeight="600" letterSpacing="1.4" fontFamily="Inter, sans-serif">
          CLAY BALM · 100G
        </text>
        <circle cx="64" cy="136" r="5" fill="#1D4ED8" />
      </g>

      {/* Small glass dropper card accent */}
      <g transform="translate(310, 250)">
        <rect x="0" y="0" width="76" height="122" rx="10" fill="#2563EB" fillOpacity="0.94" />
        <rect x="14" y="20" width="48" height="82" rx="3" fill="#FFFFFF" />
        <circle cx="38" cy="48" r="11" fill="#0F172A" />
        <path d="M27 60 A11 11 0 0 1 49 60 Z" fill="#60A5FA" />
        <rect x="22" y="74" width="32" height="3" fill="#0F172A" />
        <rect x="26" y="82" width="24" height="2" fill="#94A3B8" />
      </g>

      {/* Top right swatch chip */}
      <g transform="translate(495, 58)">
        <rect x="0" y="0" width="88" height="62" rx="6" fill="#FFFFFF" stroke="#CBD5E1" />
        <rect x="8" y="8" width="20" height="32" rx="2" fill="#0F172A" />
        <rect x="34" y="8" width="20" height="32" rx="2" fill="#1D4ED8" />
        <rect x="60" y="8" width="20" height="32" rx="2" fill="#93C5FD" />
        <text x="44" y="53" textAnchor="middle" fill="#64748B" fontSize="7" fontWeight="700" letterSpacing="1" fontFamily="Inter, sans-serif">
          PMS 2728 C
        </text>
      </g>
    </svg>
  );
}

/**
 * Crisp gallery trio of Swiss-style geometric graphic design exhibition posters
 */
export function PosterTrioArt() {
  return (
    <svg
      viewBox="0 0 640 480"
      className="h-full w-full object-cover"
      role="img"
      aria-label="Three Swiss-style geometric graphic design exhibition posters"
    >
      <rect width="640" height="480" fill="#EDF2F7" />
      {/* Subtle wall gradient */}
      <rect width="640" height="370" fill="#F8FAFC" fillOpacity="0.6" />
      <rect y="370" width="640" height="110" fill="#E2E8F0" fillOpacity="0.5" />

      {/* Poster 1 */}
      <g transform="translate(56, 86)">
        <rect x="6" y="10" width="156" height="228" fill="#0F172A" fillOpacity="0.12" />
        <rect width="156" height="228" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1" />
        <rect x="14" y="14" width="128" height="128" fill="#1D4ED8" />
        <circle cx="78" cy="78" r="46" fill="#FFFFFF" />
        <path d="M78 32 A46 46 0 0 1 124 78 L78 78 Z" fill="#0F172A" />
        <text x="14" y="166" fill="#0F172A" fontSize="14" fontWeight="800" letterSpacing="1" fontFamily="Plus Jakarta Sans, sans-serif">
          FORM 01
        </text>
        <text x="14" y="182" fill="#64748B" fontSize="7.5" fontWeight="600" letterSpacing="1.6" fontFamily="Inter, sans-serif">
          VISUAL TRIENNIAL
        </text>
        <line x1="14" y1="196" x2="142" y2="196" stroke="#0F172A" strokeWidth="1" />
        <text x="14" y="212" fill="#475569" fontSize="7" fontFamily="Inter, sans-serif">
          EXHIBITION · PRINT SERIES
        </text>
      </g>

      {/* Poster 2 (Center Royal Blue Hero) */}
      <g transform="translate(242, 66)">
        <rect x="6" y="10" width="156" height="228" fill="#0F172A" fillOpacity="0.15" />
        <rect width="156" height="228" fill="#0F172A" />
        <rect x="16" y="16" width="60" height="60" fill="#2563EB" />
        <circle cx="110" cy="46" r="30" fill="#93C5FD" />
        <rect x="16" y="88" width="124" height="58" fill="#1D4ED8" />
        <circle cx="48" cy="117" r="20" fill="#FFFFFF" />
        <rect x="82" y="99" width="44" height="36" fill="#0F172A" />
        <text x="16" y="170" fill="#FFFFFF" fontSize="15" fontWeight="800" letterSpacing="1" fontFamily="Plus Jakarta Sans, sans-serif">
          RHYTHM
        </text>
        <text x="16" y="186" fill="#93C5FD" fontSize="7.5" fontWeight="600" letterSpacing="1.8" fontFamily="Inter, sans-serif">
          SWISS GRID POSTER
        </text>
        <line x1="16" y1="198" x2="140" y2="198" stroke="#334155" strokeWidth="1" />
        <text x="16" y="214" fill="#CBD5E1" fontSize="7" fontFamily="Inter, sans-serif">
          A1 SCREENPRINT EDITION
        </text>
      </g>

      {/* Poster 3 */}
      <g transform="translate(428, 86)">
        <rect x="6" y="10" width="156" height="228" fill="#0F172A" fillOpacity="0.12" />
        <rect width="156" height="228" fill="#1D4ED8" />
        <rect x="14" y="14" width="128" height="128" fill="#FFFFFF" />
        <path d="M14 14 L142 142" stroke="#1D4ED8" strokeWidth="12" />
        <circle cx="46" cy="108" r="22" fill="#0F172A" />
        <rect x="86" y="28" width="40" height="40" fill="#60A5FA" />
        <text x="14" y="166" fill="#FFFFFF" fontSize="14" fontWeight="800" letterSpacing="1" fontFamily="Plus Jakarta Sans, sans-serif">
          GRID 03
        </text>
        <text x="14" y="182" fill="#DBEAFE" fontSize="7.5" fontWeight="600" letterSpacing="1.6" fontFamily="Inter, sans-serif">
          TYPOGRAPHY LAB
        </text>
        <line x1="14" y1="196" x2="142" y2="196" stroke="#93C5FD" strokeWidth="1" />
        <text x="14" y="212" fill="#EFF6FF" fontSize="7" fontFamily="Inter, sans-serif">
          LIMITED ARCHIVAL RUN
        </text>
      </g>
    </svg>
  );
}
