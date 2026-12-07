import { Link, Navigate, useParams } from "react-router-dom";
import { phases, phaseList } from "../content/phases";
import { useReveal } from "../hooks/useReveal";
import Icon from "../components/Icon";

// Renders a title given as ["plain ", "italic", " plain"].
const T = ({ parts }) => (
  <>
    {parts.map((p, i) => (i % 2 === 1 ? <em key={i}>{p}</em> : <span key={i}>{p}</span>))}
  </>
);

const HormoneChart = ({ phase }) => {
  const [x0, x1] = phase.chart;
  return (
    <svg viewBox="0 0 560 260" width="100%" role="img" aria-label={`Hormone levels over a 28-day cycle, with the ${phase.name.toLowerCase()} phase highlighted`}>
      <rect x={x0} y="10" width={x1 - x0} height="210" rx="10" fill={phase.color} fillOpacity=".55" />
      <line x1="20" y1="220" x2="540" y2="220" stroke="#EADFEF" />
      <path d="M20 200 C 90 205 140 160 210 70 C 240 30 260 110 300 130 C 360 160 420 120 470 150 C 500 170 520 200 540 205" fill="none" stroke="#E0566F" strokeWidth="3" />
      <path d="M20 210 C 150 212 250 210 300 200 C 360 120 420 60 470 90 C 510 120 525 190 540 208" fill="none" stroke="#9B7BD4" strokeWidth="3" />
      <g fontFamily="Poppins" fontSize="12" fill="#4A3B5F" textAnchor="middle">
        <text x="20" y="244" textAnchor="start">Day 1</text>
        <text x="280" y="244">Day 14</text>
        <text x="540" y="244" textAnchor="end">Day 28</text>
      </g>
    </svg>
  );
};

