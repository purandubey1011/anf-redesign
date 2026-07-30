import { ArrowRight } from "lucide-react";

const facts = [
  { value: "[XX]", label: "States and Regions Connected" },
  { value: "[XX+]", label: "Communities Engaged" },
  { value: "[XX+]", label: "Participants" },
  { value: "[XX]", label: "Expeditions and Initiatives" },
  { value: "[XX+]", label: "Institutional Partnerships" },
  { value: "[XX]", label: "National Recognitions" },
  { value: "[XX]", label: "Reports and Publications" },
  { value: "[XX+]", label: "Stories and Experiences Documented" },
];

const FoundationFacts = () => {
  return (
    <section id="foundation-facts" className="min-h-[90vh] bg-white py-[9.7vh] text-[#050505]">
      <div className="mx-auto flex min-h-[70vh] w-[90vw] flex-col rounded-[6vw] bg-[#ffffff] px-[6vw] py-[8vh] lg:w-[82.65vw] lg:rounded-[3.15vw] lg:px-[3.2vw] lg:py-[13.8vh]">
        <div className="flex flex-col items-start justify-between gap-[4vh] sm:flex-row sm:gap-[4vw]">
          <h2
            className="text-[9vw] font-thin leading-none sm:text-[6vw] lg:text-[3.5vw]"
            style={{
              fontFamily: "Roboto Serif, Georgia, serif",
              fontWeight: 100,
              fontVariationSettings: '"wght" 100, "opsz" 72',
            }}
          >
            Impact at a glance
          </h2>

          <a
            href="#impact"
            className="flex shrink-0 items-center gap-[2vw] text-[3.8vw] font-light leading-none sm:mt-[1vh] sm:gap-[0.7vw] sm:text-[2.5vw] lg:text-[1.05vw]"
            style={{
              fontFamily: '"Roboto Condensed", "Arial Narrow", sans-serif',
              fontWeight: 100,
            }}
          >
            <span className="border-b border-[#050505] pb-[0.5vh]">
              More about our impact
            </span>
            <ArrowRight className="size-[4.5vw] sm:size-[3vw] lg:size-[1.2vw]" strokeWidth={2} />
          </a>
        </div>

        <p
          className="mt-[5.5vh] text-[4.5vw] font-light leading-[1.3] sm:text-[3vw] lg:text-[1.4vw]"
          style={{
            fontFamily: "Source Serif 4, Georgia, serif",
            fontWeight: 300,
          }}
        >
          Figures to be updated using the latest verified ANF records.
        </p>

        <div className="mt-[9vh] grid grid-cols-2 gap-x-[4vw] gap-y-[6vh] lg:mt-[10vh] lg:grid-cols-4 lg:gap-x-[2vw]">
          {facts.map((fact) => (
            <div key={fact.label} className="text-center">
              <span
                className="block text-[12vw] font-light leading-[0.95] sm:text-[8vw] lg:text-[3.5vw]"
                style={{
                  fontFamily: "Cormorant Garamond, Georgia, serif",
                  fontWeight: 100,
                }}
              >
                {fact.value}
              </span>
              <span
                className="mx-auto mt-[2vh] block max-w-[38vw] text-[4.5vw] font-light leading-[1.15] sm:max-w-[30vw] sm:text-[3vw] lg:mt-[2.5vh] lg:max-w-[15vw] lg:text-[1.25vw]"
                style={{
                  fontFamily: "Cormorant Garamond, Georgia, serif",
                  fontWeight: 300,
                }}
              >
                {fact.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FoundationFacts;

