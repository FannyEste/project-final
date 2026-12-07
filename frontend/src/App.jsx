import { useEffect } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import Navbar from "./components/NavBar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";
import Home from "./pages/Home";
import PhasePage from "./pages/PhasePage";
import Account from "./pages/Account";
import Community from "./pages/Community";
import Dashboard from "./pages/Dashboard";
import { useAuth } from "./hooks/authContext";

// Scroll to top on page change, or to #section when the link has a hash.
const ScrollManager = () => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const t = setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "smooth" }), 60);
      return () => clearTimeout(t);
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
};

const App = () => {
  const { user, loading } = useAuth();
  const location = useLocation();
  if (loading) return null;

  return (
    <>
      <ScrollManager />
      <Navbar />
      <div className="page">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/account" element={user ? <Navigate to={location.state?.from || "/dashboard"} replace /> : <Account />} />
        <Route path="/community" element={<ProtectedRoute><Community /></ProtectedRoute>} />
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/cycles/:phase" element={<PhasePage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      </div>
      <Footer />
    </>
  );
};

export default App;
