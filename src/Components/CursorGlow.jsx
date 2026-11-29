import { useEffect, useRef } from "react";
import gsap from "gsap";

// Soft red light that follows the mouse over the whole website.
// One fixed element moved with transforms only (desktop mouse only).
const CursorGlow = () => {
  const glowRef = useRef(null);

  useEffect(() => {
    const glow = glowRef.current;

    if (!glow) return;

    const canHover = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;

    if (!canHover) return;

    gsap.set(glow, { xPercent: -50, yPercent: -50, opacity: 0 });

    const moveX = gsap.quickTo(glow, "x", { duration: 0.7, ease: "power3.out" });
    const moveY = gsap.quickTo(glow, "y", { duration: 0.7, ease: "power3.out" });

    let visible = false;

    const onMove = (event) => {
      moveX(event.clientX);
      moveY(event.clientY);

      if (!visible) {
        visible = true;
        gsap.to(glow, { opacity: 1, duration: 0.6 });
      }
    };

    const onLeave = () => {
      visible = false;
      gsap.to(glow, { opacity: 0, duration: 0.4 });
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);

    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[9970] hidden h-[560px] w-[560px] rounded-full lg:block"
      style={{
        background:
          "radial-gradient(circle, rgba(227,38,54,0.07), transparent 65%)",
        willChange: "transform",
      }}
    />
  );
};

export default CursorGlow;
