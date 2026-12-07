import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../hooks/authContext";
import { useReveal } from "../hooks/useReveal";
import CycleCompass, { useCompass } from "../components/CycleCompass";
import { CloudMark } from "../components/Logo";
import { phaseList } from "../content/phases";
import { news } from "../content/news";

const daysAgo = (n) => {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() - n);
  return d;
};

const topics = ["Cramps & pain", "PMS & mood", "Sleep", "Food & cravings", "Birth control", "Exercise"];

const steps = [
  { n: "01", color: "#E0566F", title: "Track", text: "Log your period on the calendar. Each day is coloured by its phase." },
  { n: "02", color: "#F08A5B", title: "Understand", text: "See what each phase means for food, movement, sleep and mood, with a playlist for every one." },
  { n: "03", color: "#9B7BD4", title: "Share", text: "Join the community: ask, reply and like posts in a space without judgement." },
];

const Home = () => {
  const { user } = useAuth();
  const [startDate, setStartDate] = useState(daysAgo(13));
  const [cycleLength, setCycleLength] = useState(28);
  const { day, phase } = useCompass(startDate, cycleLength);
  useReveal();

  return (
    <main>
      {/* HERO: moving pink sky */}
      <section className="hero">
        <div className="sky" aria-hidden="true">
          <div className="sky__blob sky__blob--butter" />
          <div className="sky__blob sky__blob--coral" />
          <div className="sky__blob sky__blob--pink" />
          <div className="sky__blob sky__blob--violet" />
          <div className="sky__blob sky__blob--blue" />
          <div className="sky__fade" />
          {[
            [18, 22, 0],
            [72, 18, 1.2],
            [84, 46, 2],
            [30, 64, 0.6],
            [55, 10, 2.8],
            [8, 48, 1.8],
          ].map(([l, t, d], i) => (
            <span key={i} className="sky__star" style={{ left: `${l}%`, top: `${t}%`, animationDelay: `${d}s` }} />
          ))}
        </div>

        <div className="container hero__grid">
          <div className="hero__text">
            <p className="eyebrow eyebrow--rose">Safe space · Messy thoughts · Real talk</p>
            <h1 className="h1 hero__title">
              <span>Welcome to</span>
              <span className="hero__brand">
                hormonal <em>heaven</em>
              </span>
            </h1>
            <div className="row">
              <a href="#tracker" className="btn btn--primary btn--lg">
                Find my phase
              </a>
              <a href="#phases" className="btn btn--glass btn--lg">
                Explore the 4 phases
              </a>
            </div>
          </div>

          <div className="hero__art">
            <div className="hero__arch">
              <img src="/images/sky-stretch.webp" alt="A woman stretching her arms up under a blue sky with soft clouds" />
            </div>
            <CloudMark className="hero__rings" width={160} color="#fff" strokeWidth={2} floor={false} />
            <Link to={`/cycles/${phase.id}`} className="glass hero__today">
              <span className="hero__today-label">Today · Day {day}</span>
              <span className="hero__today-phase">{phase.name}</span>
              <span className="hero__today-text">{phase.title}</span>
            </Link>
          </div>
        </div>
      </section>

      <CycleCompass
        startDate={startDate}
        setStartDate={setStartDate}
        cycleLength={cycleLength}
        setCycleLength={setCycleLength}
        user={user}
      />

      {/* PHASES */}
      <section id="phases" className="section section--lilac">
        <div className="container stack-lg">
          <div className="section__head" data-reveal>
            <h2 className="h2">
              One cycle,
              <br />
              <em>four seasons.</em>
            </h2>
            <p className="lead">Each phase changes your energy, mood, sleep and cravings. Learn what your body is asking for.</p>
          </div>
          <div className="grid grid--4">
            {phaseList.map((p) => (
              <Link key={p.id} to={`/cycles/${p.id}`} className="phase-card" data-reveal>
                <div className="phase-card__img">
                  <img src={p.card.img} alt={p.card.alt} loading="lazy" />
                </div>
                <div className="phase-card__body">
                  <span className="pill" style={{ background: p.color }}>
                    Days {p.days} · {p.season}
                  </span>
                  <h3 className="h3">{p.name}</h3>
                  <p className="muted">{p.card.text}</p>
                  <span className="link-arrow">Read more →</span>
                </div>
              </Link>
            ))}
          </div>
          <p className="muted small center">Days are based on a 28-day cycle. Yours may be shorter or longer, and that's normal.</p>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="section">
        <div className="container stack-lg">
          <h2 className="h2" data-reveal>
            How it <em>works</em>
          </h2>
          <div className="grid grid--3">
            {steps.map((s) => (
              <div key={s.n} className="step" data-reveal>
                <span className="step__n" style={{ color: s.color }}>
                  {s.n}
                </span>
                <h3>{s.title}</h3>
                <p className="muted">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COMMUNITY */}
      <section id="community" className="section section--flush-top">
        <div className="container">
          <div className="community-band" data-reveal>
            <div className="stack">
              <h2 className="h2 h2--light">
                Messy thoughts
                <br />
                <em>welcome here.</em>
              </h2>
              <p className="lead lead--light">A community to talk about cramps, PMS, sleep, food and everything in between.</p>
              <Link to={user ? "/community" : "/account"} state={user ? undefined : { signup: true }} className="btn btn--pink btn--lg">
                Join the conversation
              </Link>
            </div>
            <div className="stack">
              <img className="community-band__img" src="/images/hug3.webp" alt="Three friends in lilac, green and blue hugging" loading="lazy" />
              <div className="row">
                {topics.map((t) => (
                  <span key={t} className="pill pill--outline-light">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* NEWS */}
      <section id="news" className="section section--flush-top">
        <div className="container stack-lg">
          <div className="section__head" data-reveal>
            <h2 className="h2">
              Where the vibes
              <br />
              <em>meet science</em>
            </h2>
            <p className="lead">Hand-picked reads about hormones, cycles and health.</p>
          </div>
          <div className="grid grid--3">
            {news.map((n) => (
              <a key={n.link} href={n.link} target="_blank" rel="noopener noreferrer" className="news-card" data-reveal>
                <div className="news-card__img">
                  <img src={n.image} alt="" loading="lazy" style={{ objectPosition: n.pos }} />
                </div>
                <span className="muted small">{n.source} ↗</span>
                <h3>{n.title}</h3>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="section section--flush-top">
        <div className="container split">
          <img className="about__img" src="/images/lying.webp" alt="Three friends lying on the floor side by side" loading="lazy" data-reveal />
          <div className="stack" data-reveal>
            <p className="eyebrow eyebrow--rose">About us</p>
            <h2 className="h2">
              Knowledge is power,
              <br />
              <em>and a little softness.</em>
            </h2>
            <p className="lead">
              Hormonal Heaven helps you understand your hormones, your menstrual cycle and how they shape your mood,
              energy and sleep, with science-backed information and real experiences from people who share the same
              struggles.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;
