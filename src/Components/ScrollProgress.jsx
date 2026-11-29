import { useEffect, useRef } from "react";

// Thin red line at the very top that fills while you scroll the page.
// Only one transform is written per frame, so it costs almost nothing.
const ScrollProgress = () => {
  const barRef = useRef(null);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;

      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, window.scrollY / max) : 0;

      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${progress})`;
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
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[9990] h-[3px]"
    >
      <div
        ref={barRef}
        className="h-full origin-left bg-gradient-to-r from-[#E32636] via-[#ff6a5c] to-[#ffb199]"
        style={{
          transform: "scaleX(0)",
          boxShadow: "0 0 12px rgba(227,38,54,0.7)",
        }}
      />
    </div>
  );
};

export default ScrollProgress;
