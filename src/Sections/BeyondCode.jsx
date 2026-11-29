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
const TRANSITION_DURATION = 0.55;
const HEADING_STAGGER = 0.035;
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
      // Mobile: kam scroll me hi agla photo transition start ho jayega
      const scrollMultiplier = isMobile ? 0.48 : 1;

      gsap.set(slides, { autoAlpha: 0 });
      gsap.set(slides[0], { autoAlpha: 1 });

      gsap.set(images, {
        scale: 1.08,
        autoAlpha: 0,
        transformOrigin: "center center",
        force3D: true,
      });

      gsap.set(images[0], {
        scale: 1,
        autoAlpha: 1,
      });

      slides.forEach((slide, index) => {
        const heading = slide.querySelectorAll(".beyond-letter");
        const subtitle = slide.querySelector(".beyond-subtitle");
        const description = slide.querySelector(".beyond-description");

        gsap.set(heading, {
          yPercent: 110,
          rotateX: -65,
          autoAlpha: 0,
          transformOrigin: "center bottom",
        });

        gsap.set([subtitle, description], {
          y: 18,
          autoAlpha: 0,
        });

        if (index === 0) {
          gsap.set(heading, {
            yPercent: 0,
            rotateX: 0,
            autoAlpha: 1,
          });

          gsap.set([subtitle, description], {
            y: 0,
            autoAlpha: 1,
          });
        }
      });

      gsap.set(progressBars, {
        scaleX: 0,
        transformOrigin: "left center",
      });

      const timeline = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () =>
            `+=${Math.round(
              section.offsetHeight * TOTAL_DURATION * scrollMultiplier
            )}`,
          pin: true,
          pinSpacing: true,
          scrub: true,
          pinType: "fixed",
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      timeline.to({}, { duration: TOTAL_DURATION }, 0);

      const firstHeading = slides[0].querySelectorAll(".beyond-letter");

      timeline.fromTo(
        firstHeading,
        {
          yPercent: 110,
          rotateX: -65,
          autoAlpha: 0,
        },
        {
          yPercent: 0,
          rotateX: 0,
          autoAlpha: 1,
          stagger: HEADING_STAGGER,
          duration: 0.65,
          ease: "power3.out",
        },
        0
      );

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

        const previousHeading = previousSlide.querySelectorAll(".beyond-letter");
        const nextHeading = nextSlide.querySelectorAll(".beyond-letter");

        const previousSubtitle = previousSlide.querySelector(".beyond-subtitle");
        const nextSubtitle = nextSlide.querySelector(".beyond-subtitle");

        const previousDescription =
          previousSlide.querySelector(".beyond-description");
        const nextDescription = nextSlide.querySelector(".beyond-description");

        const previousHeadingDuration =
          TRANSITION_DURATION +
          Math.max(0, previousHeading.length - 1) * HEADING_STAGGER;

        const previousSlideHideTime =
          start + Math.max(TRANSITION_DURATION, previousHeadingDuration) + 0.04;

        timeline.set(nextSlide, { autoAlpha: 1 }, start);

        timeline.to(
          previousHeading,
          {
            yPercent: -90,
            rotateX: 55,
            autoAlpha: 0,
            stagger: {
              each: HEADING_STAGGER,
              from: "end",
            },
            duration: TRANSITION_DURATION,
            ease: "power2.in",
          },
          start
        );

        timeline.to(
          [previousSubtitle, previousDescription],
          {
            y: -14,
            autoAlpha: 0,
            duration: 0.32,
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
            scale: 1.08,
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
          nextHeading,
          {
            yPercent: 110,
            rotateX: -65,
            autoAlpha: 0,
          },
          {
            yPercent: 0,
            rotateX: 0,
            autoAlpha: 1,
            stagger: HEADING_STAGGER,
            duration: TRANSITION_DURATION,
            ease: "power3.out",
          },
          start + 0.04
        );

        timeline.fromTo(
          [nextSubtitle, nextDescription],
          {
            y: 18,
            autoAlpha: 0,
          },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.35,
            stagger: 0.08,
            ease: "power2.out",
          },
          start + 0.22
        );

        timeline.set(
          previousSlide,
          { autoAlpha: 0 },
          Math.max(previousSlideHideTime, start + TRANSITION_DURATION + 0.04)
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
      className="
        relative isolate
        h-screen h-[100dvh] min-h-0
        w-full overflow-hidden
        bg-[#080808] text-white
      "
    >
      {/* AMBIENT BACKGROUND */}
      <div className="pointer-events-none absolute inset-0">
        <div
          className="
            absolute left-1/2 top-1/2
            h-[75vw] w-[75vw]
            max-h-[850px] max-w-[850px]
            -translate-x-1/2 -translate-y-1/2
            rounded-full bg-[#E32636]/10
            blur-[120px]
          "
        />

        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "radial-gradient(rgba(255,255,255,0.7) 0.7px, transparent 0.7px)",
            backgroundSize: "4px 4px",
          }}
        />
      </div>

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
        {photos.map((photo) => (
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
                  h-full w-full select-none will-change-transform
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

            <div className="pointer-events-none absolute inset-0 bg-black/10" />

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
              <div className="flex max-h-full w-full flex-col items-center justify-center overflow-hidden">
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
                    beyond-heading
                    flex max-w-full flex-wrap
                    justify-center gap-x-[0.025em]
                    text-[clamp(1.85rem,7vw,6.5rem)]
                    font-black uppercase
                    leading-[0.95] tracking-[-0.065em]
                    [perspective:1000px]
                    sm:text-[clamp(2.5rem,7vw,6.5rem)]
                  "
                  aria-label={photo.title}
                >
                  {photo.title.split("").map((letter, letterIndex) => (
                    <span
                      key={`${photo.id}-${letterIndex}`}
                      className={`
                        beyond-letter inline-block
                        ${letter === " " ? "w-[0.22em]" : ""}
                        ${
                          letter !== " " &&
                          letterIndex > photo.title.lastIndexOf(" ")
                            ? "text-[#E32636]"
                            : "text-white"
                        }
                      `}
                      style={{
                        textShadow: "0 8px 35px rgba(0,0,0,0.65)",
                        transformStyle: "preserve-3d",
                      }}
                    >
                      {letter === " " ? "\u00A0" : letter}
                    </span>
                  ))}
                </h2>

                <p
                  className="
                    beyond-subtitle mt-2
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
                    beyond-description mt-1.5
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
        ))}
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
    </section>
  );
};

export default BeyondCode;