import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { useAuth } from "../hooks/authContext";
import { API_URL } from "../config";
import { CloudMark } from "../components/Logo";

const Account = () => {
  const location = useLocation();
  const [isLogin, setIsLogin] = useState(!location.state?.signup);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState(null); // { type: "error" | "ok", text }
  const [busy, setBusy] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async () => {
    const response = await fetch(`${API_URL}/api/users/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    if (!response.ok) throw new Error("That email and password don't match. Try again.");
    const data = await response.json();
    // The backend sends the token as `accessToken`
    const token = data.accessToken || data.token;
    if (!token) throw new Error("Something went wrong signing you in. Try again.");
    await login(token, data.user);
    navigate(location.state?.from || "/dashboard");
  };

  const handleSignup = async () => {
    const response = await fetch(`${API_URL}/api/users/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });
    if (response.status === 400) throw new Error("There's already an account with this email. Log in instead.");
    if (!response.ok) throw new Error("We couldn't create your account. Try again.");
    setIsLogin(true);
    setPassword("");
    setMessage({ type: "ok", text: "Your account is ready. Log in to start tracking." });
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setMessage(null);
    try {
      await (isLogin ? handleLogin() : handleSignup());
    } catch (err) {
      const offline = err instanceof TypeError; // fetch failed: server asleep or unreachable
      setMessage({
        type: "error",
        text: offline
          ? "We can't reach the server right now. It may be waking up: wait a minute and try again."
          : err.message,
      });
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className="auth">
      <div className="auth__sky" aria-hidden="true">
        <div className="sky__cloud sky__cloud--1" />
        <div className="sky__cloud sky__cloud--2" />
      </div>
      <div className="auth__card card">
        <CloudMark width={64} />
        <h1 className="h2">{isLogin ? <>Welcome <em>back</em></> : <>Create your <em>account</em></>}</h1>
        <p className="muted">
          {isLogin ? "Log in to see your calendar and join the community." : "Save your cycle, see every phase on your calendar and join the community."}
        </p>

        <form onSubmit={onSubmit} className="stack">
          {!isLogin && (
            <label className="field">
              <span>Name</span>
              <input type="text" value={name} onChange={(e) => setName(e.target.value)} required autoComplete="given-name" />
            </label>
          )}
          <label className="field">
            <span>Email</span>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" />
          </label>
          <label className="field">
            <span>Password</span>
            <div className="field__password">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                autoComplete={isLogin ? "current-password" : "new-password"}
              />
              <button type="button" onClick={() => setShowPassword((s) => !s)} aria-label={showPassword ? "Hide password" : "Show password"}>
                {showPassword ? <FaEye /> : <FaEyeSlash />}
              </button>
            </div>
          </label>

          {message && (
            <p className={`notice notice--${message.type}`} role="status">
              {message.text}
            </p>
          )}

          <button type="submit" className="btn btn--primary btn--lg btn--block" disabled={busy}>
            {busy ? "One moment…" : isLogin ? "Log in" : "Create account"}
          </button>
        </form>

        <p className="muted small center">
          {isLogin ? "New here?" : "Already have an account?"}{" "}
          <button
            className="link-button"
            onClick={() => {
              setIsLogin(!isLogin);
              setMessage(null);
            }}
          >
            {isLogin ? "Create an account" : "Log in"}
          </button>
        </p>
      </div>
    </main>
  );
};

export default Account;
