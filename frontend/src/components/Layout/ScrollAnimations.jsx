import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import "./scroll-animations.css";

const revealSelectors = [
  ".premium-home section:not(.premium-hero) .premium-kicker",
  ".premium-home section:not(.premium-hero) h2",
  ".premium-intro-bottom",
  ".premium-manifesto-copy > p:not(.premium-kicker)",
  ".premium-signature",
  ".premium-manifesto-image",
  ".culture-principles article",
  ".premium-program-card",
  ".premium-section-head > p",
  ".journey-map-intro",
  ".tapestry-state",
  ".editorial-section-head > p",
  ".field-story-card",
  ".field-stories-section > .premium-pill",
  ".join-journey-section > div",
  ".institution-story-photo",
  ".institution-story blockquote",
  ".institution-story .story-body",
  ".community-gallery figure",
  ".premium-stat-grid > div",
  ".impact-footnote",
  ".partner-marquee-head > div",
  ".partner-logo-card",
  ".update-card",
  ".latest-updates-section > .premium-pill",
  ".legacy-grid article",
  ".premium-final-cta > *",
  ".subpage-hero__copy > *",
  ".subpage-hero__image",
  ".subpage-content article",
  ".subpage-cta > *",
];

const staggerContainers = [
  ".culture-principles article",
  ".premium-program-grid .premium-program-card",
  ".cultural-tapestry .tapestry-state",
  ".field-story-grid .field-story-card",
  ".premium-stat-grid > div",
  ".partner-logo-grid .partner-logo-card",
  ".legacy-grid article",
  ".community-gallery figure",
  ".updates-grid .update-card",
  ".subpage-content article",
];

const mediaSelectors = [
  ".premium-manifesto-image",
  ".institution-story-photo",
  ".community-gallery figure",
  ".subpage-hero__image",
];

const cardSelectors = [
  ".culture-principles article",
  ".premium-program-card",
  ".tapestry-state",
  ".field-story-card",
  ".premium-stat-grid > div",
  ".partner-logo-card",
  ".legacy-grid article",
  ".update-card",
  ".subpage-content article",
];

const ScrollAnimations = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const headers = [...document.querySelectorAll(".premium-nav, .site-page-header")];
    const updateHeader = () => headers.forEach((header) => header.classList.toggle("is-scrolled", window.scrollY > 24));
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
    const elements = [...document.querySelectorAll(revealSelectors.join(","))];

    elements.forEach((element) => {
      element.classList.add("scroll-reveal");
      element.style.setProperty("--reveal-delay", "0ms");

      if (element.matches(mediaSelectors.join(","))) {
        element.classList.add("scroll-reveal--media");
      } else if (element.matches(cardSelectors.join(","))) {
        element.classList.add("scroll-reveal--card");
      } else if (element.matches("h2, blockquote")) {
        element.classList.add("scroll-reveal--heading");
      }
    });

    staggerContainers.forEach((selector) => {
      document.querySelectorAll(selector).forEach((element, index) => {
        element.style.setProperty("--reveal-delay", `${(index % 6) * 85}ms`);
      });
    });

    if (reduceMotion || !("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return () => window.removeEventListener("scroll", updateHeader);
    }

    const exitTimers = new Map();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const pendingExit = exitTimers.get(entry.target);
          if (entry.isIntersecting) {
            if (pendingExit) window.clearTimeout(pendingExit);
            exitTimers.delete(entry.target);
            entry.target.classList.add("is-visible");
            return;
          }

          if (pendingExit) window.clearTimeout(pendingExit);
          const timer = window.setTimeout(() => {
            entry.target.classList.remove("is-visible");
            exitTimers.delete(entry.target);
          }, 180);
          exitTimers.set(entry.target, timer);
        });
      },
      { rootMargin: "-4% 0px -8%", threshold: 0.12 },
    );

    elements.forEach((element) => observer.observe(element));
    return () => {
      observer.disconnect();
      exitTimers.forEach((timer) => window.clearTimeout(timer));
      window.removeEventListener("scroll", updateHeader);
    };
  }, [pathname]);

  return null;
};

export default ScrollAnimations;
