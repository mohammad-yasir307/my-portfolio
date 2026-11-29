import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";

const WORDS = ["DESIGN", "CODE", "ANIMATE", "CREATE"];

const TYPE_MS = 75;
const HOLD_MS = 480;
const ERASE_MS = 35;
const START_MS = 200;
const END_HOLD_MS = 550;

const SEGMENTS = (() => {
  let time = START_MS;

  return WORDS.map((word, idx) => {
    const start = time;
    const len = word.length;
    const isLast = idx === WORDS.length - 1;

    time += len * TYPE_MS + (isLast ? END_HOLD_MS : HOLD_MS + len * ERASE_MS);

    return { start, word, len, isLast, end: time };
  });
})();

const TOTAL_MS = SEGMENTS[SEGMENTS.length - 1].end;

const easeInOutSine = (t) => -(Math.cos(Math.PI * t) - 1) / 2;

const getFrame = (elapsed) => {
  for (let index = 0; index < SEGMENTS.length; index += 1) {
    const { start, len, isLast, end } = SEGMENTS[index];

    if (elapsed < start) break;
    if (elapsed >= end && !isLast) continue;

    const typeEnd = start + len * TYPE_MS;
    const holdEnd = typeEnd + (isLast ? END_HOLD_MS : HOLD_MS);

    if (elapsed < typeEnd) {
      return { index, count: Math.floor((elapsed - start) / TYPE_MS) + 1 };
    }

    if (elapsed < holdEnd || isLast) {
      return { index, count: len };
    }

    return {
      index,
      count: Math.max(0, len - Math.floor((elapsed - holdEnd) / ERASE_MS) - 1),
    };
  }

  return { index: -1, count: 0 };
};

const Preloader = ({ onComplete }) => {
  const [frame, setFrame] = useState({ index: -1, count: 0 });

  const counterRef = useRef(null);
  const barRef = useRef(null);
  const onCompleteRef = useRef(onComplete);

  // Keep latest callback without restarting the animation effect
  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion) {
      onCompleteRef.current?.();
      return;
    }

    let raf;
    let start;
    let finished = false;

    const tick = (now) => {
      if (!start) start = now;

      const elapsed = now - start;
      const t = Math.min(1, elapsed / TOTAL_MS);
      const progress = easeInOutSine(t);

      if (counterRef.current) {
        counterRef.current.textContent = String(
          Math.round(progress * 100)
        ).padStart(3, "0");
      }

      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${progress})`;
      }

      const next = getFrame(elapsed);

      setFrame((previous) =>
        previous.index === next.index && previous.count === next.count
          ? previous
          : next
      );

      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else if (!finished) {
        finished = true;
        onCompleteRef.current?.();
      }
    };

    raf = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{
        y: "-100%",
        transition: {
          duration: 0.75,
          ease: [0.76, 0, 0.24, 1],
        },
      }}
      className="
        fixed inset-0 z-[99999]
        flex h-[100dvh] flex-col justify-between
        overflow-hidden bg-[#080808]
        px-5 py-5 text-white
        sm:px-10 sm:py-8
      "
    >
      {/* Faint grid */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.04) 1px,transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage:
            "radial-gradient(ellipse 80% 70% at 50% 50%, #000 20%, transparent 80%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 70% at 50% 50%, #000 20%, transparent 80%)",
        }}
      />

      {/* TOP BAR */}
      <div className="relative z-10 flex items-start justify-between">
        <div>
          <p className="text-xs font-black tracking-[0.3em] sm:text-sm">
            YASIR<span className="text-[#E32636]">.</span>DEV
          </p>
          <p className="mt-1.5 text-[9px] tracking-[0.3em] text-white/40 sm:text-[10px]">
            CREATIVE DEVELOPER
          </p>
        </div>

        <div className="text-right">
          <p className="text-[9px] tracking-[0.3em] text-white/40 sm:text-[10px]">
            PORTFOLIO
          </p>
          <p className="mt-1.5 text-xs font-bold tracking-[0.3em] sm:text-sm">
            2026
          </p>
        </div>
      </div>

      {/* CENTER: TYPED WORDS */}
      <div className="relative z-10 flex flex-1 items-center justify-center px-2">
        <p className="text-center text-[clamp(3rem,13vw,11rem)] font-black leading-[0.95] tracking-[-0.07em]">
          <span className="relative inline-block whitespace-nowrap">
            <span className="invisible">
              {frame.index >= 0 ? WORDS[frame.index] : "\u00A0"}
            </span>

            <span className="absolute inset-0 text-left">
              {frame.index >= 0
                ? WORDS[frame.index].slice(0, frame.count)
                : ""}
              <span className="preloader-caret" />
            </span>
          </span>
        </p>
      </div>

      {/* BOTTOM: COUNTER + LOADING STATUS */}
      <div className="relative z-10 flex items-end justify-between gap-4 pb-3 sm:pb-4">
        <div className="flex items-end gap-2">
          <span
            ref={counterRef}
            className="text-[clamp(4rem,16vw,11rem)] font-black leading-[0.78] tracking-[-0.06em] tabular-nums"
          >
            000
          </span>
          <span className="mb-1 text-xl font-black text-[#E32636] sm:text-3xl">
            %
          </span>
        </div>

        <div className="pb-2 text-right">
          <p className="text-[9px] tracking-[0.35em] text-white/40 sm:text-[10px]">
            LOADING EXPERIENCE
          </p>
          <p className="mt-1.5 flex items-center justify-end gap-2 text-[9px] tracking-[0.3em] text-white/70 sm:text-[10px]">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#E32636]" />
            ENTERING
          </p>
        </div>
      </div>

      {/* BOTTOM PROGRESS LINE */}
      <div className="absolute inset-x-0 bottom-0 z-10 h-[3px] bg-white/10">
        <div
          ref={barRef}
          className="h-full origin-left bg-[#E32636]"
          style={{ transform: "scaleX(0)" }}
        />
      </div>

      <style>{`
        .preloader-caret {
          display: inline-block;
          width: 0.07em;
          height: 0.75em;
          margin-left: 0.04em;
          vertical-align: -0.02em;
          background: #e32636;
          animation: preloaderCaret 0.8s steps(1) infinite;
        }

        @keyframes preloaderCaret {
          50% { opacity: 0; }
        }

        @media (prefers-reduced-motion: reduce) {
          .preloader-caret { animation: none; }
        }
      `}</style>
    </motion.div>
  );
};

export default Preloader;