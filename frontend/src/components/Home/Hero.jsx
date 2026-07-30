import { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  ChevronDown,
  ChevronUp,
  Menu,
  Pause,
  Play,
  X,
} from "lucide-react";

const slides = [
  {
    image:
      "https://images.unsplash.com/photo-1591451855781-9eb0f9726a33?auto=format&fit=crop&w=2200&q=90",
    position: "center 40%",
    title: "Discover Northeast India",
    titleLines: ["Discover", "Northeast India"],
    copy: "Connect with its people. Experience its spirit.",
    button: "Explore our journey",
  },
  {
    image:
      "https://images.unsplash.com/photo-1489493585363-d69421e0edd3?auto=format&fit=crop&w=2200&q=90",
    position: "center",
    title: "Experience the spirit of Northeast India",
    titleLines: ["Experience the spirit", "of Northeast India"],
    copy: "Amazing Namaste Foundation creates meaningful journeys, conversations and collaborations that bring people closer to Northeast India and to one another.",
    button: "Explore our journeys",
  },
  {
    image:
      "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=2200&q=90",
    position: "center",
    title: "Be part of the story",
    titleLines: ["Be part of", "the story"],
    copy: "Together, we can celebrate diversity, build stronger connections and create opportunities that inspire lasting impact.",
    button: "Get involved",
  },
];

