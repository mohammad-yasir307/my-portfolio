import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const ACCENT = "#E32636";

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

  /* ───────────── SCROLL-DRIVEN CARD ENGINE ───────────── */
  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section || TOTAL === 0) return;

      const cardEls = gsap.utils.toArray("[data-beyond-card]", section);
      const imgEls = gsap.utils.toArray("[data-beyond-img]", section);
      const shadeEls = gsap.utils.toArray("[data-beyond-shade]", section);
      const shineEls = gsap.utils.toArray("[data-beyond-shine]", section);
      const ringEl = section.querySelector("[data-beyond-ring]");

      if (cardEls.length !== TOTAL) return;

      const isMobile = window.matchMedia("(max-width: 767px)").matches;

      let stepX = 175; // gap between cards (recalculated from real card width)
      const calcStep = () => {
        const w = cardEls[0].offsetWidth || 156;
        stepX = w * (isMobile ? 1.12 : 1.45);
      };
      calcStep();
      const minScale = 0.5; // side cards = small
      const maxScale = isMobile ? 1.25 : 1.3; // centre card = big
      const arcDrop = isMobile ? 26 : 42;
      const lift = 0;

      let lastActive = -1;

      const updateTrack = (pos) => {
        const nearest = Math.min(TOTAL - 1, Math.max(0, Math.round(pos)));

        if (nearest !== lastActive) {
          lastActive = nearest;
          setActiveIndex(nearest);
        }

        cardEls.forEach((card, i) => {
          const offset = i - pos;
          const abs = Math.abs(offset);

          // f = 1 at the centre, falls off smoothly towards the sides
          const f = Math.exp(-(abs * abs) / 0.55);

          const scale = minScale + (maxScale - minScale) * f;
          const x = offset * stepX;
          const y = Math.pow(Math.min(abs, 1.6), 1.5) * arcDrop - f * lift;
          const rotationY = gsap.utils.clamp(-42, 42, -offset * 34);
          const rotationZ = gsap.utils.clamp(-8, 8, offset * 4);
          const z = f * 140;
          const opacity = gsap.utils.clamp(0, 1, 1.3 - abs * 0.55);
          const zIndex = Math.round(100 - abs * 20);

          gsap.set(card, {
            x,
            y,
            z,
            rotationY,
            rotationZ,
            scale,
            opacity,
            zIndex,
            transformPerspective: 1100,
            force3D: true,
          });

          // dark overlay on non-focused cards (cheap "depth of field")
          if (shadeEls[i]) {
            gsap.set(shadeEls[i], { opacity: (1 - f) * 0.62 });
          }

          // moving light streak that sweeps across the card as it travels
          if (shineEls[i]) {
            gsap.set(shineEls[i], {
              xPercent: gsap.utils.clamp(-220, 220, offset * 150),
              opacity: 0.55 * f,
            });
          }

          // inner image parallax
          if (imgEls[i]) {
            gsap.set(imgEls[i], {
              scale: 1.16 + 0.04 * f,
              x: gsap.utils.clamp(-18, 18, -offset * 14),
              force3D: true,
            });
          }
        });

        // orbit ring slowly tilts with scroll
        if (ringEl) {
          gsap.set(ringEl, {
            xPercent: -50,
            yPercent: -50,
            rotation: -7 + pos * 4.5,
          });
        }

        // segmented progress
        progressRefs.current.forEach((bar, i) => {
          if (!bar) return;
          const fill = gsap.utils.clamp(0, 1, pos - i + 0.5);
          gsap.set(bar, {
            scaleX: i === 0 && pos === 0 ? 1 : fill,
            transformOrigin: "left center",
          });
        });
      };

      // smooth inertia: cards chase the scroll position instead of snapping to it
      const state = { cur: 0, target: 0 };

      updateTrack(0);

      const trigger = ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          state.target =
            Math.min(Math.max(self.progress, 0), 0.9999) * (TOTAL - 1);
        },
        onRefresh: (self) => {
          calcStep();
          state.target =
            Math.min(Math.max(self.progress, 0), 0.9999) * (TOTAL - 1);
          state.cur = state.target;
          updateTrack(state.cur);
        },
      });

      const tick = () => {
        const diff = state.target - state.cur;
        if (Math.abs(diff) < 0.0004) {
          if (diff !== 0) {
            state.cur = state.target;
            updateTrack(state.cur);
          }
          return;
        }
        const k = 1 - Math.pow(0.9, gsap.ticker.deltaRatio());
        state.cur += diff * k;
        updateTrack(state.cur);
      };

      gsap.ticker.add(tick);

      return () => {
        gsap.ticker.remove(tick);
        trigger.kill();
      };
    },
    {
      scope: sectionRef,
      dependencies: [],
      revertOnUpdate: true,
    },
  );

  /* ───────────── TEXT REVEAL ON CARD CHANGE ───────────── */
  useGSAP(
    () => {
      gsap.fromTo(
        "[data-beyond-text] > *",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.07,
          ease: "power3.out",
          overwrite: true,
        },
      );

      gsap.fromTo(
        "[data-beyond-ghost]",
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" },
      );
    },
    { scope: sectionRef, dependencies: [activeIndex] },
  );

  const currentPhoto = photos[activeIndex] || photos[0];
  const words = currentPhoto.title.split(" ");
  const lastWord = words.pop();
  const firstPart = words.join(" ");

  return (
    <section
      ref={sectionRef}
      id="beyond-code"
      className="beyond-section relative isolate h-[340svh] w-full bg-[#050304] text-white md:h-[460vh]"
    >
      <div className="sticky top-0 flex h-[100dvh] w-full flex-col justify-between overflow-hidden px-4 pt-[84px] pb-2.5 sm:px-10 sm:pt-[96px] sm:pb-4 lg:px-16 lg:pt-[104px] lg:pb-4">
        {/* ───────── BLACK + RED BACKGROUND ───────── */}
        <div className="pointer-events-none absolute inset-0 z-0">
          {/* base */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 70% 55% at 50% 42%, rgba(227,38,54,0.20), transparent 70%), radial-gradient(ellipse 60% 50% at 85% 100%, rgba(120,10,24,0.28), transparent 70%), radial-gradient(ellipse 50% 45% at 8% 8%, rgba(160,18,34,0.16), transparent 70%), linear-gradient(180deg, #070304 0%, #0a0406 55%, #050304 100%)",
            }}
          />

          {/* breathing centre glow */}
          <div className="bc-breathe absolute left-1/2 top-[44%] h-[70vmin] w-[70vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(227,38,54,0.30),rgba(227,38,54,0.08)_45%,transparent_70%)]" />

          {/* perspective floor grid */}
          <div className="bc-floor absolute inset-x-0 bottom-0 h-[55%] overflow-hidden">
            <div className="bc-floor-grid absolute inset-x-0" />
          </div>

          {/* embers */}
          <div className="absolute inset-0">
            {Array.from({ length: 12 }).map((_, i) => (
              <span
                key={i}
                className="bc-ember"
                style={{
                  left: `${(i * 37 + 8) % 100}%`,
                  animationDelay: `${i * -1.3}s`,
                  animationDuration: `${9 + (i % 5) * 2.5}s`,
                  "--ember-size": `${2 + (i % 3)}px`,
                }}
              />
            ))}
          </div>

          {/* vignette */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse at center, transparent 35%, rgba(0,0,0,0.78) 100%)",
            }}
          />
        </div>

        {/* GHOST NUMBER */}
        <div
          data-beyond-ghost
          aria-hidden="true"
          className="bc-ghost pointer-events-none absolute left-1/2 top-[46%] z-0 hidden -translate-x-1/2 -translate-y-1/2 select-none text-[14rem] font-black leading-none tracking-tighter md:block lg:text-[19rem]"
        >
          {currentPhoto.id}
        </div>

        {/* TOP HEADER */}
        <div className="relative z-20 flex shrink-0 items-start justify-between gap-4">
          <div>
            <span
              className="block text-[9px] font-bold tracking-[0.26em] sm:text-[10px] sm:tracking-[0.3em]"
              style={{ color: ACCENT }}
            >
              A LITTLE BEYOND THE DIGITAL
            </span>
            <p className="mt-1 text-sm font-black tracking-tight sm:text-lg lg:text-xl">
              BEYOND THE CODE
              <span style={{ color: ACCENT }}>.</span>
            </p>
          </div>

          <span className="pt-0.5 text-right text-[9px] font-bold tracking-[0.18em] text-white/45 sm:text-[10px]">
            PERSONAL COLLECTION
          </span>
        </div>

        {/* CENTER STAGE */}
        <div className="relative z-10 flex min-h-0 flex-1 flex-col items-center justify-center">
          <div className="relative flex h-[42dvh] min-h-[250px] max-h-[500px] w-full items-center justify-center">
            {/* orbit ring behind cards */}
            <svg
              data-beyond-ring
              viewBox="0 0 1000 400"
              className="pointer-events-none absolute left-1/2 top-1/2 w-[170%] max-w-none sm:w-[130%] lg:w-[110%]"
              fill="none"
            >
              <ellipse
                cx="500"
                cy="200"
                rx="480"
                ry="165"
                stroke="rgba(227,38,54,0.28)"
                strokeWidth="1"
                strokeDasharray="3 11"
              />
              <ellipse
                cx="500"
                cy="200"
                rx="400"
                ry="132"
                stroke="rgba(227,38,54,0.12)"
                strokeWidth="1"
              />
              <circle cx="980" cy="200" r="4" fill={ACCENT} />
              <circle cx="20" cy="200" r="3" fill="rgba(227,38,54,0.6)" />
            </svg>

            {/* horizon line */}
            <div className="pointer-events-none absolute left-0 top-1/2 h-px w-full bg-gradient-to-r from-transparent via-[#E32636]/35 to-transparent" />

            {/* cards */}
            {photos.map((photo, index) => {
              const isFocused = index === activeIndex;

              return (
                <div
                  key={photo.id}
                  data-beyond-card
                  style={{
                    borderColor: isFocused
                      ? `${ACCENT}aa`
                      : "rgba(255,255,255,0.1)",
                    boxShadow: isFocused
                      ? `0 30px 70px -14px rgba(0,0,0,0.95), 0 0 50px -6px ${ACCENT}66, inset 0 0 0 1px rgba(255,255,255,0.05)`
                      : "0 14px 34px rgba(0,0,0,0.7)",
                    transition:
                      "border-color 0.4s ease, box-shadow 0.5s ease",
                  }}
                  className="
                    absolute aspect-[3/4] h-[30dvh] min-h-[190px] max-h-[360px]
                    overflow-hidden rounded-2xl border bg-[#0d0709]
                    will-change-transform sm:rounded-3xl
                  "
                >
                  <img
                    data-beyond-img
                    src={photo.image}
                    alt={photo.title}
                    loading="eager"
                    decoding="async"
                    draggable="false"
                    className="h-full w-full select-none object-cover object-top will-change-transform"
                  />

                  {/* base darkening */}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" />

                  {/* red tint at the bottom edge */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#E32636]/20 to-transparent" />

                  {/* depth shade (driven by scroll) */}
                  <div
                    data-beyond-shade
                    className="pointer-events-none absolute inset-0 bg-[#050304]"
                    style={{ opacity: index === 0 ? 0 : 0.62 }}
                  />

                  {/* light streak (driven by scroll) */}
                  <div
                    data-beyond-shine
                    className="pointer-events-none absolute inset-y-0 -left-1/4 w-1/2"
                    style={{
                      background:
                        "linear-gradient(105deg, transparent 0%, rgba(255,255,255,0.0) 30%, rgba(255,210,214,0.28) 50%, rgba(255,255,255,0.0) 70%, transparent 100%)",
                      opacity: 0,
                    }}
                  />

                  {/* corner badge */}
                  <div className="pointer-events-none absolute left-2.5 top-2.5 rounded-full border border-white/10 bg-black/60 px-2 py-0.5 text-[9px] font-bold tracking-widest text-white/85">
                    {photo.id}
                  </div>
                </div>
              );
            })}
          </div>

          {/* ACTIVE TEXT */}
          <div
            data-beyond-text
            className="mt-4 max-w-xl px-3 text-center sm:mt-6"
          >
            <span
              className="mb-1.5 block text-[9px] font-bold tracking-[0.3em] sm:text-[10px]"
              style={{ color: ACCENT }}
            >
              / {currentPhoto.id} — BEYOND THE CODE
            </span>

            <h2 className="text-[clamp(1.65rem,5.5vw,3.5rem)] font-black uppercase leading-[0.98] tracking-[-0.04em] text-white">
              {firstPart} <span style={{ color: ACCENT }}>{lastWord}</span>
            </h2>

            <p className="mt-2 text-xs font-semibold tracking-wide text-white/90 sm:text-sm lg:text-base">
              {currentPhoto.subtitle}
            </p>

            <p className="mx-auto mt-1.5 max-w-md text-[11px] leading-5 text-white/70 sm:text-xs sm:leading-6">
              {currentPhoto.description}
            </p>
          </div>
        </div>

        {/* BOTTOM COUNTER + PROGRESS */}
        <div className="relative z-20 shrink-0">
          <div className="mb-2.5 flex items-center justify-between text-[10px] font-bold tracking-[0.2em] text-white/50">
            <span>PERSONAL SPACE</span>
            <span className="font-black tracking-widest text-white/80">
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
                  className="absolute inset-0"
                  style={{
                    backgroundColor: ACCENT,
                    boxShadow: `0 0 10px ${ACCENT}`,
                    transform: idx === 0 ? "scaleX(1)" : "scaleX(0)",
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .bc-ghost {
          color: transparent;
          -webkit-text-stroke: 1px rgba(227, 38, 54, 0.14);
        }

        .bc-breathe {
          animation: bcBreathe 7s ease-in-out infinite;
          will-change: transform, opacity;
        }

        @keyframes bcBreathe {
          0%, 100% { transform: translate(-50%, -50%) scale(0.92); opacity: 0.75; }
          50% { transform: translate(-50%, -50%) scale(1.08); opacity: 1; }
        }

        /* perspective floor */
        .bc-floor {
          transform: perspective(520px) rotateX(62deg);
          transform-origin: 50% 100%;
          -webkit-mask-image: linear-gradient(to top, black 5%, transparent 85%);
          mask-image: linear-gradient(to top, black 5%, transparent 85%);
        }

        .bc-floor-grid {
          top: -64px;
          height: calc(100% + 64px);
          background-image:
            linear-gradient(rgba(227, 38, 54, 0.32) 1px, transparent 1px),
            linear-gradient(90deg, rgba(227, 38, 54, 0.32) 1px, transparent 1px);
          background-size: 64px 64px;
          animation: bcFloor 3.2s linear infinite;
          will-change: transform;
        }

        @keyframes bcFloor {
          from { transform: translate3d(0, 0, 0); }
          to { transform: translate3d(0, 64px, 0); }
        }

        /* embers */
        .bc-ember {
          position: absolute;
          bottom: -10px;
          width: var(--ember-size);
          height: var(--ember-size);
          border-radius: 50%;
          background: #ff4d5e;
          box-shadow: 0 0 10px rgba(255, 60, 80, 0.9), 0 0 22px rgba(227, 38, 54, 0.5);
          opacity: 0;
          animation: bcEmber linear infinite;
          will-change: transform, opacity;
        }

        @keyframes bcEmber {
          0% { transform: translate3d(0, 0, 0); opacity: 0; }
          15% { opacity: 0.85; }
          60% { opacity: 0.5; }
          100% { transform: translate3d(40px, -90vh, 0); opacity: 0; }
        }

        @media (max-width: 640px) {
          .bc-ghost { display: none; }
          .bc-ember:nth-child(n+7) { display: none; }
        }

        @media (prefers-reduced-motion: reduce) {
          .beyond-section .bc-breathe,
          .beyond-section .bc-floor-grid,
          .beyond-section .bc-ember {
            animation: none !important;
          }
        }
      `}</style>
    </section>
  );
};

export default BeyondCode;