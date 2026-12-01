import { useEffect, useRef } from "react";
import gsap from "gsap";

const CustomCursor = () => {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const labelRef = useRef(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!finePointer || reducedMotion) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    const label = labelRef.current;
    if (!dot || !ring || !label) return;

    // Center align via GSAP once
    gsap.set([dot, ring], {
      xPercent: -50,
      yPercent: -50,
      x: -100,
      y: -100,
      opacity: 0,
      force3D: true,
    });

    const setDotX = gsap.quickSetter(dot, "x", "px");
    const setDotY = gsap.quickSetter(dot, "y", "px");
    const setRingX = gsap.quickSetter(ring, "x", "px");
    const setRingY = gsap.quickSetter(ring, "y", "px");

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let isVisible = false;
    let currentState = "default"; // "default" | "hover" | "view"
    let lastTarget = null;

    const applyCursorState = (nextState) => {
      if (currentState === nextState) return;
      currentState = nextState;

      if (nextState === "view") {
        gsap.to(ring, {
          width: 64,
          height: 64,
          borderColor: "#E32636",
          backgroundColor: "rgba(227, 38, 54, 0.92)",
          duration: 0.22,
          ease: "power3.out",
          overwrite: "auto",
        });
        gsap.to(dot, {
          scale: 0,
          duration: 0.15,
          overwrite: "auto",
        });
        gsap.to(label, {
          opacity: 1,
          scale: 1,
          duration: 0.18,
          overwrite: "auto",
        });
      } else if (nextState === "hover") {
        gsap.to(ring, {
          width: 44,
          height: 44,
          borderColor: "#E32636",
          backgroundColor: "rgba(227, 38, 54, 0.12)",
          duration: 0.2,
          ease: "power3.out",
          overwrite: "auto",
        });
        gsap.to(dot, {
          scale: 1.35,
          backgroundColor: "#E32636",
          duration: 0.18,
          overwrite: "auto",
        });
        gsap.to(label, {
          opacity: 0,
          scale: 0.7,
          duration: 0.12,
          overwrite: "auto",
        });
      } else {
        gsap.to(ring, {
          width: 28,
          height: 28,
          borderColor: "rgba(255, 255, 255, 0.45)",
          backgroundColor: "rgba(227, 38, 54, 0)",
          duration: 0.22,
          ease: "power3.out",
          overwrite: "auto",
        });
        gsap.to(dot, {
          scale: 1,
          backgroundColor: "#FFFFFF",
          duration: 0.18,
          overwrite: "auto",
        });
        gsap.to(label, {
          opacity: 0,
          scale: 0.7,
          duration: 0.12,
          overwrite: "auto",
        });
      }
    };

    const resolveHoverState = (target) => {
      if (!target || typeof target.closest !== "function") return "default";
      const customEl = target.closest("[data-cursor]");
      if (customEl) {
        const mode = customEl.getAttribute("data-cursor");
        if (mode === "view") return "view";
        return "hover";
      }
      if (
        target.closest('a, button, [role="button"], input, textarea, select')
      ) {
        return "hover";
      }
      return "default";
    };

    const onPointerMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      // Instant 1:1 tracking for inner dot (zero lag)
      setDotX(mouseX);
      setDotY(mouseY);

      if (!isVisible) {
        isVisible = true;
        ringX = mouseX;
        ringY = mouseY;
        setRingX(ringX);
        setRingY(ringY);
        gsap.to([dot, ring], { opacity: 1, duration: 0.2, overwrite: "auto" });
      }

      if (e.target !== lastTarget) {
        lastTarget = e.target;
        applyCursorState(resolveHoverState(e.target));
      }
    };

    const onPointerLeave = () => {
      isVisible = false;
      lastTarget = null;
      gsap.to([dot, ring], { opacity: 0, duration: 0.2, overwrite: "auto" });
    };

    const onPointerDown = () => {
      gsap.to(ring, { scale: 0.84, duration: 0.12, overwrite: "auto" });
    };

    const onPointerUp = () => {
      gsap.to(ring, { scale: 1, duration: 0.2, ease: "back.out(2)", overwrite: "auto" });
    };

    const updateRing = () => {
      if (!isVisible) return;
      ringX += (mouseX - ringX) * 0.34;
      ringY += (mouseY - ringY) * 0.34;
      setRingX(ringX);
      setRingY(ringY);
    };

    gsap.ticker.add(updateRing);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });

    return () => {
      gsap.ticker.remove(updateRing);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
    };
  }, []);

  return (
    <>
      {/* Outer Smooth Ring */}
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[9999] flex h-7 w-7 items-center justify-center rounded-full border border-white/45 opacity-0"
        style={{ willChange: "transform" }}
      >
        <span
          ref={labelRef}
          className="text-[9px] font-black tracking-[0.16em] text-white opacity-0"
        >
          VIEW
        </span>
      </div>

      {/* Inner Instant Dot */}
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[9999] h-1.5 w-1.5 rounded-full bg-white opacity-0"
        style={{ willChange: "transform" }}
      />
    </>
  );
};

export default CustomCursor;