// Cycle maths shared by the Cycle Compass (home) and the calendar (dashboard).
//
// Ovulation usually happens about 14 days before the next period, so the
// ovulatory window moves with the cycle length:
//   menstrual  : day 1 → period length
//   follicular : until the day before ovulation
//   ovulatory  : ovulation day + 2 days  (day 14–16 in a 28-day cycle)
//   luteal     : the rest of the cycle

export const PHASE_ORDER = ["menstrual", "follicular", "ovulatory", "luteal"];

export const getPhaseRanges = (cycleLength = 28, periodDuration = 5) => {
  const len = Math.max(21, Math.min(40, Number(cycleLength) || 28));
  const period = Math.max(1, Math.min(10, Number(periodDuration) || 5));
  const ov = Math.max(period + 2, len - 14);
  return {
    menstrual: [1, period],
    follicular: [period + 1, ov - 1],
    ovulatory: [ov, Math.min(ov + 2, len)],
    luteal: [Math.min(ov + 3, len), len],
  };
};

export const getPhaseForDay = (day, cycleLength = 28, periodDuration = 5) => {
  const ranges = getPhaseRanges(cycleLength, periodDuration);
  return PHASE_ORDER.find((k) => day >= ranges[k][0] && day <= ranges[k][1]) || "luteal";
};

const startOfDay = (d) => {
  const x = new Date(d);
  x.setHours(0, 0, 0, 0);
  return x;
};

// Which day of the cycle is `date`, given the first day of a period?
export const getCycleDay = (startDate, cycleLength = 28, date = new Date()) => {
  if (!startDate) return null;
  const diff = Math.round((startOfDay(date) - startOfDay(startDate)) / 86400000);
  const len = Number(cycleLength) || 28;
  return (((diff % len) + len) % len) + 1;
};

// Dates for each phase, two years back and forward (used to colour the calendar).
export const calculatePhases = (startDate, cycleLength, periodDuration) => {
  const phases = { menstrual: [], follicular: [], ovulatory: [], luteal: [] };
  if (!startDate || !cycleLength || !periodDuration) return phases;

  const len = Number(cycleLength);
  let current = startOfDay(startDate);
  const pastLimit = new Date();
  pastLimit.setFullYear(pastLimit.getFullYear() - 2);
  const futureLimit = new Date();
  futureLimit.setFullYear(futureLimit.getFullYear() + 2);

  while (current > pastLimit) current.setDate(current.getDate() - len);

  while (current <= futureLimit) {
    for (let i = 0; i < len; i++) {
      const d = new Date(current);
      d.setDate(current.getDate() + i);
      phases[getPhaseForDay(i + 1, len, periodDuration)].push(d);
    }
    current.setDate(current.getDate() + len);
  }
  return phases;
};
