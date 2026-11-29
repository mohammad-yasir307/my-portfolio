import { useEffect, useRef, useState } from "react";
import { ArrowUp } from "lucide-react";
import { scrollToSection } from "./SmoothScroll";

const RADIUS = 20;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

// Round button with a progress ring. Appears after the Hero.
const BackToTop = () => {
  const ringRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let frame = 0;
    let lastVisible = false;

    const update = () => {
      frame = 0;

      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, window.scrollY / max) : 0;

      if (ringRef.current) {
        ringRef.current.style.strokeDashoffset = String(
          CIRCUMFERENCE * (1 - progress)
        );
      }

      const shouldShow = window.scrollY > window.innerHeight * 1.2;

      if (shouldShow !== lastVisible) {
        lastVisible = shouldShow;
        setVisible(shouldShow);
      }
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <button
      type="button"
      aria-label="Back to top"
      data-cursor="hover"
      onClick={() => scrollToSection("home")}
      tabIndex={visible ? 0 : -1}
      className={`
        fixed bottom-16 right-4 z-[9985] flex h-10 w-10 items-center justify-center
        rounded-full border border-white/15 bg-black/60 text-white
        transition-all duration-500 hover:border-[#E32636]/60 hover:text-[#E32636]
        sm:bottom-7 sm:right-7
        sm:h-12 sm:w-12
        ${visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"}
      `}
    >
      <svg
        viewBox="0 0 48 48"
        className="pointer-events-none absolute inset-0 h-full w-full -rotate-90"
      >
        <circle
          cx="24"
          cy="24"
          r={RADIUS}
          fill="none"
          stroke="rgba(255,255,255,0.1)"
          strokeWidth="2"
        />
        <circle
          ref={ringRef}
          cx="24"
          cy="24"
          r={RADIUS}
          fill="none"
          stroke="#E32636"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={CIRCUMFERENCE}
        />
      </svg>

      <ArrowUp size={16} />
    </button>
  );
};

export default BackToTop;
