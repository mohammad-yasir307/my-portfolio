import { useEffect, useRef, useState } from "react";

const HOVER_SELECTOR = "a, button, [role='button'], [data-cursor='hover']";

const RING_SIZE = 32;
const DOT_SIZE = 6;

// Ring follow speed (0 - 1). Higher = tighter / faster. 1 = no delay at all.
const RING_FOLLOW = 0.5;

const CustomCursor = () => {
  const [isDesktop, setIsDesktop] = useState(false);

  const rootRef = useRef(null);
  const ringRef = useRef(null);
  const ringInnerRef = useRef(null);
  const dotRef = useRef(null);
  const dotInnerRef = useRef(null);

  // Only show the custom cursor on devices with a real mouse.
  useEffect(() => {
    const mediaQuery = window.matchMedia("(pointer: fine)");

    const checkDevice = () => {
      setIsDesktop(mediaQuery.matches);
    };

    checkDevice();
    mediaQuery.addEventListener("change", checkDevice);

    return () => {
      mediaQuery.removeEventListener("change", checkDevice);
    };
  }, []);

  useEffect(() => {
    if (!isDesktop) return;

    const root = rootRef.current;
    const ring = ringRef.current;
    const ringInner = ringInnerRef.current;
    const dot = dotRef.current;
    const dotInner = dotInnerRef.current;

    if (!root || !ring || !ringInner || !dot || !dotInner) return;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;

    let isVisible = false;
    let isHovering = false;
    let rafId = null;
    let lastTime = 0;

    // One write per frame. No React state, no spring library, no DOM queries here.
    const render = (time) => {
      const delta = Math.min(time - lastTime, 50);
      lastTime = time;

      // Frame-rate independent smoothing (same feel on 60Hz and 144Hz screens)
      const t = 1 - Math.pow(1 - RING_FOLLOW, delta / 16.667);

      ringX += (mouseX - ringX) * t;
      ringY += (mouseY - ringY) * t;

      // Dot sticks exactly to the real mouse position (zero lag)
      dot.style.transform = `translate3d(${mouseX - DOT_SIZE / 2}px, ${
        mouseY - DOT_SIZE / 2
      }px, 0)`;

      ring.style.transform = `translate3d(${ringX - RING_SIZE / 2}px, ${
        ringY - RING_SIZE / 2
      }px, 0)`;

      const stillMoving =
        Math.abs(mouseX - ringX) > 0.1 || Math.abs(mouseY - ringY) > 0.1;

      // Loop stops by itself when the cursor is idle (no wasted CPU)
      rafId = stillMoving ? requestAnimationFrame(render) : null;
    };

    const startLoop = () => {
      if (rafId !== null) return;
      lastTime = performance.now();
      rafId = requestAnimationFrame(render);
    };

    const handlePointerMove = (event) => {
      if (event.pointerType === "touch") return;

      mouseX = event.clientX;
      mouseY = event.clientY;

      if (!isVisible) {
        // First move: snap the ring to the mouse so it doesn't fly in.
        ringX = mouseX;
        ringY = mouseY;
        isVisible = true;
        root.style.opacity = "1";
      }

      startLoop();
    };

    // pointerover fires only when the mouse enters a NEW element,
    // so closest() runs rarely instead of on every single mouse move.
    const handlePointerOver = (event) => {
      const target = event.target;

      const nextHovering =
        target instanceof Element &&
        target.closest(HOVER_SELECTOR) !== null;

      if (nextHovering === isHovering) return;
      isHovering = nextHovering;

      const scale = nextHovering ? "scale(1.6)" : "scale(1)";

      ringInner.style.transform = scale;
      dotInner.style.transform = scale;
      ringInner.style.backgroundColor = nextHovering
        ? "rgba(227, 38, 54, 0.16)"
        : "rgba(227, 38, 54, 0)";
    };

    const handleLeaveWindow = () => {
      isVisible = false;
      root.style.opacity = "0";
    };

    document.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });
    document.addEventListener("pointerover", handlePointerOver, {
      passive: true,
    });
    document.documentElement.addEventListener(
      "mouseleave",
      handleLeaveWindow
    );

    return () => {
      document.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerover", handlePointerOver);
      document.documentElement.removeEventListener(
        "mouseleave",
        handleLeaveWindow
      );

      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [isDesktop]);

  if (!isDesktop) return null;

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[100000]"
      style={{ opacity: 0, transition: "opacity 0.2s ease-out" }}
    >
      {/* Outer ring */}
      <div
        ref={ringRef}
        className="absolute left-0 top-0"
        style={{
          width: RING_SIZE,
          height: RING_SIZE,
          transform: "translate3d(-100px, -100px, 0)",
          willChange: "transform",
        }}
      >
        <div
          ref={ringInnerRef}
          className="h-full w-full rounded-full border border-[#FF4545]"
          style={{
            backgroundColor: "rgba(227, 38, 54, 0)",
            transition:
              "transform 0.2s ease-out, background-color 0.2s ease-out",
          }}
        />
      </div>

      {/* Center dot */}
      <div
        ref={dotRef}
        className="absolute left-0 top-0"
        style={{
          width: DOT_SIZE,
          height: DOT_SIZE,
          transform: "translate3d(-100px, -100px, 0)",
          willChange: "transform",
        }}
      >
        <div
          ref={dotInnerRef}
          className="h-full w-full rounded-full bg-[#FF4545]"
          style={{ transition: "transform 0.2s ease-out" }}
        />
      </div>
    </div>
  );
};

export default CustomCursor;