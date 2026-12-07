// Hormonal Heaven logo: four rings resting on the same baseline, like a cloud.
// Each ring has the colour of one phase: menstrual, follicular, ovulatory, luteal.
const RINGS = [
  { cx: 40, cy: 76, r: 24 },
  { cx: 86, cy: 64, r: 36 },
  { cx: 134, cy: 68, r: 32 },
  { cx: 172, cy: 78, r: 22 },
];
const BRIGHT = ["#E0566F", "#E8B21E", "#F07A45", "#9B7BD4"]; // on light backgrounds
const SOFT = ["#F8C4CF", "#FBE3A4", "#F9CBB3", "#DCCDF2"]; // on dark backgrounds

export const CloudMark = ({ width = 54, color, strokeWidth = 6, floor = false, light = false, className }) => {
  const colors = color ? RINGS.map(() => color) : light ? SOFT : BRIGHT;
  return (
    <svg
      className={className}
      width={width}
      height={(width * 106) / 200}
      viewBox="10 0 190 106"
      aria-hidden="true"
      focusable="false"
    >
      <g fill="none" strokeWidth={strokeWidth}>
        {RINGS.map((c, i) => (
          <circle key={i} {...c} stroke={colors[i]} />
        ))}
      </g>
      {floor && <line x1="10" y1="100" x2="200" y2="100" stroke={colors[1]} strokeWidth={strokeWidth} />}
    </svg>
  );
};

const Logo = ({ light = false }) => (
  <span className={`logo ${light ? "logo--light" : ""}`}>
    <CloudMark light={light} />
    <span className="logo__word">
      hormonal <em>heaven</em>
    </span>
  </span>
);

export default Logo;
