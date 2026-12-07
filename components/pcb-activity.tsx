export function PcbActivity() {
  return (
    <svg className="pcb-activity" viewBox="0 0 1160 410" aria-hidden="true">
      <defs>
        <radialGradient id="pcb-component-glow">
          <stop stopColor="#a4faff" stopOpacity=".42" />
          <stop offset=".55" stopColor="#45dfeb" stopOpacity=".18" />
          <stop offset="1" stopColor="#45dfeb" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g className="pcb-signal-paths" fill="none" stroke="#a3faff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M294 247 L322 242 L341 248 L387 245 L409 252 L451 250" pathLength="100" />
        <path d="M585 235 L620 237 L642 246 L668 245 L682 250" pathLength="100" />
        <path d="M714 248 L737 244 L762 248 L787 244 L812 246 L845 240 L875 241" pathLength="100" />
      </g>
      <g className="pcb-indicators">
        <g>
          <ellipse cx="389" cy="193" rx="23" ry="14" fill="url(#pcb-component-glow)" />
          <path d="M377 191 L397 188" stroke="#adf6fb" strokeWidth="2" strokeLinecap="round" />
        </g>
        <g>
          <ellipse cx="689" cy="262" rx="43" ry="24" fill="url(#pcb-component-glow)" />
          <path d="M665 251 L700 245 L717 252 M666 256 L681 253 M712 263 L719 262 M711 269 L718 268" fill="none" stroke="#9efbff" strokeWidth="2.2" strokeLinecap="round" />
        </g>
        <g>
          <ellipse cx="864" cy="244" rx="23" ry="13" fill="url(#pcb-component-glow)" />
          <path d="M854 241 L875 239" stroke="#adf6fb" strokeWidth="2" strokeLinecap="round" />
        </g>
      </g>
    </svg>
  );
}
