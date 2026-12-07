import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/authContext";
import { phaseList } from "../content/phases";
import Logo from "./Logo";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [cyclesOpen, setCyclesOpen] = useState(false);
  const cyclesRef = useRef(null);

  // Close menus when the page changes
  useEffect(() => {
    setMenuOpen(false);
    setCyclesOpen(false);
  }, [location.pathname, location.hash]);

  // Close the cycles dropdown when clicking outside it
  useEffect(() => {
    const onClick = (e) => {
      if (cyclesRef.current && !cyclesRef.current.contains(e.target)) setCyclesOpen(false);
    };
    const onKey = (e) => e.key === "Escape" && (setCyclesOpen(false), setMenuOpen(false));
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const firstName = user?.name ? user.name.split(" ")[0] : "you";

  return (
    <header className="nav">
      <div className="container nav__inner">
        <Link to="/" className="nav__brand" aria-label="Hormonal Heaven, home">
          <Logo />
        </Link>

        <button
          className={`nav__burger ${menuOpen ? "is-open" : ""}`}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="nav-menu"
          onClick={() => setMenuOpen((o) => !o)}
        >
          <span />
          <span />
        </button>

        <div id="nav-menu" className={`nav__menu ${menuOpen ? "is-open" : ""}`}>
          <nav className="nav__links" aria-label="Main">
            <div className="nav__dropdown" ref={cyclesRef}>
              <button
                className="nav__link nav__link--button"
                aria-expanded={cyclesOpen}
                aria-haspopup="true"
                onClick={() => setCyclesOpen((o) => !o)}
              >
                Cycles
                <svg width="10" height="6" viewBox="0 0 10 6" aria-hidden="true">
                  <path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" />
                </svg>
              </button>
              <div className={`nav__panel ${cyclesOpen ? "is-open" : ""}`}>
                {phaseList.map((p) => (
                  <Link key={p.id} to={`/cycles/${p.id}`} className="nav__phase">
                    <i style={{ background: p.color }} />
                    <span>
                      <b>{p.name}</b>
                      <small>
                        Days {p.days} · {p.season}
                      </small>
                    </span>
                  </Link>
                ))}
              </div>
            </div>
            <NavLink to={user ? "/dashboard" : "/account"} state={user ? undefined : { from: "/dashboard" }} className={({ isActive }) => `nav__link ${user && isActive ? "active" : ""}`}>
              My calendar
            </NavLink>
            <NavLink to={user ? "/community" : "/account"} state={user ? undefined : { from: "/community" }} className={({ isActive }) => `nav__link ${user && isActive ? "active" : ""}`}>
              Community
            </NavLink>
            <Link to="/#news" className="nav__link">
              News
            </Link>
          </nav>

          <div className="nav__actions">
            {user ? (
              <>
                <Link to="/dashboard" className="btn btn--text">
                  Hi, {firstName}
                </Link>
                <button onClick={handleLogout} className="btn btn--ghost">
                  Log out
                </button>
              </>
            ) : (
              <>
                <Link to="/account" className="btn btn--text">
                  Log in
                </Link>
                <Link to="/account" state={{ signup: true }} className="btn btn--primary">
                  Start tracking
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
