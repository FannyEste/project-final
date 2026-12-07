import { Link } from "react-router-dom";
import { phaseList } from "../content/phases";
import Logo from "./Logo";

const Footer = () => (
  <footer className="footer">
    <div className="container footer__inner">
      <div className="footer__cols">
        <div className="footer__brand">
          <Logo light />
          <p>Safe space. Messy thoughts. Real talk.</p>
        </div>
        <div className="footer__col">
          <b>Cycles</b>
          {phaseList.map((p) => (
            <Link key={p.id} to={`/cycles/${p.id}`}>
              {p.name}
            </Link>
          ))}
        </div>
        <div className="footer__col">
          <b>Explore</b>
          <Link to="/dashboard">My calendar</Link>
          <Link to="/community">Community</Link>
          <Link to="/#news">News</Link>
          <Link to="/#about">About us</Link>
        </div>
        <div className="footer__col">
          <b>Account</b>
          <Link to="/account">Log in</Link>
          <Link to="/account" state={{ signup: true }}>
            Create an account
          </Link>
        </div>
      </div>
      <div className="footer__bottom">
        <span>© {new Date().getFullYear()} Hormonal Heaven</span>
        <span>Information only, not medical advice. If something feels wrong, talk to a doctor.</span>
      </div>
    </div>
  </footer>
);

export default Footer;