const Hero = () => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [tankPath, setTankPath] = useState("");
  const heroRef = useRef(null);

  useLayoutEffect(() => {
    const hero = heroRef.current;
    if (!hero) return undefined;

    const updateTankPath = () => {
      const { width, height } = hero.getBoundingClientRect();
      const radius = Math.min(
        76,
        Math.max(28, width * 0.045),
        height / 4,
      );
      const right = width - radius;
      const lowerSide = height - radius * 2;
      const lowerInset = height - radius;

      setTankPath(
        [
          `M ${radius} 0`,
          `H ${right}`,
          `V ${radius}`,
          `A ${radius} ${radius} 0 0 1 ${width} ${radius * 2}`,
          `V ${lowerSide}`,
          `A ${radius} ${radius} 0 0 1 ${right} ${lowerInset}`,
          `V ${height}`,
          `H ${radius}`,
          `V ${lowerInset}`,
          `A ${radius} ${radius} 0 0 1 0 ${lowerSide}`,
          `V ${radius * 2}`,
          `A ${radius} ${radius} 0 0 1 ${radius} ${radius}`,
          "V 0 Z",
        ].join(" "),
      );
    };

    updateTankPath();
    const resizeObserver = new ResizeObserver(updateTankPath);
    resizeObserver.observe(hero);

    return () => resizeObserver.disconnect();
  }, []);

  useEffect(() => {
    if (!isPlaying) return undefined;

    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, 6500);

    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const changeSlide = (direction) => {
    setActiveSlide(
      (current) => (current + direction + slides.length) % slides.length,
    );
  };

  return (
    <section className="overflow-hidden bg-white pt-[11vh] text-[#050505]">
      <header className="fixed left-0 right-0 top-0 z-50 mx-auto flex h-[11vh] w-full items-center justify-between border-b border-black/10 bg-white px-[5vw] shadow-[0_8px_30px_rgba(17,21,19,0.06)] md:px-[8vw] lg:px-[11.5vw]">
        <a
          href="/"
          className="max-w-[62vw] font-serif text-[7vw] font-medium leading-none tracking-normal text-[#050505] sm:text-[4.5vw] lg:max-w-none lg:text-[1.67vw]"
          aria-label="Amazing Namaste Foundation home"
        >
          Amazing Namaste Foundation
        </a>

        <nav className="hidden items-center gap-[1.67vw] text-[0.94vw] font-semibold lg:flex">
          {[
            ["Contact", "/contact"],
          ].map(([label, href]) => (
            <a key={label} href={href} className="group flex items-center gap-1">
              {label}
              <ChevronDown
                size={21}
                strokeWidth={2.5}
                className="transition-transform group-hover:translate-y-0.5"
              />
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="flex size-11 items-center justify-center lg:hidden"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

        {menuOpen && (
          <nav className="absolute left-0 top-full flex w-full flex-col bg-[#0f6b3d] px-1 pb-7 pt-4 text-[5.5vw] font-semibold shadow-lg sm:text-[3.2vw] lg:hidden">
            <a href="/contact" className="border-t border-black/20 py-4">Contact</a>
          </nav>
        )}
      </header>

      <div className="pb-0 lg:pb-9">
        <svg className="pointer-events-none absolute h-0 w-0" aria-hidden="true">
          <defs>
            <clipPath id="hero-tank-clip" clipPathUnits="userSpaceOnUse">
              <path d={tankPath} />
            </clipPath>
          </defs>
        </svg>

        <div className="hero-reveal-wrap relative mx-auto h-[76vh] min-h-[560px] w-full overflow-hidden sm:h-[78vh] lg:h-[82vh] lg:min-h-[640px] lg:w-[90vw]">
          <div
            ref={heroRef}
            className="hero-gate relative h-full min-h-full w-full overflow-hidden"
          style={
            tankPath
              ? {
                  clipPath: "url(#hero-tank-clip)",
                  WebkitClipPath: "url(#hero-tank-clip)",
                }
              : undefined
          }
        >
          {slides.map((slide, index) => (
            <img
              key={slide.image}
              src={slide.image}
              alt="Nature landscape in Northeast India"
              className={`absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-1000 ease-out ${
                index === activeSlide
                  ? "scale-100 opacity-100"
                  : "pointer-events-none scale-[1.04] opacity-0"
              }`}
              style={{ objectPosition: slide.position }}
            />
          ))}

          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,9,16,.88)_0%,rgba(5,9,16,.68)_42%,rgba(5,9,16,.2)_76%,rgba(5,9,16,.08)_100%)]" />

          <div key={activeSlide} className="hero-copy absolute left-[6vw] right-[16vw] top-[18%] z-10 text-white sm:left-[8vw] sm:right-[12vw] lg:left-[12.8%] lg:right-auto lg:top-[27%] lg:w-[50vw]">
            <h1 className="hero-title text-[12vw] font-black uppercase leading-[1.04] sm:text-[8vw] lg:w-[46.875vw] lg:text-[3.65vw]">
              {slides[activeSlide].titleLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h1>
            <p className="mt-7 font-serif text-[5vw] font-semibold leading-[1.45] sm:text-[3.2vw] lg:w-[43.75vw] lg:text-[1.3vw]">
              {slides[activeSlide].copy}
            </p>
            <a
              href="/contact"
              className="mt-7 inline-flex min-h-[7vh] items-center justify-center rounded-lg bg-[#0f6b3d] px-8 text-center text-[4.5vw] font-semibold text-[#ffffff] transition-colors hover:bg-[#14884f] sm:min-w-[42vw] sm:text-[2.8vw] lg:min-w-[16.77vw] lg:text-[1.09vw]"
            >
              {slides[activeSlide].button}
            </a>
          </div>

          <div className="absolute bottom-24 right-5 z-20 flex flex-col items-center gap-5 sm:right-9 lg:bottom-auto lg:right-[5.4%] lg:top-[47%] lg:-translate-y-1/2">
            {slides.map((slide, index) => (
              <button
                key={slide.title}
                type="button"
                onClick={() => setActiveSlide(index)}
                className={`size-5 rounded-full border-2 transition-colors ${
                  index === activeSlide
                    ? "border-[#0f6b3d] bg-[#0f6b3d]"
                    : "border-white bg-transparent"
                }`}
                aria-label={`Show slide ${index + 1}`}
                aria-current={index === activeSlide}
              />
            ))}
            <div className="mt-1 flex flex-col">
              <button type="button" onClick={() => changeSlide(-1)} className="flex size-8 items-center justify-center text-white" aria-label="Previous slide">
                <ChevronUp size={30} strokeWidth={2.2} />
              </button>
              <button type="button" onClick={() => changeSlide(1)} className="flex size-8 items-center justify-center text-white" aria-label="Next slide">
                <ChevronDown size={30} strokeWidth={2.2} />
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsPlaying((playing) => !playing)}
            className="absolute bottom-8 right-5 z-20 flex size-11 items-center justify-center rounded-full bg-[#050505]/70 text-white backdrop-blur-sm sm:right-9 lg:right-[5.4%]"
            aria-label={isPlaying ? "Pause slideshow" : "Play slideshow"}
          >
            {isPlaying ? <Pause size={19} fill="currentColor" /> : <Play size={19} fill="currentColor" />}
          </button>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;



