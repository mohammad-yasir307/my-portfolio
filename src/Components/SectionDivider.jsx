import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// "03 ----------------------------- SKILLS" line that draws itself
// when it enters the screen.
const SectionDivider = ({ number, label }) => {
  const rootRef = useRef(null);

  useGSAP(
    () => {
      const root = rootRef.current;

      if (!root) return;

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
      }

      const line = root.querySelector("[data-divider-line]");
      const items = root.querySelectorAll("[data-divider-item]");

      gsap.set(line, { scaleX: 0 });
      gsap.set(items, { opacity: 0, y: 14 });

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: "top 92%",
          toggleActions: "play none none none",
        },
      });

      timeline
        .to(items[0], { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" })
        .to(line, { scaleX: 1, duration: 1.1, ease: "power3.inOut" }, "<0.1")
        .to(items[1], { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, "<0.5");
    },
    { scope: rootRef }
  );

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="flex items-center gap-4 bg-[#080808] px-6 py-10 sm:gap-6 sm:px-10 sm:py-14 lg:px-16"
    >
      <span
        data-divider-item
        className="text-[11px] font-bold tracking-[0.3em] text-[#E32636] sm:text-xs"
      >
        {number}
      </span>

      <span
        data-divider-line
        className="h-px flex-1 origin-left bg-gradient-to-r from-[#E32636] via-white/25 to-white/5"
      />

      <span
        data-divider-item
        className="text-[11px] font-semibold tracking-[0.35em] text-white/50 sm:text-xs"
      >
        {label}
      </span>
    </div>
  );
};

export default SectionDivider;
