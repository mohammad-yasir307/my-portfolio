import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const photos = [
  {
    id: "01",
    title: "THE PRESENCE",
    subtitle: "A different perspective.",
    description:
      "Beyond the screens, the code, and the digital world — there's a person behind it all.",
    image: "/images/Personal/about-fullbody.jpeg",
  },
  {
    id: "02",
    title: "THE MOMENT",
    subtitle: "Beyond the ordinary.",
    description:
      "Every moment has its own story. Some are created, others are simply lived.",
    image: "/images/Personal/gallery-standing.jpeg",
  },
  {
    id: "03",
    title: "THE ANGLE",
    subtitle: "Another side of the story.",
    description:
      "Different perspectives, new experiences, and a constant desire to explore.",
    image: "/images/Personal/gallery-sideangle.jpeg",
  },
  {
    id: "04",
    title: "THE REAL SIDE",
    subtitle: "Unfiltered. Unscripted. Me.",
    description:
      "Not everything is about pixels and perfection. Sometimes, it's about being yourself.",
    image: "/images/Personal/gallery-mirror.jpeg",
  },
];

const TOTAL = photos.length;

const BeyondCode = () => {
  const sectionRef = useRef(null);
  const progressRefs = useRef([]);
  const [activeIndex, setActiveIndex] = useState(0);

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section || TOTAL === 0) return;

      const cardEls = gsap.utils.toArray("[data-beyond-card]", section);
      if (cardEls.length !== TOTAL) return;

      const isMobile = window.matchMedia("(max-width: 767px)").matches;
      const stepX = isMobile ? 235 : 360;
      const arcDropY = isMobile ? 22 : 34;

      let lastActive = -1;

      const updateTrack = (progress) => {
        const clamped = Math.min(Math.max(progress, 0), 0.9999);
        const pos = clamped * (TOTAL - 1);
        const nearest = Math.min(TOTAL - 1, Math.max(0, Math.round(pos)));

        if (nearest !== lastActive) {
          lastActive = nearest;
          setActiveIndex(nearest);
        }

        cardEls.forEach((card, i) => {
          const offset = i - pos;
          const absOffset = Math.abs(offset);
          const norm = Math.min(absOffset, 2);

          const x = offset * stepX;
          const y = Math.pow(Math.min(absOffset, 1.5), 1.4) * arcDropY;
          const rotate = gsap.utils.clamp(-8, 8, offset * 4.2);
          const scale = gsap.utils.clamp(0.76, 1.04, 1.04 - norm * 0.14);
          const opacity = gsap.utils.clamp(0.22, 1, 1 - norm * 0.42);
          const zIndex = Math.round(50 - absOffset * 15);

          gsap.set(card, {
            x,
            y,
            rotation: rotate,
            scale,
            opacity,
            zIndex,
            force3D: true,
          });
        });

        progressRefs.current.forEach((bar, i) => {
          if (!bar) return;
          const segmentFill = gsap.utils.clamp(0, 1, pos - i + 0.5);
          gsap.set(bar, {
            scaleX: i === 0 && pos === 0 ? 1 : segmentFill,
            transformOrigin: "left center",
          });
        });
      };

      updateTrack(0);

      ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        invalidateOnRefresh: true,
        onUpdate: (self) => updateTrack(self.progress),
        onRefresh: (self) => updateTrack(self.progress),
      });
    },
    {
      scope: sectionRef,
      dependencies: [],
      revertOnUpdate: true,
    }
  );

  const currentPhoto = photos[activeIndex] || photos[0];
  const words = currentPhoto.title.split(" ");
  const lastWord = words.pop();
  const firstPart = words.join(" ");

  return (
    <section
      ref={sectionRef}
      id="beyond-code"
      className="relative isolate h-[320svh] w-full bg-[#080808] text-white md:h-[440vh]"
    >
      <div className="sticky top-0 flex h-[100dvh] w-full flex-col justify-between overflow-hidden px-4 pt-[74px] pb-5 sm:px-10 sm:py-7 lg:px-16 lg:py-9">
        {/* Subtle radial glow (zero heavy blur lag) */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 50% 42%, rgba(227,38,54,0.14) 0%, rgba(8,8,8,0) 62%)",
          }}
        />

        {/* TOP HEADER */}
        <div className="relative z-20 flex shrink-0 items-start justify-between gap-4">
          <div>
            <span className="block text-[9px] font-bold tracking-[0.26em] text-[#E32636] sm:text-[10px] sm:tracking-[0.3em]">
              A LITTLE BEYOND THE DIGITAL
            </span>
            <p className="mt-1 text-sm font-black tracking-tight sm:text-lg lg:text-xl">
              BEYOND THE CODE<span className="text-[#E32636]">.</span>
            </p>
          </div>

          <span className="pt-0.5 text-right text-[9px] font-bold tracking-[0.18em] text-white/45 sm:text-[10px]">
            PERSONAL COLLECTION
          </span>
        </div>

        {/* CENTER HORIZONTAL ARC CAROUSEL + CAPTION */}
        <div className="relative z-10 flex min-h-0 flex-1 flex-col items-center justify-center">
          {/* Arc Track */}
          <div className="relative flex h-[230px] w-full items-center justify-center sm:h-[290px] lg:h-[330px]">
            {photos.map((photo, index) => {
              const isFocused = index === activeIndex;

              return (
                <div
                  key={photo.id}
                  data-beyond-card
                  className={`
                    absolute h-[205px] w-[152px] overflow-hidden rounded-2xl
                    border bg-[#111113] will-change-transform
                    sm:h-[260px] sm:w-[195px] sm:rounded-3xl
                    lg:h-[300px] lg:w-[225px]
                    ${
                      isFocused
                        ? "border-[#E32636]/55 shadow-[0_20px_50px_rgba(0,0,0,0.85)]"
                        : "border-white/10 shadow-[0_12px_30px_rgba(0,0,0,0.6)]"
                    }
                  `}
                >
                  <img
                    src={photo.image}
                    alt={photo.title}
                    loading="eager"
                    decoding="async"
                    draggable="false"
                    className="h-full w-full select-none object-cover object-top"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/15" />
                </div>
              );
            })}
          </div>

          {/* Active Photo Title & Description */}
          <div className="mt-4 max-w-xl px-3 text-center sm:mt-6">
            <span className="mb-1.5 block text-[9px] font-bold tracking-[0.3em] text-[#E32636] sm:text-[10px]">
              / {currentPhoto.id} — BEYOND THE CODE
            </span>

            <h2 className="text-[clamp(1.65rem,5.5vw,3.5rem)] font-black uppercase leading-[0.98] tracking-[-0.04em] text-white">
              {firstPart} <span className="text-[#E32636]">{lastWord}</span>
            </h2>

            <p className="mt-2 text-xs font-semibold tracking-wide text-white/90 sm:text-sm lg:text-base">
              {currentPhoto.subtitle}
            </p>

            <p className="mx-auto mt-1.5 max-w-md text-[11px] leading-5 text-white/70 sm:text-xs sm:leading-6">
              {currentPhoto.description}
            </p>
          </div>
        </div>

        {/* BOTTOM COUNTER + SEGMENTED PROGRESS */}
        <div className="relative z-20 shrink-0">
          <div className="mb-2.5 flex items-center justify-between text-[10px] font-bold tracking-[0.2em] text-white/50">
            <span>PERSONAL SPACE</span>
            <span className="font-black tracking-widest text-white/75">
              {currentPhoto.id} / 0{TOTAL}
            </span>
          </div>

          <div className="flex h-[3px] w-full gap-1.5">
            {photos.map((photo, idx) => (
              <div
                key={photo.id}
                className="relative h-full flex-1 overflow-hidden rounded-full bg-white/10"
              >
                <div
                  ref={(el) => {
                    progressRefs.current[idx] = el;
                  }}
                  className="absolute inset-0 bg-[#E32636]"
                  style={{ transform: idx === 0 ? "scaleX(1)" : "scaleX(0)" }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default BeyondCode;