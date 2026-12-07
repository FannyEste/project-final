// Thin line icons (1.5px stroke) used across the phase pages.
const paths = {
  heat: "M8 26h28v4a8 8 0 0 1-8 8H16a8 8 0 0 1-8-8z M14 26c0-6 2-9 2-14 M22 26c0-6 2-9 2-14 M30 26c0-6 2-9 2-14",
  moon: "M30 8a14 14 0 1 0 6 22A12 12 0 0 1 30 8z",
  drop: "M22 6c6 9 10 14 10 20a10 10 0 0 1-20 0c0-6 4-11 10-20z",
  journal: "M10 8h24v28H10z M15 15h14 M15 21h14 M15 27h8",
  sun: "M22 15a7 7 0 1 1 0 14a7 7 0 0 1 0-14z M22 5v5 M22 34v5 M5 22h5 M34 22h5 M10 10l3.5 3.5 M30.5 30.5L34 34 M10 34l3.5-3.5 M30.5 13.5L34 10",
  people: "M15 20a5 5 0 1 0 0-10a5 5 0 0 0 0 10z M29 20a5 5 0 1 0 0-10a5 5 0 0 0 0 10z M6 34c0-6 4-10 9-10s9 4 9 10 M20 34c0-6 4-10 9-10s9 4 9 10",
  leaf: "M10 34C10 18 20 9 36 8c0 16-9 26-25 26z M10 34l14-14",
  spark: "M22 6l3 13 13 3-13 3-3 13-3-13-13-3 13-3z",
  calendar: "M8 11h28v25H8z M8 18h28 M15 6v8 M29 6v8 M14 25h4 M22 25h4 M14 30h4",
  book: "M8 10c5-2 10-2 14 2v24c-4-4-9-4-14-2z M36 10c-5-2-10-2-14 2v24c4-4 9-4 14-2z",
  thermo: "M19 8a3 3 0 0 1 6 0v18a7 7 0 1 1-6 0z M22 16v14",
  egg: "M22 7c7 0 12 11 12 18a12 12 0 0 1-24 0c0-7 5-18 12-18z",
  test: "M17 6h10v30a5 5 0 0 1-10 0z M17 16h10 M20 22h4",
  bath: "M6 22h32v5a9 9 0 0 1-9 9H15a9 9 0 0 1-9-9z M10 22V11a4 4 0 0 1 8 0 M12 36l-2 3 M32 36l2 3",
  shirt: "M15 7l-9 6 4 7 4-2v18h16V18l4 2 4-7-9-6c-1 3-4 5-7 5s-6-2-7-5z",
  phone: "M14 6h16v32H14z M20 33h4 M9 15l26 14",
  shield: "M22 6l14 5v10c0 9-6 15-14 18C14 36 8 30 8 21V11z M16 22l4 4 8-8",
  chart: "M8 36h28 M12 30l7-9 6 5 9-13",
  plate: "M22 10a12 12 0 1 1 0 24a12 12 0 0 1 0-24z M22 16a6 6 0 1 1 0 12a6 6 0 0 1 0-12z M6 10v8a3 3 0 0 0 3 3v13 M38 10v24",
  heart: "M22 36S7 27 7 17a7 7 0 0 1 15-3 7 7 0 0 1 15 3c0 10-15 19-15 19z",
  salt: "M15 14h14l2 22H13z M17 14a5 5 0 0 1 10 0 M19 20h1 M24 20h1 M21 25h1",
  cup: "M8 16h22v8a11 11 0 0 1-22 0z M30 18h3a4 4 0 0 1 0 8h-3 M14 6c0 3 2 3 2 6 M20 6c0 3 2 3 2 6",
  wave: "M6 18c4-4 8-4 12 0s8 4 12 0 6-3 8-2 M6 28c4-4 8-4 12 0s8 4 12 0 6-3 8-2",
  pin: "M22 38s11-11 11-19a11 11 0 0 0-22 0c0 8 11 19 11 19z M22 15a4 4 0 1 1 0 8a4 4 0 0 1 0-8z",
};

const Icon = ({ name, size = 44, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 44 44" aria-hidden="true" focusable="false">
    <path d={paths[name] || paths.spark} fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default Icon;
