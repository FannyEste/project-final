// Hormonal Heaven logo: four rings resting on one line, like a cloud.
// All circles touch the same baseline (y = 100).
export const CloudMark = ({ width = 54, color = "currentColor", strokeWidth = 6, floor = true, className }) => (
  <svg
    className={className}
    width={width}
    height={(width * 110) / 200}
    viewBox="0 0 200 110"
    aria-hidden="true"
    focusable="false"
  >
    <g fill="none" stroke={color} strokeWidth={strokeWidth}>
      <circle cx="40" cy="76" r="24" />
      <circle cx="86" cy="64" r="36" />
      <circle cx="134" cy="68" r="32" />
      <circle cx="172" cy="78" r="22" />
    </g>
    {floor && <line x1="10" y1="100" x2="200" y2="100" stroke={color} strokeWidth={strokeWidth} />}
  </svg>
);

const Logo = ({ light = false }) => (
  <span className={`logo ${light ? "logo--light" : ""}`}>
    <CloudMark />
    <span className="logo__word">
      hormonal <em>heaven</em>
    </span>
  </span>
);

export default Logo;
