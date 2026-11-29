import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Two keyword strips running in opposite directions. They speed up and
// lean (skew) with your scroll speed, then calm down again.
const WORDS_A = [
  "REACT",
  "GSAP",
  "MOTION",
  "TAILWIND",
  "JAVASCRIPT",
  "CREATIVE DEVELOPMENT",
];

const WORDS_B = [
  "INTERACTIVE UI",
  "SMOOTH ANIMATIONS",
  "PIXEL PERFECT",
  "FRONTEND",
  "DIGITAL EXPERIENCES",
  "CLEAN CODE",
];

const Row = ({ words, outlineFirst }) => (
  <div className="flex shrink-0 items-center" aria-hidden="true">
    {words.map((word, index) => {
      const outline = outlineFirst ? index % 2 === 0 : index % 2 === 1;

      return (
        <span key={word} className="flex items-center">
          <span
            className={`px-7 text-[clamp(1.7rem,4.4vw,3.6rem)] font-black leading-none tracking-[-0.03em] sm:px-11 ${
              outline ? "marquee-outline" : "marquee-solid"
            }`}
          >
            {word}
          </span>
          <span className="h-2 w-2 rotate-45 bg-[#E32636]" />
        </span>
      );
    })}
  </div>
);

const Marquee = ({
  id = "marquee",
  wordsA = WORDS_A,
  wordsB = WORDS_B,
}) => {
  const sectionRef = useRef(null);
  const skewRef = useRef(null);
  const rowARef = useRef(null);
  const rowBRef = useRef(null);

  useGSAP(
    () => {
      const section = sectionRef.current;

      if (!section || !rowARef.current || !rowBRef.current) return;

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
      }

      const tweenA = gsap.fromTo(
        rowARef.current,
        { xPercent: 0 },
        { xPercent: -50, ease: "none", duration: 38, repeat: -1 }
      );

      const tweenB = gsap.fromTo(
        rowBRef.current,
        { xPercent: -50 },
        { xPercent: 0, ease: "none", duration: 44, repeat: -1 }
      );

      const skewTo = gsap.quickTo(skewRef.current, "skewX", {
        duration: 0.5,
        ease: "power3.out",
      });

      let calmTimer;

      const calmDown = () => {
        gsap.to([tweenA, tweenB], {
          timeScale: 1,
          duration: 0.9,
          ease: "power2.out",
          overwrite: true,
        });
        skewTo(0);
      };

      const trigger = ScrollTrigger.create({
        trigger: section,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (self) => {
          const velocity = self.getVelocity();

          skewTo(gsap.utils.clamp(-9, 9, -velocity / 140));

          gsap.to([tweenA, tweenB], {
            timeScale: 1 + Math.min(Math.abs(velocity) / 260, 7),
            duration: 0.25,
            overwrite: true,
          });

          clearTimeout(calmTimer);
          calmTimer = setTimeout(calmDown, 140);
        },
      });

      return () => {
        clearTimeout(calmTimer);
        trigger.kill();
      };
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id={id}
      aria-label="Skills strip"
      className="relative overflow-hidden border-y border-white/10 bg-[#0b0b0b] py-6 sm:py-9"
    >
      <div
        ref={skewRef}
        className="flex flex-col gap-3 will-change-transform sm:gap-5"
      >
        <div ref={rowARef} className="flex w-max will-change-transform">
          <Row words={wordsA} outlineFirst={false} />
          <Row words={wordsA} outlineFirst={false} />
        </div>

        <div ref={rowBRef} className="flex w-max will-change-transform">
          <Row words={wordsB} outlineFirst />
          <Row words={wordsB} outlineFirst />
        </div>
      </div>

      <style>{`
        .marquee-solid {
          color: rgba(255, 255, 255, 0.92);
        }

        .marquee-outline {
          color: transparent;
          -webkit-text-stroke: 1.5px rgba(255, 255, 255, 0.42);
        }
      `}</style>
    </section>
  );
};

export default Marquee;
