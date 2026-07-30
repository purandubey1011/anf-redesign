import { Link, useLocation } from "react-router-dom";
import { ArrowRight, Menu, X } from "lucide-react";
import { useState } from "react";
import anfLogo from "../../assets/brand/anf-logo.png";
import awardsLogo from "../../assets/brand/namaste-awards-colour-logo.png";
import "./brand.css";

const awardsNavItems = [
  ["About", "#aboutWithoutAward"],
  ["Categories", "#categories"],
  ["Nomination", "#nomination-process"],
  ["Dates", "#important-dates"],
  ["Jury", "#jury"],
];

const SiteHeader = () => {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const isAwardsPage = pathname === "/" || pathname === "/namaste-awards";
  const navItems = isAwardsPage ? awardsNavItems : [];
  const openNomination = (event) => {
    event.preventDefault();
    window.dispatchEvent(new CustomEvent("open-nomination-modal"));
  };

  return (
    <header className={`site-page-header${isAwardsPage ? " site-page-header--awards" : ""}`}>
      <Link
        to={isAwardsPage ? "/namaste-awards" : "/"}
        className="site-page-brand"
        aria-label={isAwardsPage ? "NAMASTE Awards home" : "Amazing Namaste Foundation home"}
        data-anf-nav-logo
      >
        <img
          className={`anf-brand-logo${isAwardsPage ? " awards-nav-logo" : ""}`}
          src={isAwardsPage ? awardsLogo : anfLogo}
          alt={isAwardsPage ? "NAMASTE Awards" : "Amazing Namaste Foundation"}
        />
      </Link>

      <nav className="site-page-nav" aria-label="Primary navigation">
        {isAwardsPage && (
          <Link
            to="/"
            className="site-page-foundation-logo"
            aria-label="Amazing Namaste Foundation home"
          >
            <img src={anfLogo} alt="Amazing Namaste Foundation" />
          </Link>
        )}
        {navItems.map(([label, href]) => (
          <a key={label} href={href}>{label}</a>
        ))}
      </nav>

      <div className="site-page-actions">
        {isAwardsPage ? (
          <a href="#nominate" className="site-page-cta site-page-cta--nominate" onClick={openNomination}>
            Nominate <ArrowRight size={17} aria-hidden="true" />
          </a>
        ) : (
          <Link to="/contact" className="site-page-cta">Contact us</Link>
        )}
        <button
          type="button"
          className="site-page-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <nav className="site-page-mobile" aria-label="Mobile navigation">
          {navItems.map(([label, href]) => (
            <a key={label} href={href} onClick={() => setOpen(false)}>{label}</a>
          ))}
          {isAwardsPage ? (
            <a
              href="#nominate"
              onClick={(event) => {
                setOpen(false);
                openNomination(event);
              }}
            >
              Nominate <ArrowRight size={17} aria-hidden="true" />
            </a>
          ) : (
            <Link to="/contact" onClick={() => setOpen(false)}>Contact</Link>
          )}
        </nav>
      )}
    </header>
  );
};

export default SiteHeader;
