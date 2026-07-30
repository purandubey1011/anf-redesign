const foundationLinks = [
  {
    title: "Our role",
    description:
      "Amazing Namaste Foundation brings together individuals, communities, institutions and ideas to strengthen awareness, integration and empowerment across Northeast India.",
    image:
      "https://images.unsplash.com/photo-1591451855781-9eb0f9726a33?auto=format&fit=crop&w=1400&q=88",
  },
  {
    title: "How we work",
    description:
      "Through expeditions, conversations, community engagement, documentation and partnerships, we transform ideas into experiences that inform, inspire and connect.",
    image:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1400&q=88",
  },
  {
    title: "Our initiatives",
    description:
      "Every ANF initiative is designed to create meaningful participation, encourage cultural exchange and strengthen connections between people and regions.",
    image:
      "https://images.unsplash.com/photo-1492725764893-90b379c2b6e7?auto=format&fit=crop&w=1400&q=88",
  },
];

const initiativeLinks = [
  {
    title: "North East on Wheels",
    description:
      "An experiential expedition platform connecting participants with the landscapes, cultures and communities of Northeast India through immersive journeys.",
    link: "Explore North East on Wheels",
  },
  {
    title: "Women on Wheels",
    description:
      "An initiative celebrating women's leadership, confidence and participation through journeys that inspire dialogue, discovery and cultural exchange.",
    link: "Discover Women on Wheels",
  },
  {
    title: "Lakshya",
    description:
      "A landmark citizen-participation initiative recognised with a Guinness World Record, demonstrating the strength of collective action and shared national purpose.",
    link: "Read the Lakshya story",
  },
  {
    title: "Namaste Samvaad",
    description:
      "A digital conversation platform featuring voices, perspectives and stories from across Northeast India.",
    link: "Watch Namaste Samvaad",
  },
  {
    title: "Namaste Awards",
    description:
      "Recognising individuals and organisations making meaningful contributions to society, culture, sustainability, leadership and nation-building.",
    link: "Explore Namaste Awards",
  },
];

const MoreAboutFoundation = () => {
  return (
    <section id="more-about-foundation" className="min-h-[100vh] bg-white py-[6.4vh] text-[#050505]">
      <div className="mx-auto flex w-[90vw] flex-col lg:w-[77.2vw]">
        <h2 className="text-[10vw] font-normal uppercase leading-none sm:text-[6vw] lg:text-[2.55vw] [font-family:Impact,Arial_Narrow,sans-serif]">
          More about ANF
        </h2>

        <div className="mt-[9.4vh] flex flex-col gap-[7vh] lg:flex-row lg:items-start lg:gap-[1.9vw]">
          {foundationLinks.map((item) => (
            <article key={item.title} className="flex w-full flex-col lg:w-[24.45vw]">
              <img
                src={item.image}
                alt=""
                className="h-[58vw] w-full rounded-[2vw] object-cover sm:h-[45vw] lg:h-[44vh] lg:rounded-[0.7vw]"
              />

              <h3 className="mt-[5vh] text-[7vw] font-normal uppercase leading-none sm:text-[4.5vw] lg:mt-[6vh] lg:text-[1.65vw] [font-family:Impact,Arial_Narrow,sans-serif]">
                {item.title}
              </h3>

              <p className="mt-[3vh] text-[4.8vw] font-light leading-[1.35] sm:text-[3vw] lg:text-[1.05vw] [font-family:Source_Serif_4,Georgia,serif]">
                {item.description}
              </p>

              <a
                href="#learn-more"
                className="mt-[3vh] w-fit border-b border-[#050505] pb-[0.5vh] text-[4.5vw] font-light leading-none sm:text-[2.8vw] lg:text-[0.95vw] [font-family:Roboto_Condensed,Arial_Narrow,sans-serif]"
              >
                Learn more
              </a>
            </article>
          ))}
        </div>

        <div id="work" className="mt-[12vh] border-t border-[#d5d8dc] pt-[8vh]">
          <h2 className="text-[10vw] font-normal uppercase leading-none sm:text-[6vw] lg:text-[2.55vw] [font-family:Impact,Arial_Narrow,sans-serif]">
            Our initiatives
          </h2>
          <div className="mt-[6vh] grid gap-[5vh] md:grid-cols-2 lg:grid-cols-3 lg:gap-[2vw]">
            {initiativeLinks.map((item) => (
              <article key={item.title} className="border-t border-[#050505] pt-[3vh]">
                <h3 className="text-[6.5vw] font-normal uppercase leading-[1.05] sm:text-[3.8vw] lg:text-[1.45vw] [font-family:Impact,Arial_Narrow,sans-serif]">
                  {item.title}
                </h3>
                <p className="mt-[2vh] text-[4.7vw] font-light leading-[1.35] sm:text-[2.8vw] lg:text-[1vw] [font-family:Source_Serif_4,Georgia,serif]">
                  {item.description}
                </p>
                <a
                  href="#learn-more"
                  className="mt-[2.5vh] inline-block border-b border-[#050505] pb-[0.5vh] text-[4.3vw] font-light leading-none sm:text-[2.6vw] lg:text-[0.9vw] [font-family:Roboto_Condensed,Arial_Narrow,sans-serif]"
                >
                  {item.link}
                </a>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-[12vh] grid gap-[8vh] border-t border-[#d5d8dc] pt-[8vh] lg:grid-cols-2 lg:gap-[5vw]">
          <div>
            <h2 className="text-[10vw] font-normal uppercase leading-none sm:text-[6vw] lg:text-[2.55vw] [font-family:Impact,Arial_Narrow,sans-serif]">
              Collaborating for greater impact
            </h2>
            <p className="mt-[3vh] text-[5vw] font-light leading-[1.35] sm:text-[3vw] lg:text-[1.1vw] [font-family:Source_Serif_4,Georgia,serif]">
              ANF works with ministries, government institutions, educational organisations, civil society groups, cultural organisations, corporate partners and community leaders who share our commitment to building stronger connections and greater opportunities.
            </p>
            <a href="#partners" className="mt-[3vh] inline-block border-b border-[#050505] pb-[0.5vh] text-[4.5vw] font-light leading-none sm:text-[2.8vw] lg:text-[0.95vw] [font-family:Roboto_Condensed,Arial_Narrow,sans-serif]">
              View all partnerships
            </a>
          </div>
          <div>
            <h2 className="text-[10vw] font-normal uppercase leading-none sm:text-[6vw] lg:text-[2.55vw] [font-family:Impact,Arial_Narrow,sans-serif]">
              Be part of the story
            </h2>
            <p className="mt-[3vh] text-[5vw] font-light leading-[1.35] sm:text-[3vw] lg:text-[1.1vw] [font-family:Source_Serif_4,Georgia,serif]">
              Whether you are an individual, institution, volunteer, community organisation or corporate partner, there are many ways to contribute to ANF's mission.
            </p>
            <div className="mt-[3vh] flex flex-wrap gap-4">
              <a href="#get-involved" className="rounded-lg bg-[#0f6b3d] px-5 py-3 text-[4.5vw] font-semibold text-[#050505] sm:text-[2.6vw] lg:text-[0.95vw]">
                Get involved
              </a>
              <a href="#partner" className="rounded-lg border border-[#050505] px-5 py-3 text-[4.5vw] font-semibold text-[#050505] sm:text-[2.6vw] lg:text-[0.95vw]">
                Partner with ANF
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MoreAboutFoundation;