const PhasePage = () => {
  const { phase: id } = useParams();
  const phase = phases[id];
  useReveal(id);
  if (!phase) return <Navigate to="/" replace />;

  const idx = phaseList.findIndex((p) => p.id === id);
  const next = phaseList[(idx + 1) % phaseList.length];
  const { hero, spotlight, food, move, playlist } = phase;

  return (
    <main className="phase" style={{ "--phase": phase.color, "--deep1": phase.deep[0], "--deep2": phase.deep[1] }}>
      {/* Tabs */}
      <div className="container phase__tabs" role="navigation" aria-label="Phases">
        {phaseList.map((p) => (
          <Link key={p.id} to={`/cycles/${p.id}`} className={`tab ${p.id === id ? "is-active" : ""}`} aria-current={p.id === id ? "page" : undefined}>
            <i style={{ background: p.color }} />
            {p.name} · {p.days}
          </Link>
        ))}
      </div>

      {/* Hero */}
      <section className="container">
        <div className="phase-hero" key={id}>
          <img src={hero.img} alt={hero.alt} style={{ objectPosition: hero.pos }} />
          <div
            className="phase-hero__shade"
            style={{ background: `linear-gradient(90deg, rgba(${hero.tint},.86), rgba(${hero.tint},.45) 45%, rgba(${hero.tint},.08) 75%)` }}
          />
          <svg className="phase-hero__rings" viewBox="0 0 520 520" aria-hidden="true">
            <g fill="none" stroke="#fff" strokeOpacity=".85" strokeWidth="1.2">
              <circle cx="260" cy="260" r="250" />
              <circle cx="220" cy="260" r="180" />
              <circle cx="180" cy="260" r="110" />
            </g>
          </svg>
          <div className="phase-hero__text">
            <p className="eyebrow eyebrow--light">
              Phase {phase.number} of 4 · Your inner {phase.season.toLowerCase()}
            </p>
            <h1 className="h1 h1--light">
              {phase.name}
              <br />
              <em>phase</em>
            </h1>
            <p className="lead lead--light">
              Days {phase.days}. {phase.intro}
            </p>
            <div className="row">
              {phase.chips.map((c) => (
                <span key={c} className="glass glass--chip">
                  {c}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Hormones */}
      <section className="section">
        <div className="container split">
          <div className="stack" data-reveal>
            <p className="eyebrow eyebrow--rose">What happens in your body</p>
            <h2 className="h2">
              <T parts={phase.body.title} />
            </h2>
            <p className="lead">{phase.body.text}</p>
          </div>
          <div className="card chart" data-reveal>
            <HormoneChart phase={phase} />
            <div className="chart__legend">
              <span>
                <i style={{ background: "#E0566F" }} />
                Estrogen
              </span>
              <span>
                <i style={{ background: "#9B7BD4" }} />
                Progesterone
              </span>
              <span>
                <i style={{ background: phase.color }} className="chart__swatch" />
                {phase.name} phase
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Symptoms */}
      <section className="section section--plum">
        <div className="container split">
          <h2 className="h2 h2--light" data-reveal>
            What you might feel
          </h2>
          <div data-reveal>
            <div className="row">
              {phase.feel.map((f) => (
                <span key={f} className="pill pill--outline-light pill--lg">
                  {f}
                </span>
              ))}
            </div>
            <p className="feel-note">{phase.feelNote}</p>
          </div>
        </div>
      </section>

      {/* Spotlight: period kit or idea cards */}
      <section className="section">
        <div className="container stack-lg">
          <div className="section__head" data-reveal>
            <h2 className="h2">
              <T parts={spotlight.title} />
            </h2>
            <p className="lead">{spotlight.intro}</p>
          </div>
          {spotlight.kind === "kit" ? (
            <div className="grid grid--3">
              {spotlight.items.map((it) => (
                <article key={it.title} className="kit-card" data-reveal>
                  <img src={it.img} alt={it.alt} loading="lazy" />
                  <div className="kit-card__body">
                    <h3 className="h3">{it.title}</h3>
                    <div className="row row--tight">
                      {it.tags.map((t) => (
                        <span key={t} className="pill pill--outline">
                          {t}
                        </span>
                      ))}
                    </div>
                    <p className="muted">{it.text}</p>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="grid grid--4">
              {spotlight.items.map((it) => (
                <article key={it.title} className="idea-card" data-reveal>
                  <span className="idea-card__icon">
                    <Icon name={it.icon} />
                  </span>
                  <h3>{it.title}</h3>
                  <p className="muted">{it.text}</p>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Food */}
      <section className="section section--flush-top">
        <div className={`container food ${food.img ? "" : "food--noimg"}`}>
          {food.img && (
            <img className="food__img" src={food.img.src} alt={food.img.alt} style={{ objectPosition: food.img.pos || "50% 50%" }} loading="lazy" data-reveal />
          )}
          <div className="stack" data-reveal>
            <p className="eyebrow eyebrow--rose">Food</p>
            <h2 className="h2">
              <T parts={food.title} />
            </h2>
            <p className="lead">{food.intro}</p>
            <ul className="food__list">
              {food.items.map((f) => (
                <li key={f.name}>
                  <b>{f.name}</b>
                  <span>{f.why}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Move + playlist */}
      <section className="section section--flush-top">
        <div className="container grid grid--2">
          <div className="move card card--lilac" data-reveal>
            <h2 className="h2 h2--sm">
              <T parts={move.title} />
            </h2>
            <ul className="move__list">
              {move.items.map((m) => (
                <li key={m.name}>
                  <img src={m.img} alt={m.alt} loading="lazy" style={{ objectPosition: m.pos || "50% 50%" }} />
                  <div>
                    <b>{m.name}</b>
                    <span className="muted">{m.text}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="playlist" data-reveal>
            <div>
              <p className="eyebrow eyebrow--light">Playlist</p>
              <h2 className="h2 h2--sm h2--light">
                {playlist.title[0]}
                <br />
                <em>{playlist.title[1]}</em>
              </h2>
            </div>
            <iframe
              title={`Spotify playlist for the ${phase.name.toLowerCase()} phase`}
              src={`https://open.spotify.com/embed/playlist/${playlist.id}?theme=0`}
              width="100%"
              height="152"
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* Self-care */}
      <section className="section section--flush-top">
        <div className="container">
          <div className="care" data-reveal>
            <h2 className="h2 center">
              <em>Self-care</em> ritual
            </h2>
            <div className="care__grid">
              {phase.care.map((c) => (
                <div key={c.title} className="care__cell">
                  <Icon name={c.icon} />
                  <b>{c.title}</b>
                  <span>{c.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Next phase */}
      <section className="section section--flush-top">
        <div className="container">
          <Link to={`/cycles/${next.id}`} className="next-phase">
            <span className="eyebrow">Next phase · Days {next.days}</span>
            <span className="next-phase__name">
              {next.name} <em>→</em>
            </span>
          </Link>
        </div>
      </section>
    </main>
  );
};

export default PhasePage;
