import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

const ideaGroups = [
  {
    label: "Culture",
    cards: [
      {
        image:
          "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=88",
        title: "How can a journey bring people closer?",
        copy: "Discover how North East on Wheels transforms travel into an opportunity to experience local cultures, engage with communities and understand Northeast India beyond geography.",
      },
      {
        image:
          "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=1200&q=88",
        title: "Can a conversation change the way we see a region?",
        copy: "Meet the voices featured through Namaste Samvaad and discover the stories, ideas and experiences shaping Northeast India today.",
      },
    ],
  },
  {
    label: "Community Stories",
    cards: [
      {
        image:
          "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1200&q=88",
        title: "What happens when communities welcome the journey?",
        copy: "Explore stories of participation, exchange and hospitality that turn travel into meaningful understanding.",
      },
      {
        image:
          "https://images.unsplash.com/photo-1521791055366-0d553872125f?auto=format&fit=crop&w=1200&q=88",
        title: "How do partnerships create lasting impact?",
        copy: "See how institutions, communities and individuals work together to create greater awareness, understanding and opportunity.",
      },
    ],
  },
  {
    label: "Women",
    cards: [
      {
        image:
          "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1200&q=88",
        title: "What happens when women take the lead?",
        copy: "Explore how Women on Wheels creates space for confidence, leadership, cultural exchange and meaningful participation through shared journeys.",
      },
      {
        image:
          "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=88",
        title: "How does participation inspire leadership?",
        copy: "Meet the women using travel, dialogue and discovery to build confidence and open new conversations.",
      },
    ],
  },
];

