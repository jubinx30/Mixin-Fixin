/** Delicate olive-sage botanical sprig used in headers and profile accents. */
export function BotanicalSprig({ flip = false, className = '', style = {} }) {
  return (
    <svg
      viewBox="0 0 80 64"
      fill="none"
      className={className}
      style={{
        transform: flip ? 'scaleX(-1)' : undefined,
        pointerEvents: 'none',
        ...style,
      }}
      aria-hidden="true"
    >
      <path
        d="M8 54C22 44 42 30 68 10"
        stroke="#7D8C63"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.7"
      />
      <path
        d="M24 43C18 35 16 26 22 20C28 24 29 34 24 43Z"
        fill="#A4B28B"
        fillOpacity="0.45"
        stroke="#7D8C63"
        strokeWidth="1"
      />
      <path
        d="M39 33C33 25 32 16 38 10C44 14 45 24 39 33Z"
        fill="#A4B28B"
        fillOpacity="0.45"
        stroke="#7D8C63"
        strokeWidth="1"
      />
      <path
        d="M32 39C40 42 48 40 53 34C46 31 38 33 32 39Z"
        fill="#B9C4A4"
        fillOpacity="0.5"
        stroke="#7D8C63"
        strokeWidth="1"
      />
      <path
        d="M49 25C57 27 65 25 70 18C63 16 55 18 49 25Z"
        fill="#B9C4A4"
        fillOpacity="0.5"
        stroke="#7D8C63"
        strokeWidth="1"
      />
      <circle cx="68" cy="10" r="2.5" fill="#D4A6A1" fillOpacity="0.7" />
      <circle cx="15" cy="49" r="2" fill="#D4A6A1" fillOpacity="0.6" />
    </svg>
  );
}

/** Soft rose & eucalyptus floral cluster for bottom-right corners and confirmation views. */
export function FloralBouquet({ className = '', style = {} }) {
  return (
    <svg
      viewBox="0 0 220 120"
      fill="none"
      className={className}
      style={{ pointerEvents: 'none', ...style }}
      aria-hidden="true"
    >
      {/* Eucalyptus leaves */}
      <ellipse cx="42" cy="82" rx="22" ry="10" transform="rotate(-24 42 82)" fill="#9EB084" fillOpacity="0.55" />
      <ellipse cx="176" cy="80" rx="24" ry="10" transform="rotate(22 176 80)" fill="#9EB084" fillOpacity="0.55" />
      <ellipse cx="75" cy="60" rx="18" ry="8" transform="rotate(-35 75 60)" fill="#B8C7A2" fillOpacity="0.6" />
      <ellipse cx="145" cy="58" rx="18" ry="8" transform="rotate(32 145 58)" fill="#B8C7A2" fillOpacity="0.6" />
      {/* Blush & cream garden roses */}
      <circle cx="110" cy="72" r="26" fill="#F6DFD8" />
      <circle cx="110" cy="72" r="17" fill="#EBBFB5" />
      <circle cx="110" cy="72" r="9" fill="#DC9D91" />
      <circle cx="72" cy="86" r="20" fill="#FBF2E8" />
      <circle cx="72" cy="86" r="12" fill="#EEDBC8" />
      <circle cx="148" cy="85" r="21" fill="#F7E0DA" />
      <circle cx="148" cy="85" r="13" fill="#E8B8AE" />
      <circle cx="110" cy="44" r="14" fill="#FAF0E6" />
      <circle cx="110" cy="44" r="8" fill="#E8D3BE" />
      {/* Tiny buds */}
      <circle cx="50" cy="64" r="5" fill="#E5B2A8" />
      <circle cx="170" cy="64" r="5" fill="#E5B2A8" />
    </svg>
  );
}

/** Brand crest logo shown in the top-left of the Home header. */
export function BrandCrest() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      <img
        src="/images/app-bar-logo.webp"
        alt="Catwinkle Holley logo"
        style={{
          width: 36,
          height: 36,
          borderRadius: '50%',
          objectFit: 'contain',
          flexShrink: 0,
        }}
      />
      <div>
        <div
          className="serif-title"
          style={{ fontSize: 20, lineHeight: 1.05, fontWeight: 600 }}
        >
          Catwinkle Holley
        </div>
        <div
          style={{
            fontSize: 8.5,
            letterSpacing: '0.18em',
            color: 'var(--text-secondary)',
            fontWeight: 600,
            marginTop: 1,
          }}
        >
          BEVERAGE EXPERIENCES
        </div>
      </div>
    </div>
  );
}
