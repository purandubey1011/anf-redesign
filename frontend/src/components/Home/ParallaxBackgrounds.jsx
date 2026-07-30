import { useEffect } from "react";

const ParallaxBackgrounds = () => {
  useEffect(() => {
    const sections = [...document.querySelectorAll(".anf-parallax-section")];
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduceMotion || sections.length === 0) return undefined;

    let frame = 0;
    const update = () => {
      frame = 0;
      const viewportHeight = window.innerHeight;

      sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        const distanceFromCenter = rect.top + rect.height / 2 - viewportHeight / 2;
        const offset = Math.max(-85, Math.min(85, distanceFromCenter * -0.12));
        section.style.setProperty("--anf-parallax-y", `${offset.toFixed(2)}px`);
      });
    };

    const requestUpdate = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
    };
  }, []);

  return null;
};

export default ParallaxBackgrounds;
