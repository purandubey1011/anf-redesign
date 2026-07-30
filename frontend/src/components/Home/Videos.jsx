import { ArrowRight } from "lucide-react";

const videos = [
  {
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=88",
    title: "Experiencing Northeast India beyond the map",
    description:
      "Journey through the landscapes, cultures and communities of Northeast India with participants from North East on Wheels. Discover how an expedition can become an experience of learning, connection and national integration.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&w=1400&q=88",
    title:
      "Women on Wheels: journeys that inspire change",
    description:
      "Meet the women who stepped forward to explore new places, engage with communities and create conversations around confidence, leadership and participation.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1400&q=88",
    title:
      "Namaste Samvaad: conversations that build understanding",
    description:
      "Listen to inspiring voices from Northeast India share their experiences, perspectives and ideas on culture, leadership, society and nation-building.",
    credit: [
      "From participation to a Guinness World Record",
      "Discover the story of Lakshya and the power of collective purpose.",
    ],
  },
];

const Videos = () => {
  return (
    <section id="videos" className="min-h-[95vh] bg-white py-[5vh] text-[#050505]">
      <div className="mx-auto w-[90vw] lg:w-[76vw]">
        <div className="flex items-start justify-between">
          <h2
            className="text-[12vw] font-normal uppercase leading-none sm:text-[7vw] lg:text-[2.5vw]"
            style={{ fontFamily: "Impact, Arial Narrow, sans-serif" }}
          >
            Videos
          </h2>

          <a
            href="#all-videos"
            className="mt-[1vh] flex items-center gap-[0.7vw] text-[4.5vw] font-normal leading-none sm:text-[2.8vw] lg:text-[1.05vw]"
            style={{ fontFamily: '"Arial Narrow", Arial, sans-serif' }}
          >
            <span className="border-b border-[#050505] pb-[0.4vh]">
              See all videos
            </span>
            <ArrowRight className="size-[5vw] sm:size-[3vw] lg:size-[1.2vw]" strokeWidth={3} />
          </a>
        </div>

        <div className="mt-[7vh] flex flex-col gap-[7vh] lg:mt-[8vh] lg:flex-row lg:items-start lg:gap-[1.85vw]">
          {videos.map((video) => (
            <article key={video.title} className="w-full lg:w-[24.1vw]">
              <img
                src={video.image}
                alt=""
                className="h-[52vw] w-full rounded-[2vw] object-cover sm:h-[38vw] lg:h-[15vw] lg:rounded-[0.7vw]"
              />

              <h3
                className="mt-[3.5vh] text-[7vw] font-normal uppercase leading-[1.18] text-[#050505] underline decoration-[0.08vw] underline-offset-[0.4vw] sm:text-[4.5vw] lg:mt-[4.5vh] lg:text-[1.65vw]"
                style={{ fontFamily: "Impact, Arial Narrow, sans-serif" }}
              >
                <a href="#video">{video.title}</a>
              </h3>

              <p
                className="mt-[2.5vh] text-[4.8vw] font-medium leading-[1.38] text-[#050505] sm:text-[3vw] lg:text-[1.05vw]"
                style={{ fontFamily: "Source Serif 4, Georgia, serif" }}
              >
                {video.description}
              </p>

              {video.credit && (
                <p
                  className="mt-[2.8vh] text-[4.8vw] font-medium leading-[1.45] text-[#050505] sm:text-[3vw] lg:text-[1.05vw]"
                  style={{ fontFamily: "Source Serif 4, Georgia, serif" }}
                >
                  {video.credit.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </p>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Videos;

