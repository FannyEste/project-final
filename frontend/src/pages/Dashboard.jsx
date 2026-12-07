import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import { useAuth } from "../hooks/authContext";
import { API_URL } from "../config";
import { phases as phaseContent, phaseList } from "../content/phases";
import { calculatePhases, getCycleDay, getPhaseForDay } from "../utils/cycleUtils";

const sameDay = (a, b) => a.toDateString() === b.toDateString();

const Dashboard = () => {
  const { user } = useAuth();
  const [startDate, setStartDate] = useState(null);
  const [periodDuration, setPeriodDuration] = useState(5);
  const [cycleLength, setCycleLength] = useState(28);
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState(null); // { type, text }
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const fetchCycleData = async () => {
      const token = localStorage.getItem("token");
      if (!token) return setLoading(false);
      try {
        const { data } = await axios.get(`${API_URL}/api/dashboard`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (data.periodDuration) setPeriodDuration(data.periodDuration);
        if (data.cycleLength) setCycleLength(data.cycleLength);
        if (data.startDate) setStartDate(new Date(data.startDate));
      } catch (error) {
        console.error("Failed to fetch cycle data:", error);
        setStatus({ type: "error", text: "We couldn't load your saved cycle. You can still set it below." });
      } finally {
        setLoading(false);
      }
    };
    if (user) fetchCycleData();
  }, [user]);

  const phases = useMemo(() => calculatePhases(startDate, cycleLength, periodDuration), [startDate, cycleLength, periodDuration]);

  const day = startDate ? getCycleDay(startDate, cycleLength) : null;
  const current = day ? phaseContent[getPhaseForDay(day, cycleLength, periodDuration)] : null;
  const daysToPeriod = day ? cycleLength - day + 1 : null;

  const saveCycleData = async () => {
    setSaving(true);
    setStatus(null);
    try {
      const token = localStorage.getItem("token");
      await axios.put(
        `${API_URL}/api/dashboard/update-cycle`,
        { phases, startDate, periodDuration, cycleLength },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setStatus({ type: "ok", text: "Saved. Your calendar is up to date." });
    } catch (error) {
      console.error("Failed to save cycle data:", error);
      setStatus({ type: "error", text: "We couldn't save right now. Try again in a minute." });
    } finally {
      setSaving(false);
    }
  };

  const tileClassName = ({ date, view }) => {
    if (view !== "month" || !startDate) return null;
    const cls = [];
    for (const k of Object.keys(phases)) {
      if (phases[k].some((d) => sameDay(d, date))) {
        cls.push(`day--${k}`);
        break;
      }
    }
    if (sameDay(date, startDate)) cls.push("day--start");
    return cls.join(" ");
  };

  if (loading) return <main className="container section"><p className="muted">Loading your cycle…</p></main>;

  return (
    <main className="dash">
      <div className="container stack-lg">
        <header className="dash__head">
          <p className="eyebrow eyebrow--rose">My calendar</p>
          <h1 className="h2">
            Hi, <em>{user?.name?.split(" ")[0] || "there"}</em>
          </h1>
        </header>

        <div className="dash__grid">
          {/* Today */}
          {current ? (
            <section className="today card" style={{ "--phase": current.color }}>
              <div className="compass__top">
                <span className="compass__day">Today · Day {day} of {cycleLength}</span>
                <span className="pill" style={{ background: current.color }}>{current.name}</span>
              </div>
              <div className="compass__bar" role="img" aria-label={`Day ${day} of a ${cycleLength}-day cycle`}>
                <div style={{ width: `${Math.round((day / cycleLength) * 100)}%`, background: current.color }} />
              </div>
              <h2 className="h3">{current.title}</h2>
              <p className="muted">{current.compass.text}</p>
              <div className="compass__stats">
                <div><small>Energy</small><b>{current.compass.energy}</b></div>
                <div><small>Eat</small><b>{current.compass.eat}</b></div>
                <div><small>Move</small><b>{current.compass.move}</b></div>
              </div>
              <div className="compass__foot">
                <Link to={`/cycles/${current.id}`} className="link-arrow">Read about this phase →</Link>
                <span className="muted small">Next period in about {daysToPeriod} {daysToPeriod === 1 ? "day" : "days"}</span>
              </div>
            </section>
          ) : (
            <section className="today card today--empty">
              <h2 className="h3">Let's find your phase</h2>
              <p className="muted">Tap the first day of your last period on the calendar, check your cycle length and save.</p>
            </section>
          )}

          {/* Calendar */}
          <section className="card cal">
            <h2 className="cal__title">Tap the first day of your last period</h2>
            <Calendar
              onClickDay={(d) => setStartDate(d)}
              tileClassName={tileClassName}
              value={startDate}
              locale="en-GB"
              next2Label={null}
              prev2Label={null}
            />
            <div className="cal__legend">
              {phaseList.map((p) => (
                <span key={p.id}><i style={{ background: p.color }} />{p.name}</span>
              ))}
            </div>
          </section>

          {/* Settings */}
          <section className="card settings">
            <h2 className="h3">Your cycle</h2>
            <label className="field">
              <span>How many days does your period last?</span>
              <select value={periodDuration} onChange={(e) => setPeriodDuration(Number(e.target.value))}>
                {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
                  <option key={n} value={n}>{n} {n === 1 ? "day" : "days"}</option>
                ))}
              </select>
            </label>
            <label className="field">
              <span>How long is your cycle?</span>
              <select value={cycleLength} onChange={(e) => setCycleLength(Number(e.target.value))}>
                {Array.from({ length: 20 }, (_, i) => i + 21).map((n) => (
                  <option key={n} value={n}>{n} days</option>
                ))}
              </select>
            </label>
            <p className="muted small">
              {startDate ? `Last period started ${startDate.toLocaleDateString("en-GB", { day: "numeric", month: "long" })}.` : "No start date yet."}
            </p>
            {status && <p className={`notice notice--${status.type}`} role="status">{status.text}</p>}
            <button onClick={saveCycleData} className="btn btn--primary btn--block" disabled={saving || !startDate}>
              {saving ? "Saving…" : "Save my cycle"}
            </button>
          </section>
        </div>
      </div>
    </main>
  );
};

export default Dashboard;
