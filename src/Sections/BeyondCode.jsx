import { useRef } from "react";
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

const SLIDE_DURATION = 1.2;
const TRANSITION_DURATION = 0.5;
const TOTAL_DURATION = photos.length * SLIDE_DURATION;

const BeyondCode = () => {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      const slides = gsap.utils.toArray(".beyond-slide", section);
      const images = gsap.utils.toArray(".beyond-photo", section);
      const progressBars = gsap.utils.toArray(".beyond-progress", section);

      images.forEach((img) => {
        img.decode?.().catch(() => {});
      });

      if (
        slides.length !== photos.length ||
        images.length !== photos.length ||
        progressBars.length !== photos.length
      ) {
        return;
      }

      const isMobile = window.matchMedia("(max-width: 767px)").matches;

      gsap.set(slides, { autoAlpha: 0 });
      gsap.set(slides[0], { autoAlpha: 1 });

      gsap.set(images, {
        scale: 1.06,
        autoAlpha: 0,
        transformOrigin: "center center",
        force3D: true,
      });

      gsap.set(images[0], {
        scale: 1,
        autoAlpha: 1,
      });

      slides.forEach((slide, index) => {
        const textBlock = slide.querySelector(".beyond-text-block");

        gsap.set(textBlock, {
          y: index === 0 ? 0 : 28,
          autoAlpha: index === 0 ? 1 : 0,
          force3D: true,
        });
      });

      gsap.set(progressBars, {
        scaleX: 0,
        transformOrigin: "left center",
      });

      // Native CSS sticky pinning — GSAP sirf scroll progress track karega
      const timeline = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom bottom",
          scrub: isMobile ? 0.1 : 0.25,
          invalidateOnRefresh: true,
        },
      });

      timeline.to({}, { duration: TOTAL_DURATION }, 0);

      progressBars.forEach((bar, index) => {
        const start = index * SLIDE_DURATION;

        timeline.to(
          bar,
          {
            scaleX: 1,
            duration: SLIDE_DURATION,
            ease: "none",
          },
          start
        );
      });

      for (let index = 1; index < photos.length; index++) {
        const start = index * SLIDE_DURATION;

        const previousSlide = slides[index - 1];
        const nextSlide = slides[index];

        const previousImage = images[index - 1];
        const nextImage = images[index];

        const previousText = previousSlide.querySelector(".beyond-text-block");
        const nextText = nextSlide.querySelector(".beyond-text-block");

        timeline.set(nextSlide, { autoAlpha: 1 }, start);

        timeline.to(
          previousText,
          {
            y: -24,
            autoAlpha: 0,
            duration: 0.35,
            ease: "power2.in",
          },
          start
        );

        timeline.to(
          previousImage,
          {
            scale: 0.96,
            autoAlpha: 0,
            duration: TRANSITION_DURATION,
            ease: "power2.inOut",
          },
          start
        );

        timeline.fromTo(
          nextImage,
          {
            scale: 1.06,
            autoAlpha: 0,
          },
          {
            scale: 1,
            autoAlpha: 1,
            duration: TRANSITION_DURATION,
            ease: "power3.out",
          },
          start
        );

        timeline.fromTo(
          nextText,
          {
            y: 28,
            autoAlpha: 0,
          },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.4,
            ease: "power3.out",
          },
          start + 0.12
        );

        timeline.set(
          previousSlide,
          { autoAlpha: 0 },
          start + TRANSITION_DURATION + 0.05
        );
      }
    },
    {
      scope: sectionRef,
      dependencies: [],
      revertOnUpdate: true,
    }
  );

  return (
    <section
      ref={sectionRef}
      id="beyond-code"
      className="relative isolate h-[280svh] w-full bg-[#080808] text-white md:h-[460vh]"
    >
      {/* NATIVE STICKY VIEWPORT — ZERO JUMP ON MOBILE */}
      <div className="sticky top-0 h-[100dvh] w-full overflow-hidden">
        {/* LIGHTWEIGHT AMBIENT BACKGROUND (Zero GPU blur lag) */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 50% 50%, rgba(227,38,54,0.13) 0%, rgba(8,8,8,0) 60%)",
          }}
        />

        {/* TOP HEADER */}
        <div
          className="
            absolute left-5 right-5 top-16 z-30
            flex items-start justify-between gap-4
            sm:left-10 sm:right-10 sm:top-6
            lg:left-14 lg:right-14
          "
        >
          <div>
            <span
              className="
                block text-[8px] font-bold
                tracking-[0.25em] text-[#E32636]
                sm:text-[9px] sm:tracking-[0.3em]
              "
            >
              A LITTLE BEYOND THE DIGITAL
            </span>

            <p className="mt-1 text-xs font-black tracking-tight sm:text-base lg:text-lg">
              BEYOND THE CODE<span className="text-[#E32636]">.</span>
            </p>
          </div>

          <span
            className="
              pt-0.5 text-right text-[8px]
              font-bold tracking-[0.16em]
              text-white/40 sm:text-[9px]
              sm:tracking-[0.2em]
            "
          >
            PERSONAL COLLECTION
          </span>
        </div>

        {/* SLIDES */}
        <div className="absolute inset-0">
          {photos.map((photo) => {
            const words = photo.title.split(" ");
            const lastWord = words.pop();
            const firstPart = words.join(" ");

            return (
              <div
                key={photo.id}
                className="beyond-slide invisible absolute inset-0"
              >
                {/* IMAGE */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <img
                    src={photo.image}
                    alt={photo.title}
                    loading="eager"
                    decoding="async"
                    draggable="false"
                    className="
                      beyond-photo
                      h-full w-full select-none
                      object-contain object-center
                    "
                  />
                </div>

                {/* IMAGE OVERLAY */}
                <div
                  className="
                    pointer-events-none absolute inset-0
                    bg-gradient-to-b
                    from-[#080808]/65
                    via-[#080808]/15
                    to-[#080808]/75
                  "
                />

                {/* CONTENT SAFE AREA */}
                <div
                  className="
                    absolute inset-x-0
                    top-[96px] bottom-[56px]
                    flex items-center justify-center
                    px-4 text-center
                    sm:top-[82px] sm:bottom-[72px]
                    sm:px-8
                    lg:top-[96px] lg:bottom-[80px]
                  "
                >
                  <div className="beyond-text-block flex max-h-full w-full flex-col items-center justify-center">
                    <span
                      className="
                        mb-2 text-[8px] font-bold
                        tracking-[0.3em] text-[#E32636]
                        sm:mb-4 sm:text-[10px]
                        sm:tracking-[0.4em]
                      "
                    >
                      / {photo.id} — BEYOND THE CODE
                    </span>

                    <h2
                      className="
                        max-w-full
                        text-[clamp(1.85rem,7vw,6.5rem)]
                        font-black uppercase
                        leading-[0.95] tracking-[-0.05em]
                        text-white
                        sm:text-[clamp(2.5rem,7vw,6.5rem)]
                      "
                    >
                      {firstPart}{" "}
                      <span className="text-[#E32636]">{lastWord}</span>
                    </h2>

                    <p
                      className="
                        mt-2
                        text-xs font-semibold
                        tracking-wide text-white/90
                        sm:mt-4 sm:text-base
                        lg:text-lg
                      "
                    >
                      {photo.subtitle}
                    </p>

                    <p
                      className="
                        mt-1.5
                        max-w-md px-3
                        text-[11px] leading-5
                        text-white/70
                        sm:mt-3 sm:px-4
                        sm:text-sm sm:leading-6
                      "
                    >
                      {photo.description}
                    </p>
                  </div>
                </div>

                {/* BOTTOM DETAILS */}
                <div
                  className="
                    absolute bottom-5 left-5 right-5 z-20
                    flex items-center justify-between
                    sm:bottom-7 sm:left-10 sm:right-10
                    lg:bottom-8 lg:left-14 lg:right-14
                  "
                >
                  <span
                    className="
                      text-[8px] font-bold
                      tracking-[0.2em] text-white/45
                      sm:text-[9px] sm:tracking-[0.25em]
                    "
                  >
                    PERSONAL SPACE
                  </span>

                  <span
                    className="
                      text-[9px] font-black
                      tracking-widest text-white/60
                      sm:text-[10px] lg:text-xs
                    "
                  >
                    {photo.id} / 04
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* PROGRESS BAR */}
        <div className="absolute bottom-0 left-0 z-40 flex h-[3px] w-full">
          {photos.map((photo) => (
            <div
              key={photo.id}
              className="relative h-full flex-1 overflow-hidden bg-white/10"
            >
              <div className="beyond-progress absolute inset-0 bg-[#E32636]" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BeyondCode;