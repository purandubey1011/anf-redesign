import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import anfLogo from "../../assets/brand/anf-logo.png";
import "./gate-loader.css";

const GateLoader = () => {
  const [visible, setVisible] = useState(true);
  const [docked, setDocked] = useState(false);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const navLogo = document.querySelector("[data-anf-nav-logo]");
    const nav = navLogo?.closest("header");

    if (!reduceMotion) nav?.classList.add("nav-intro-pending");

    const dockTimer = window.setTimeout(() => {
      setDocked(true);
      nav?.classList.add("nav-intro-docked");
    }, reduceMotion ? 0 : 2000);

    const timer = window.setTimeout(() => {
      setVisible(false);
    }, reduceMotion ? 180 : 2300);

    const cleanupTimer = window.setTimeout(() => {
      nav?.classList.remove("nav-intro-pending", "nav-intro-docked");
    }, reduceMotion ? 180 : 2850);

    return () => {
      window.clearTimeout(dockTimer);
      window.clearTimeout(timer);
      window.clearTimeout(cleanupTimer);
      nav?.classList.remove("nav-intro-pending", "nav-intro-docked");
    };
  }, []);

  if (!visible) return null;

  return createPortal(
    <div className="gate-loader" role="status" aria-label="Loading Amazing Namaste Foundation">
      <div className={`gate-loader__brand${docked ? " is-docked" : ""}`} aria-hidden="true">
        <img src={anfLogo} alt="" width="1077" height="379" />
      </div>
      <div className="gate-loader__portal" aria-hidden="true">
        <div className="gate-loader__panel gate-loader__panel--left" />
        <div className="gate-loader__panel gate-loader__panel--right" />
        <div className="gate-loader__panel gate-loader__panel--up" />
      </div>
    </div>,
    document.body,
  );
};

export default GateLoader;
