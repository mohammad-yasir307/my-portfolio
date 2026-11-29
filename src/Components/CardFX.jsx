import { useEffect } from "react";

// Makes the red spotlight inside cards (data-fx-spot) follow the mouse.
// One delegated listener for the whole page, throttled to one update per frame.
const CardFX = () => {
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      return;
    }

    let frame = 0;
    let lastEvent = null;

    const update = () => {
      frame = 0;

      const target = lastEvent?.target;

      if (!(target instanceof Element)) return;

      const card = target.closest("[data-fx-spot]");

      if (!card) return;

      const rect = card.getBoundingClientRect();

      card.style.setProperty("--fx-x", `${lastEvent.clientX - rect.left}px`);
      card.style.setProperty("--fx-y", `${lastEvent.clientY - rect.top}px`);
    };

    const onMove = (event) => {
      lastEvent = event;

      if (!frame) frame = requestAnimationFrame(update);
    };

    document.addEventListener("pointermove", onMove, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("pointermove", onMove);
    };
  }, []);

  return null;
};

export default CardFX;
