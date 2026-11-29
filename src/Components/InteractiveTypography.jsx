
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const InteractiveTypography = ({
  text,
  className = "",
  outlineColor = "#E32636",
  fillColor = "#FFFFFF",
  outline = true,
}) => {
  const containerRef = useRef(null);
  const cursorRef = useRef(null);

  const characters = Array.from(text);

  useGSAP(
    () => {
      const container = containerRef.current;
      const cursor = cursorRef.current;

      if (!container || !cursor) return;

      const letters = gsap.utils.toArray(
        "[data-interactive-letter]",
        container
      );

      const moveCursorX = gsap.quickTo(cursor, "x", {
        duration: 0.14,
        ease: "power3.out",
      });

      const moveCursorY = gsap.quickTo(cursor, "y", {
        duration: 0.14,
        ease: "power3.out",
      });

      let activeLetter = null;
      let isTouching = false;

      const resetLetter = (letter) => {
        if (!letter) return;

        gsap.to(letter, {
          scale: 1,
          x: 0,
          y: 0,
          rotate: 0,
          color: fillColor,
          duration: 0.3,
          ease: "power3.out",
          overwrite: "auto",
        });

        letter.style.zIndex = "1";
      };

      const activateLetter = (letter) => {
        if (activeLetter === letter) return;

        if (activeLetter) {
          resetLetter(activeLetter);
        }

        activeLetter = letter;

        if (!letter) return;

        const index = letters.indexOf(letter);

        letter.style.zIndex = "20";

        gsap.to(letter, {
          scale: 1.3,
          x: index % 2 === 0 ? 1 : -1,
          y: -1.5,
          rotate: index % 2 === 0 ? 0.8 : -0.8,
          color: "#FFFFFF",
          duration: 0.3,
          ease: "elastic.out(1, 0.55)",
          overwrite: "auto",
        });
      };

      const getLetter = (event) => {
        const target = document.elementFromPoint(
          event.clientX,
          event.clientY
        );

        const letter = target?.closest(
          "[data-interactive-letter]"
        );

        return letter && container.contains(letter)
          ? letter
          : null;
      };

      const moveCursor = (event) => {
        const rect = container.getBoundingClientRect();

        moveCursorX(event.clientX - rect.left - 26);
        moveCursorY(event.clientY - rect.top - 26);
      };

      // Desktop interaction
      const handleDesktopMove = (event) => {
        moveCursor(event);
        activateLetter(getLetter(event));
      };

      const showCursor = () => {
        gsap.to(cursor, {
          opacity: 1,
          scale: 1,
          duration: 0.2,
          ease: "power2.out",
        });
      };

      const hideCursor = () => {
        activateLetter(null);

        gsap.to(cursor, {
          opacity: 0,
          scale: 0.7,
          duration: 0.2,
          ease: "power2.out",
        });
      };

      // Mobile touch interaction
      const handleTouchStart = (event) => {
        if (event.pointerType !== "touch") return;

        isTouching = true;

        moveCursor(event);
        showCursor();

        activateLetter(getLetter(event));
      };

      const handleTouchMove = (event) => {
        if (event.pointerType !== "touch" || !isTouching) return;

        moveCursor(event);
        activateLetter(getLetter(event));
      };

      const handleTouchEnd = (event) => {
        if (event.pointerType !== "touch") return;

        isTouching = false;

        gsap.to(cursor, {
          opacity: 0,
          scale: 0.7,
          duration: 0.2,
          ease: "power2.out",
        });
      };

      const handleTouchCancel = () => {
        isTouching = false;
        activateLetter(null);

        gsap.to(cursor, {
          opacity: 0,
          scale: 0.7,
          duration: 0.2,
        });
      };

      const media = gsap.matchMedia();

      // Desktop
      media.add(
        "(hover: hover) and (pointer: fine) and (min-width: 768px)",
        () => {
          container.style.cursor = "none";

          container.addEventListener("pointerenter", showCursor);
          container.addEventListener("pointermove", handleDesktopMove);
          container.addEventListener("pointerleave", hideCursor);

          return () => {
            container.style.cursor = "";

            container.removeEventListener("pointerenter", showCursor);
            container.removeEventListener("pointermove", handleDesktopMove);
            container.removeEventListener("pointerleave", hideCursor);

            hideCursor();
          };
        }
      );

      // Mobile and touch devices
      media.add(
        "(hover: none), (pointer: coarse), (max-width: 767px)",
        () => {
          container.addEventListener("pointerdown", handleTouchStart);
          container.addEventListener("pointermove", handleTouchMove);
          container.addEventListener("pointerup", handleTouchEnd);
          container.addEventListener("pointercancel", handleTouchCancel);

          return () => {
            container.removeEventListener("pointerdown", handleTouchStart);
            container.removeEventListener("pointermove", handleTouchMove);
            container.removeEventListener("pointerup", handleTouchEnd);
            container.removeEventListener("pointercancel", handleTouchCancel);

            isTouching = false;
            activateLetter(null);
          };
        }
      );

      return () => {
        media.revert();
        gsap.killTweensOf([cursor, ...letters]);
      };
    },
    {
      scope: containerRef,
      dependencies: [text, fillColor],
    }
  );

  return (
    <div
      ref={containerRef}
      className={`relative select-none ${className}`}
      aria-label={text}
    >
      <span className="sr-only">{text}</span>

      {/* Typography */}
      <span
        aria-hidden="true"
        className="flex flex-wrap"
        style={{
          columnGap: 0,
          rowGap: 0,
        }}
      >
        {characters.map((character, index) => {
          if (character === " ") {
            return (
              <span
                key={`space-${index}`}
                className="inline-block shrink-0"
                style={{ width: "0.16em" }}
              />
            );
          }

          return (
            <span
              key={`${character}-${index}`}
              data-interactive-letter
              className="relative inline-block"
              style={{
                color: fillColor,
                transformOrigin: "center center",
                willChange: "transform, color",
                zIndex: 1,
              }}
            >
              {outline && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    color: "transparent",
                    WebkitTextStroke: `1px ${outlineColor}`,
                    transform: "translate(0.045em, 0.045em)",
                    opacity: 0.8,
                  }}
                >
                  {character}
                </span>
              )}

              <span className="relative z-10">
                {character}
              </span>
            </span>
          );
        })}
      </span>

      {/* Simple circular cursor */}
      <div
        ref={cursorRef}
        className="pointer-events-none absolute left-0 top-0 z-[100001] h-[52px] w-[52px] rounded-full border-[1.5px] border-[#E32636] opacity-0 shadow-[0_0_15px_rgba(227,38,54,0.3)]"
        style={{
          transform: "translate(-100px, -100px) scale(0.7)",
        }}
      >
        <div className="absolute inset-[5px] rounded-full border border-white/20" />
      </div>
    </div>
  );
};

export default InteractiveTypography;
