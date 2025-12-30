"use client";

import SectionTitle from "../Common/SectionTitle";

export default function Video() {
  return (
    <>
      <section className="relative z-10 py-16 md:py-20 lg:py-28">
        <div className="container">
          <SectionTitle
            title="Vozes invisíveis, realidades escondidas"
            paragraph="Pessoas como Maria enfrentam pobreza e indiferença. Conhecer suas histórias é o primeiro passo para enxergar o que muitos ignoram."
            center
            mb="80px"
          />
        </div>

        <div className="relative mx-auto max-w-[770px] overflow-hidden rounded-md">
          <div className="aspect-video w-full">
            <iframe
              className="h-full w-full"
              src="https://www.youtube.com/embed/Fb_Z-Ty1Eh4"
              title="YouTube video"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      </section>
    </>
  );
}
