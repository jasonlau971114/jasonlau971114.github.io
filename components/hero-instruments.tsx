const scopeSignal = Array.from({ length: 101 }, (_, x) => {
  const phase = x / 100 * Math.PI * 8;
  const y = 40 - 17 * (Math.sin(phase) + 0.24 * Math.sin(phase * 3 + 0.4));
  return `${x === 0 ? "M" : "L"}${x} ${y.toFixed(2)}`;
}).join(" ");

export function HeroInstruments() {
  return (
    <>
      <svg className="hero-oscilloscope" viewBox="106 602 125 100" aria-hidden="true">
        <defs>
          <clipPath id="hero-scope-display">
            <rect width="100" height="80" rx="1.5" />
          </clipPath>
          <linearGradient id="hero-scope-light" x2="0" y2="1">
            <stop stopColor="#124249" />
            <stop offset="1" stopColor="#061b23" />
          </linearGradient>
          <linearGradient id="hero-scope-sweep">
            <stop stopColor="#62e8ed" stopOpacity="0" />
            <stop offset="1" stopColor="#62e8ed" stopOpacity=".23" />
          </linearGradient>
          <path id="hero-scope-signal" d={scopeSignal} />
        </defs>
        <g transform="matrix(1.08 -.035 .085 1.05 110 610)" clipPath="url(#hero-scope-display)">
          <rect width="100" height="80" fill="#05191f" opacity=".86" />
          <rect className="hero-scope-illumination" width="100" height="80" fill="url(#hero-scope-light)" />
          <path d="M10 0V80 M20 0V80 M30 0V80 M40 0V80 M50 0V80 M60 0V80 M70 0V80 M80 0V80 M90 0V80 M0 10H100 M0 20H100 M0 30H100 M0 40H100 M0 50H100 M0 60H100 M0 70H100" fill="none" stroke="#82d8dd" strokeWidth=".48" opacity=".28" />
          <path d="M50 0V80 M0 40H100" fill="none" stroke="#82d8dd" strokeWidth=".7" opacity=".28" />
          <g className="hero-scope-amplitude">
            <g className="hero-scope-wave" fill="none" stroke="#7df8fb" strokeWidth="1.65" strokeLinejoin="round">
              <use href="#hero-scope-signal" />
              <use href="#hero-scope-signal" x="100" />
            </g>
          </g>
          <g className="hero-scope-sweep">
            <rect x="-18" width="18" height="80" fill="url(#hero-scope-sweep)" />
            <path d="M0 0V80" stroke="#a1fbff" strokeWidth=".75" opacity=".5" />
          </g>
        </g>
      </svg>

      <svg className="hero-hologram" viewBox="0 0 410 395" aria-hidden="true">
        <defs>
          <clipPath id="hero-hologram-visible">
            <path transform="translate(-305 0)" d="M341 71 L342 1 H699 L700 178 L690 212 L689 305 L660 356 L635 379 L615 349 L635 329 L649 303 L652 261 L646 221 L632 183 L611 156 L579 130 L531 113 L493 105 L455 113 L417 130 L389 155 L371 185 L360 224 L357 262 L371 301 L386 322 L360 333 L330 302 L330 213 L343 151 Z" />
          </clipPath>
        </defs>
        <g clipPath="url(#hero-hologram-visible)" fill="none" stroke="#65eafa">
          <g className="hero-ring hero-ring-outer">
            <circle cx="197" cy="216" r="204" strokeWidth="1.1" strokeDasharray="1 6 1 10" opacity=".55" />
            <circle cx="197" cy="12" r="2.6" fill="#a7f7ff" stroke="none" />
            <circle cx="197" cy="420" r="1.8" fill="#a7f7ff" stroke="none" />
          </g>
          <g className="hero-ring hero-ring-inner">
            <circle cx="197" cy="216" r="190" strokeWidth="1.3" strokeDasharray="18 15 2 24" opacity=".55" />
            <circle cx="197" cy="26" r="2" fill="#6cefff" stroke="none" />
            <circle cx="387" cy="216" r="1.6" fill="#a7f7ff" stroke="none" />
          </g>
          <g className="hero-ring hero-ring-scan">
            <path d="M120 63 A171 171 0 0 1 263 58" stroke="#a7f7ff" strokeWidth="2.3" strokeLinecap="round" />
            <circle cx="197" cy="216" r="154" strokeWidth=".95" strokeDasharray="9 240" opacity=".6" />
          </g>
        </g>
      </svg>
    </>
  );
}
