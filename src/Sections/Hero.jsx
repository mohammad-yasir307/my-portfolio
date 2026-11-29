import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowDown, ArrowUpRight, MessageCircle } from "lucide-react";
import { scrollToSection } from "../Components/SmoothScroll";
import MagneticButton from '../Components/MagneticButton'

gsap.registerPlugin(ScrollTrigger, useGSAP);

const LINES = ["BUILDING", "DIGITAL", "WORLDS"];
const DOT = ".";

const TYPE_SPEED = 70;
const LINE_PAUSE = 200;
const START_DELAY = 200;

const FULL_LENGTH = LINES.reduce((sum, line) => sum + line.length, 0) + 1;

const Hero = () => {
  const [typed, setTyped] = useState(0);

  const sectionRef = useRef(null);
  const parallaxRef = useRef(null);
  const headingRef = useRef(null);
  const spotRef = useRef(null);

  // Letter-by-letter typing
  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion) {
      setTyped(FULL_LENGTH);
      return;
    }

    let count = 0;
    let timer;

    const lineEnds = new Set();
    let running = 0;
    LINES.forEach((line) => {
      running += line.length;
      lineEnds.add(running);
    });

    const next = () => {
      count += 1;
      setTyped(count);

      if (count >= FULL_LENGTH) return;

      timer = setTimeout(next, lineEnds.has(count) ? LINE_PAUSE : TYPE_SPEED);
    };

    timer = setTimeout(next, START_DELAY);

    return () => clearTimeout(timer);
  }, []);

  const done = typed >= FULL_LENGTH;

  // Glitch while typing (triggers on key letters during typing)
  useEffect(() => {
    if (typed === 0 || done) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const heading = headingRef.current;
    if (!heading) return;

    // Glitch triggers at specific typing beats
    if (typed === 4 || typed === 8 || typed === 13 || typed === 18) {
      heading.classList.remove("hero-glitch");
      void heading.offsetWidth; // restart CSS animation cleanly
      heading.classList.add("hero-glitch");

      const off = setTimeout(() => {
        heading.classList.remove("hero-glitch");
      }, 280);

      return () => clearTimeout(off);
    }
  }, [typed, done]);

  // Periodic glitch after typing finishes
  useEffect(() => {
    if (!done) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const heading = headingRef.current;
    if (!heading) return;

    let off;

    // One quick glitch right when typing finishes
    heading.classList.add("hero-glitch");
    off = setTimeout(() => heading.classList.remove("hero-glitch"), 360);

    const interval = setInterval(() => {
      heading.classList.add("hero-glitch");
      off = setTimeout(() => heading.classList.remove("hero-glitch"), 380);
    }, 4500);

    return () => {
      clearInterval(interval);
      clearTimeout(off);
      heading.classList.remove("hero-glitch");
    };
  }, [done]);

  useGSAP(
    () => {
      const section = sectionRef.current;
      const parallax = parallaxRef.current;
      const heading = headingRef.current;
      const spot = spotRef.current;

      if (!section || !parallax || !heading || !spot) return;

      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (!reduceMotion) {
        gsap.fromTo(
          "[data-hero-fade]",
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.1,
            ease: "power3.out",
            delay: 0.15,
          }
        );

        // Scroll-out parallax
        gsap.to(parallax, {
          yPercent: -14,
          scale: 0.92,
          opacity: 0,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: true,
            invalidateOnRefresh: true,
          },
        });
      }

      const finePointer = window.matchMedia(
        "(hover: hover) and (pointer: fine)"
      ).matches;

      if (!finePointer || reduceMotion) return;

      gsap.set(heading, { transformPerspective: 900 });
      gsap.set(spot, {
        x: section.clientWidth / 2 - 260,
        y: section.clientHeight / 2 - 260,
      });

      const opts = { duration: 0.7, ease: "power3.out" };
      const rotX = gsap.quickTo(heading, "rotationX", opts);
      const rotY = gsap.quickTo(heading, "rotationY", opts);
      const moveX = gsap.quickTo(heading, "x", opts);
      const moveY = gsap.quickTo(heading, "y", opts);
      const spotX = gsap.quickTo(spot, "x", { duration: 0.6, ease: "power3.out" });
      const spotY = gsap.quickTo(spot, "y", { duration: 0.6, ease: "power3.out" });

      const onMove = (event) => {
        const rect = section.getBoundingClientRect();
        const px = (event.clientX - rect.left) / rect.width - 0.5;
        const py = (event.clientY - rect.top) / rect.height - 0.5;

        rotY(px * 10);
        rotX(-py * 8);
        moveX(px * 18);
        moveY(py * 14);
        spotX(event.clientX - rect.left - 260);
        spotY(event.clientY - rect.top - 260);
      };

      const onLeave = () => {
        rotX(0);
        rotY(0);
        moveX(0);
        moveY(0);
      };

      section.addEventListener("pointermove", onMove, { passive: true });
      section.addEventListener("pointerleave", onLeave);

      return () => {
        section.removeEventListener("pointermove", onMove);
        section.removeEventListener("pointerleave", onLeave);
      };
    },
    { scope: sectionRef }
  );

  // Current line for caret
  let remaining = typed;
  let caretLine = LINES.length - 1;
  for (let i = 0; i < LINES.length; i += 1) {
    if (remaining <= LINES[i].length) {
      caretLine = i;
      break;
    }
    remaining -= LINES[i].length;
  }

  let offset = 0;

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#080808] px-6 pt-20 pb-14"
    >
      {/* Ambient background */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 52%, rgba(227,38,54,0.16), transparent 70%), radial-gradient(ellipse 40% 35% at 15% 10%, rgba(255,255,255,0.05), transparent 70%)",
        }}
      />

      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.045) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.045) 1px,transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage:
            "radial-gradient(ellipse 65% 60% at 50% 50%, #000 20%, transparent 75%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 65% 60% at 50% 50%, #000 20%, transparent 75%)",
        }}
      />

      <div className="hero-glow pointer-events-none absolute left-1/2 top-1/2 h-[55vmin] w-[55vmin] -translate-x-1/2 -translate-y-1/2 rounded-full" />

      <div
        ref={spotRef}
        className="hero-spot pointer-events-none absolute left-0 top-0 hidden h-[520px] w-[520px] rounded-full lg:block"
      />

      {/* MAIN CONTENT */}
      <div
        ref={parallaxRef}
        className="relative z-10 flex w-full max-w-5xl flex-col items-center justify-center text-center will-change-transform"
      >
        {/* Identity badge */}
        <div
          data-hero-fade
          className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 backdrop-blur-md"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-60" />
            <span className="relative h-2 w-2 rounded-full bg-green-400" />
          </span>
          <span className="text-[10px] font-semibold tracking-[0.22em] text-white/80 sm:text-xs">
            YASIR · CREATIVE FRONTEND DEVELOPER
          </span>
        </div>

        {/* Typed Heading (compact, centered, with glitch) */}
        <h1
          ref={headingRef}
          aria-label="BUILDING DIGITAL WORLDS."
          className="
            select-none text-center
            text-[clamp(2.3rem,7.5vw,6.8rem)]
            font-black leading-[0.9] tracking-[-0.07em]
          "
        >
          {LINES.map((line, lineIndex) => {
            const start = offset;
            offset += line.length;

            const visibleLetters = Math.max(
              0,
              Math.min(line.length, typed - start)
            );
            const isLast = lineIndex === LINES.length - 1;
            const showDot = isLast && typed >= FULL_LENGTH;
            const showCaret = !done && lineIndex === caretLine;

            return (
              <span key={line} className="block" aria-hidden="true">
                <span className="relative inline-block whitespace-nowrap">
                  <span className="invisible">
                    {line}
                    {isLast ? DOT : ""}
                  </span>

                  <span
                    className={`hero-line absolute inset-0 text-left ${
                      lineIndex === 1 ? "hero-outline" : "text-white"
                    }`}
                  >
                    {line
                      .slice(0, visibleLetters)
                      .split("")
                      .map((letter, letterIndex) => (
                        <span key={letterIndex} className="hero-letter">
                          {letter}
                        </span>
                      ))}

                    {showDot && <span className="text-[#E32636]">{DOT}</span>}

                    {(showCaret || (done && isLast)) && (
                      <span
                        className={`hero-caret ${done ? "hero-caret-blink" : ""}`}
                      />
                    )}
                  </span>
                </span>
              </span>
            );
          })}
        </h1>

        {/* Short Bio */}
        <p
          data-hero-fade
          className="mt-6 max-w-lg text-xs leading-6 text-white/60 sm:text-sm sm:leading-7"
        >
          Crafting fast, interactive web experiences with React, GSAP and modern
          motion design.
        </p>

        {/* Playable CTA Buttons */}
        <div
          data-hero-fade
          className="mt-8 flex flex-wrap items-center justify-center gap-4"
        >
          <MagneticButton
            variant="primary"
            onClick={() => scrollToSection("projects")}
            icon={
              <span className="relative flex h-6 w-6 items-center justify-center overflow-hidden rounded-full bg-white/15">
                <ArrowUpRight
                  size={14}
                  className="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-5 group-hover:-translate-y-5"
                />
                <ArrowUpRight
                  size={14}
                  aria-hidden="true"
                  className="absolute -translate-x-5 translate-y-5 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0 group-hover:translate-y-0"
                />
              </span>
            }
          >
            VIEW PROJECTS
          </MagneticButton>

          <MagneticButton
            variant="secondary"
            onClick={() => scrollToSection("contact")}
            icon={
              <MessageCircle
                size={15}
                className="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:rotate-12 group-hover:scale-110"
              />
            }
          >
            LET&apos;S TALK
          </MagneticButton>
        </div>
      </div>

      {/* Bottom Scroll Cue */}
      <button
        type="button"
        data-hero-fade
        data-cursor="hover"
        onClick={() => scrollToSection("about")}
        aria-label="Scroll down"
        className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1.5 text-[9px] font-semibold tracking-[0.28em] text-white/40 transition-colors hover:text-white/80"
      >
        <span>SCROLL</span>
        <ArrowDown size={14} className="animate-bounce text-[#E32636]" />
      </button>

      <style>{`
        .hero-outline {
          color: transparent;
          -webkit-text-stroke: 1.8px rgba(255, 255, 255, 0.92);
        }

        .hero-letter {
          display: inline-block;
          transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1),
            color 0.28s ease, -webkit-text-stroke-color 0.28s ease;
        }

        .hero-letter:hover {
          transform: translateY(-0.07em) rotate(-3deg);
          color: #e32636;
          -webkit-text-stroke-color: #e32636;
        }

        .hero-caret {
          display: inline-block;
          width: 0.065em;
          height: 0.76em;
          margin-left: 0.05em;
          vertical-align: -0.04em;
          background: #e32636;
          box-shadow: 0 0 18px rgba(227, 38, 54, 0.8);
        }

        .hero-caret-blink {
          animation: heroCaret 1s steps(1) infinite;
        }

        .hero-glow {
          background: radial-gradient(
            circle,
            rgba(227, 38, 54, 0.2),
            transparent 65%
          );
          animation: heroPulse 7s ease-in-out infinite;
          will-change: transform, opacity;
        }

        .hero-spot {
          background: radial-gradient(
            circle,
            rgba(227, 38, 54, 0.2),
            transparent 62%
          );
          will-change: transform;
        }

        .hero-glitch .hero-line {
          animation: heroGlitch 0.34s steps(2) 1;
        }

        @keyframes heroGlitch {
          0% { text-shadow: 4px 0 #00e5ff, -4px 0 #e32636; transform: translateX(-3px); }
          33% { text-shadow: -5px 0 #00e5ff, 5px 0 #e32636; transform: translateX(4px) skewX(-4deg); }
          66% { text-shadow: 3px 0 #00e5ff, -3px 0 #e32636; transform: translateX(-2px); }
          100% { text-shadow: none; transform: none; }
        }

        @keyframes heroCaret {
          50% { opacity: 0; }
        }

        @keyframes heroPulse {
          0%, 100% { opacity: 0.55; transform: translate(-50%, -50%) scale(0.92); }
          50% { opacity: 1; transform: translate(-50%, -50%) scale(1.08); }
        }

        @media (max-width: 640px) {
          .hero-outline { -webkit-text-stroke-width: 1.3px; }
        }

        @media (prefers-reduced-motion: reduce) {
          .hero-glow, .hero-caret-blink, .hero-glitch .hero-line { animation: none; }
        }
      `}</style>
    </section>
  );
};

export default Hero;