const Ideas = () => {
  const [activeGroup, setActiveGroup] = useState(0);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const move = (direction) => {
    setActiveGroup(
      (current) =>
        (current + direction + ideaGroups.length) % ideaGroups.length,
    );
  };

  const subscribe = (event) => {
    event.preventDefault();
    if (email.trim()) setSubscribed(true);
  };

  return (
    <section
      id="ideas"
      className="relative overflow-x-clip bg-white lg:pb-[26.67vw]"
    >
      <div className="min-h-[110vh] bg-[#050505] py-16 text-white lg:min-h-[53.65vw] lg:pb-[5.83vw] lg:pt-[5.21vw]">
        <div className="mx-auto w-[90vw] lg:w-[80vw]">
        <div className="mb-14 flex items-start justify-between lg:mb-[4.43vw]">
          <h2
            className="text-[14vw] font-black uppercase leading-none sm:text-[8vw] lg:text-[3.75vw]"
            style={{ fontFamily: "Impact, Arial Narrow, sans-serif" }}
          >
            Stories & Insights
          </h2>

          <a
            href="#all-ideas"
            className="mt-4 inline-flex items-center gap-3 text-[4vw] font-normal sm:text-[2.5vw] lg:mt-[1.46vw] lg:text-[0.94vw]"
            style={{ fontFamily: '"Arial Narrow", Arial, sans-serif' }}
          >
            Read more stories & insights
            <ArrowRight size={27} strokeWidth={3} />
          </a>
        </div>

        <div className="flex flex-col gap-12 lg:flex-row lg:gap-[4.167vw]">
          <div
            className="flex flex-wrap gap-x-7 gap-y-3 lg:w-[21.875vw] lg:shrink-0 lg:flex-col lg:items-start lg:gap-0"
            role="tablist"
            aria-label="Story categories"
          >
            {ideaGroups.map((group, index) => (
              <button
                key={group.label}
                type="button"
                role="tab"
                aria-selected={activeGroup === index}
                onClick={() => setActiveGroup(index)}
                className={`text-left text-[5.5vw] font-black leading-[1.6] transition-colors sm:text-[3.2vw] lg:text-[1.667vw] ${
                  activeGroup === index
                    ? "text-white"
                    : "text-[#9faaa4] hover:text-white"
                }`}
                style={{
                  fontFamily: "Impact, Arial Narrow, sans-serif",
                }}
              >
                {group.label}
              </button>
            ))}
          </div>

          <div className="relative min-w-0 flex-1">
            <button
              type="button"
              onClick={() => move(-1)}
              className="absolute left-[-3vw] top-[12vw] z-20 flex size-12 items-center justify-center rounded-lg bg-[#050505] text-white transition-colors hover:bg-[#111111] sm:left-[-2vw] sm:top-[9vw] lg:left-[-1.35vw] lg:top-[5.52vw] lg:size-[2.71vw]"
              aria-label="Previous stories"
            >
              <ArrowLeft size={25} strokeWidth={3} />
            </button>

            <div key={activeGroup} className="flex flex-col gap-8 md:flex-row lg:gap-[1.875vw]">
              {ideaGroups[activeGroup].cards.map((card, index) => (
                <article key={card.title} className="min-w-0 flex-1">
                  <div className="aspect-video overflow-hidden rounded-xl bg-[#050505]">
                    <img
                      src={card.image}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <h3
                    className="mt-[3vh] text-[6.5vw] font-black uppercase leading-[1.16] text-white sm:text-[3.8vw] lg:mt-[1.563vw] lg:text-[1.667vw]"
                    style={{
                      fontFamily:
                        "Impact, Arial Narrow, sans-serif",
                    }}
                  >
                    {card.title}
                  </h3>

                  <p
                    className="mt-4 text-[4.5vw] font-semibold leading-[1.42] text-[#ffffff] sm:text-[2.7vw] lg:mt-[1.04vw] lg:text-[1.04vw]"
                    style={{ fontFamily: "Source Serif 4, Georgia, serif" }}
                  >
                    {card.copy}
                  </p>

                  {index === 1 && (
                    <button
                      type="button"
                      onClick={() => move(1)}
                      className="absolute right-[-3vw] top-[12vw] z-20 flex size-12 items-center justify-center rounded-lg bg-[#0f6b3d] text-[#050505] transition-colors hover:bg-[#14884f] sm:right-[-2vw] sm:top-[9vw] lg:right-[-1.35vw] lg:top-[5.52vw] lg:size-[2.71vw]"
                      aria-label="Next stories"
                    >
                      <ArrowRight size={25} strokeWidth={3} />
                    </button>
                  )}
                </article>
              ))}
            </div>
          </div>
        </div>
        </div>
      </div>

      <div className="relative z-30 mx-auto -mt-16 mb-20 flex w-[92vw] flex-col gap-10 rounded-[8vw] bg-[#0f6b3d] px-[8vw] py-[7vh] text-[#050505] sm:w-[88vw] sm:rounded-[5vw] sm:px-[6vw] lg:absolute lg:bottom-[5.21vw] lg:left-1/2 lg:mt-0 lg:mb-0 lg:min-h-[26.67vw] lg:w-[82.65vw] lg:-translate-x-1/2 lg:flex-row lg:gap-[4.69vw] lg:rounded-[3.125vw] lg:px-[6.35vw] lg:py-[6.88vw]">
        <div className="lg:w-[31.25vw]">
          <h2
            className="text-[9vw] font-normal uppercase leading-none sm:text-[5.5vw] lg:text-[2.5vw]"
            style={{ fontFamily: "Impact, Arial Narrow, sans-serif" }}
          >
            Get the Namaste newsletter
          </h2>

          <p
            className="mt-8 text-[5vw] font-medium leading-[1.32] sm:text-[3vw] lg:mt-[2.08vw] lg:text-[1.46vw]"
            style={{ fontFamily: "Source Serif 4, Georgia, serif" }}
          >
            Discover stories, journeys, conversations and partnerships creating meaningful connections across Northeast India. Receive selected updates, inspiring experiences and the latest news from Amazing Namaste Foundation.
          </p>
        </div>

        <div className="lg:w-[34.01vw] lg:pt-[1.04vw]">
          <form onSubmit={subscribe} className="flex flex-col sm:flex-row">
            <label htmlFor="namaste-email" className="sr-only">
              Email address
            </label>
            <input
              id="namaste-email"
              type="email"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                setSubscribed(false);
              }}
              placeholder="Email address"
              required
              className="h-[14vw] min-w-0 flex-1 rounded-t-lg border border-[#0f6b3d] bg-white px-7 text-[4.5vw] text-[#050505] outline-none placeholder:text-[#2f3a34] focus:border-[#050505] sm:h-[7vw] sm:rounded-l-lg sm:rounded-tr-none sm:text-[2.5vw] lg:h-[3.125vw] lg:text-[0.94vw]"
              style={{ fontFamily: '"Arial Narrow", Arial, sans-serif' }}
            />
            <button
              type="submit"
              className="h-[14vw] shrink-0 rounded-b-lg bg-[#050505] px-10 text-[5vw] font-semibold text-white transition-colors hover:bg-[#0f6b3d] sm:h-[7vw] sm:min-w-[24vw] sm:rounded-l-none sm:rounded-r-lg sm:text-[2.7vw] lg:h-[3.125vw] lg:min-w-[9vw] lg:text-[1.04vw]"
              style={{ fontFamily: '"Arial Narrow", Arial, sans-serif' }}
            >
              {subscribed ? "Subscribed" : "Subscribe"}
            </button>
          </form>

          <p
            className="mt-7 text-[3.5vw] leading-[1.35] text-[#1e2a24] sm:text-[2vw] lg:text-[0.94vw]"
            style={{ fontFamily: '"Arial Narrow", Arial, sans-serif' }}
          >
            This site is protected by reCAPTCHA and the Google{" "}
            <a href="#privacy" className="underline underline-offset-2">
              Privacy Policy
            </a>{" "}
            and{" "}
            <a href="#terms" className="underline underline-offset-2">
              Terms of Service
            </a>{" "}
            apply. By submitting your email address, you agree to the Amazing Namaste Foundation{" "}
            <a href="#privacy" className="underline underline-offset-2">
              Privacy Policy
            </a>
            .
          </p>

          <p className="sr-only" aria-live="polite">
            {subscribed ? "Subscription confirmed." : ""}
          </p>
        </div>
      </div>
    </section>
  );
};

export default Ideas;

