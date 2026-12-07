export function RobotProcessor() {
  return (
    <svg className="robot-processor" viewBox="0 0 630 495" aria-hidden="true">
      <defs>
        <radialGradient id="robot-processor-light">
          <stop stopColor="#b9ffff" stopOpacity=".65" />
          <stop offset=".58" stopColor="#56eefa" stopOpacity=".18" />
          <stop offset="1" stopColor="#56eefa" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="247" cy="272" rx="148" ry="140" fill="url(#robot-processor-light)" />
      <path d="M201 205 L291 208 Q313 208 311 230 L309 317 Q307 338 287 339 L200 341 Q181 340 181 322 L184 222 Q185 204 201 205 Z" fill="none" stroke="#b5fcff" strokeWidth="5" />
    </svg>
  );
}
