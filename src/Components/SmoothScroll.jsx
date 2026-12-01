import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

ScrollTrigger.config({ ignoreMobileResize: true });

const getTargetElement = (target) => {
  if (!target) return null;
  if (typeof target !== "string") return target;
  return (
    document.getElementById(target) ||
    (target === "hero" ? document.getElementById("home") : null)
  );
};

export const scrollToSection = (target) => {
  if (target === "hero" || target === "home") {
    const heroEl = getTargetElement(target);
    if (heroEl) {
      heroEl.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    return;
  }

  const element = getTargetElement(target);
  if (!element) return;

  element.scrollIntoView({ behavior: "smooth", block: "start" });
};

const SmoothScroll = () => {
  useEffect(() => {
    const handleAnchorClick = (event) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const clickedElement = event.target;
      if (!(clickedElement instanceof Element)) return;

      const anchor = clickedElement.closest('a[href^="#"]');
      if (!anchor) return;

      const hash = anchor.getAttribute("href");
      if (!hash || hash === "#") return;

      let targetId;
      try {
        targetId = decodeURIComponent(hash.slice(1));
      } catch {
        return;
      }

      const target = getTargetElement(targetId);
      if (!target && targetId !== "hero" && targetId !== "home") return;

      event.preventDefault();
      scrollToSection(targetId);
    };

    document.addEventListener("click", handleAnchorClick);

    return () => {
      document.removeEventListener("click", handleAnchorClick);
    };
  }, []);

  return null;
};

export default SmoothScroll;