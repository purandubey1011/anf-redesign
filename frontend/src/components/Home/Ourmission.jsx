import { useEffect, useRef, useState } from "react";

const missionCards = [
  {
    image: "https://images.unsplash.com/photo-1579165466741-7f35e4755660?auto=format&fit=crop&w=900&q=80",
    accent: "work",
    copy: "We create journeys, conversations and collaborative initiatives that help people discover Northeast India, build meaningful connections and contribute to a more integrated society.",
    link: "Learn more about our work",
  },
  {
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80",
    accent: "story",
    copy: "Amazing Namaste Foundation was established with a belief that understanding begins when people meet, listen, experience and learn from one another.",
    link: "Explore our story",
  },
];

const missionStatement = "Our mission is to strengthen awareness, integration and empowerment by connecting people, cultures, communities, institutions and ideas through shared experiences.";

const OurMission = () => {
  const [statementVisible, setStatementVisible] = useState(false);
  const statementRef = useRef(null);

  useEffect(() => {
    const statement = statementRef.current;
    if (!statement) return undefined;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStatementVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setStatementVisible(true);
        observer.disconnect();
      },
      { threshold: 0.25, rootMargin: "0px 0px -10%" },
    );

    observer.observe(statement);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="bg-[#ffffff] py-[12vh] text-[#050505]">
      <div className="mx-auto flex w-[90vw] flex-col items-center lg:w-[75.5vw]">
        <div className="flex w-full flex-col items-center text-center lg:w-[62.5vw]">
          <p className="mb-6 text-[4vw] font-semibold uppercase tracking-[0.18em] text-[#0f6b3d] sm:text-[2.2vw] lg:text-[0.9vw]">Our Mission</p>
          <h2
            ref={statementRef}
            className={`mission-statement text-[10vw] font-thin leading-[1.08] tracking-normal sm:text-[6vw] lg:text-[3.55vw] [font-family:Cormorant_Garamond,serif] ${statementVisible ? "is-visible" : ""}`}
            aria-label={missionStatement}
          >
            {missionStatement.split(" ").map((word, index) => (
              <span key={`${word}-${index}`} className="mission-word" style={{ "--word-index": index }} aria-hidden="true">
                {word}{" "}
              </span>
            ))}
          </h2>

          <a href="#about" className="mt-[5vh] rounded-xl border border-[#0f6b3d] px-4 py-3 text-[4.2vw] font-semibold text-black transition-colors hover:bg-[#0f6b3d] hover:text-white sm:text-[2.8vw] lg:text-[0.94vw]">Learn more about our purpose</a>
        </div>

        <div className="mt-[12vh] flex w-full flex-col gap-[7vh] lg:flex-row lg:gap-[4.17vw]">
          {missionCards.map((card) => (
            <article key={card.accent} className="flex w-full flex-col gap-[4vh] sm:flex-row lg:w-[35.7vw] lg:gap-[1.67vw]">
              <img src={card.image} alt="" className="h-[52vw] w-full shrink-0 rounded-xl object-cover sm:h-[28vw] sm:w-[44%] lg:h-[21.7vh] lg:w-[16.15vw]" />
              <div className="flex flex-col lg:w-[16.67vw]">
                <h3 className="text-[8vw] leading-none text-[#050505] sm:text-[4.5vw] lg:text-[1.67vw] [font-family:Cormorant_Garamond,serif]">
                  <span className="font-semibold not-italic">Our</span>{" "}<span className="font-light italic">{card.accent}</span>
                </h3>
                <p className="mt-4 text-[4.8vw] leading-[1.5] sm:text-[2.8vw] lg:text-[0.89vw] [font-family:Cormorant_Garamond,serif]">{card.copy}</p>
                <a href="#work" className="mt-5 w-fit border-b border-[#050505] text-[4.5vw] font-medium text-[#050505] sm:text-[2.7vw] lg:text-[0.94vw]">{card.link}</a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurMission;
