import { Link } from "react-router-dom";
import { phases } from "../content/phases";
import { getCycleDay, getPhaseForDay } from "../utils/cycleUtils";

const toInputDate = (d) => {
  const x = new Date(d);
  x.setMinutes(x.getMinutes() - x.getTimezoneOffset());
  return x.toISOString().slice(0, 10);
};

// Works without an account: everything is computed in the browser.
export const useCompass = (startDate, cycleLength) => {
  const len = Math.max(21, Math.min(40, Number(cycleLength) || 28));
  const day = getCycleDay(startDate, len) || 1;
  const phase = phases[getPhaseForDay(day, len)];
  return { day, len, phase };
};

const CycleCompass = ({ startDate, setStartDate, cycleLength, setCycleLength, user }) => {
  const { day, len, phase } = useCompass(startDate, cycleLength);
  const pct = Math.round((day / len) * 100);
  const daysToPeriod = len - day + 1;

  return (
    <section id="tracker" className="section">
      <div className="container split">
        <div className="stack" data-reveal>
          <p className="eyebrow eyebrow--rose">Cycle compass</p>
          <h2 className="h2">
            Where are you
            <br />
            <em>in your cycle?</em>
          </h2>
          <p className="lead">
            Add the first day of your last period and how long your cycle usually is. Nothing is saved until you
            create an account.
          </p>
          <div className="compass__inputs">
            <label className="field">
              <span>First day of your last period</span>
              <input
                type="date"
                value={toInputDate(startDate)}
                max={toInputDate(new Date())}
                onChange={(e) => e.target.value && setStartDate(new Date(e.target.value + "T00:00"))}
              />
            </label>
            <label className="field">
              <span>Cycle length</span>
              <select value={len} onChange={(e) => setCycleLength(Number(e.target.value))}>
                {Array.from({ length: 20 }, (_, i) => i + 21).map((n) => (
                  <option key={n} value={n}>
                    {n} days
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        <div className="compass card" data-reveal aria-live="polite">
          <div className="compass__top">
            <span className="compass__day">
              Day {day} of {len}
            </span>
            <span className="pill" style={{ background: phase.color }}>
              {phase.name}
            </span>
          </div>
          <div className="compass__bar" role="img" aria-label={`Day ${day} of a ${len}-day cycle`}>
            <div style={{ width: `${pct}%`, background: phase.color }} />
          </div>
          <h3 className="h3">{phase.title}</h3>
          <p className="muted">{phase.compass.text}</p>
          <div className="compass__stats">
            <div>
              <small>Energy</small>
              <b>{phase.compass.energy}</b>
            </div>
            <div>
              <small>Eat</small>
              <b>{phase.compass.eat}</b>
            </div>
            <div>
              <small>Move</small>
              <b>{phase.compass.move}</b>
            </div>
          </div>
          <div className="compass__foot">
            <Link to={`/cycles/${phase.id}`} className="link-arrow">
              Read about the {phase.name.toLowerCase()} phase →
            </Link>
            <span className="muted small">
              Next period in about {daysToPeriod} {daysToPeriod === 1 ? "day" : "days"}
            </span>
          </div>
          <Link to={user ? "/dashboard" : "/account"} state={user ? undefined : { signup: true }} className="btn btn--primary">
            {user ? "Open my calendar" : "Save it to my calendar"}
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CycleCompass;
