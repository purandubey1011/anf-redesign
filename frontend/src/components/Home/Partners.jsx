import { useLayoutEffect, useRef, useState } from "react";

const Partners = () => {
  const [imagePath, setImagePath] = useState("");
  const imageRef = useRef(null);

  useLayoutEffect(() => {
    const imageFrame = imageRef.current;
    if (!imageFrame) return undefined;

    const updateImagePath = () => {
      const { width, height } = imageFrame.getBoundingClientRect();
      const radius = Math.min(
        76,
        Math.max(32, width * 0.086),
        height / 4,
      );
      const insetRight = width - radius;
      const lowerShoulder = height - radius * 2;
      const lowerInset = height - radius;

      setImagePath(
        [
          "M 0 0",
          `H ${insetRight}`,
          `V ${radius}`,
          `A ${radius} ${radius} 0 0 1 ${width} ${radius * 2}`,
          `V ${lowerShoulder}`,
          `A ${radius} ${radius} 0 0 1 ${insetRight} ${lowerInset}`,
          `V ${height}`,
          "H 0 Z",
        ].join(" "),
      );
    };

    updateImagePath();
    const resizeObserver = new ResizeObserver(updateImagePath);
    resizeObserver.observe(imageFrame);

    return () => resizeObserver.disconnect();
  }, []);

  return (
    <section id="partners" className="overflow-hidden bg-white py-12 text-[#050505] lg:py-[8.2vh]">
      <div className="mx-auto flex w-full max-w-[1920px] flex-col items-center justify-center lg:flex-row">
        <svg className="pointer-events-none absolute h-0 w-0" aria-hidden="true">
          <defs>
            <clipPath id="partners-image-clip" clipPathUnits="userSpaceOnUse">
              <path d={imagePath} />
            </clipPath>
          </defs>
        </svg>

        <div className="partners-gate-reveal relative aspect-[876/799] w-[94vw] overflow-hidden lg:w-1/2 lg:shrink-0">
          <div
            ref={imageRef}
            className="absolute inset-0 overflow-hidden"
            style={
              imagePath
                ? {
                    clipPath: "url(#partners-image-clip)",
                    WebkitClipPath: "url(#partners-image-clip)",
                  }
                : undefined
            }
          >
            <img
              src="https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1600&q=88"
              alt="People travelling through Northeast India"
              className="absolute inset-0 h-full w-full object-cover"
              style={{ objectPosition: "center" }}
            />
          </div>
        </div>

        <div className="flex flex-1 items-center justify-center self-stretch px-6 py-14 text-center lg:px-[5vw] lg:py-0">
          <div className="flex w-full flex-col items-center text-center lg:w-[36vw]">
            <h2
              className="w-full text-center text-[13vw] font-medium leading-[0.96] text-[#050505] sm:text-[8vw] lg:text-[3.5vw]"
              style={{ fontFamily: "Caveat, cursive" }}
            >
              <span className="block">Partners</span>
              <span className="block">in shared</span>
              <span className="block">purpose</span>
            </h2>

            <p className="mx-auto mt-8 font-serif text-[5.2vw] leading-[1.4] text-[#050505] sm:w-[72vw] sm:text-[3.2vw] lg:w-[32vw] lg:text-[1.04vw]">
              Discover the people and organisations collaborating with ANF to build connections, celebrate cultures and create lasting impact across Northeast India.
            </p>

            <a
              href="#partners"
              className="mt-7 inline-flex items-center justify-center rounded-lg bg-[#0f6b3d] px-6 py-2 font-sans text-[5vw] font-normal text-[#050505] transition-colors hover:bg-[#14884f] sm:text-[3vw] lg:text-[1.04vw]"
            >
              Learn more
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Partners;


