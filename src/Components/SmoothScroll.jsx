import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

ScrollTrigger.config({ ignoreMobileResize: true });

let lastRefreshedHeight = 0;

ScrollTrigger.addEventListener("refresh", () => {
  lastRefreshedHeight = document.documentElement.scrollHeight;
});

const refreshIfHeightChanged = () => {
  const height = document.documentElement.scrollHeight;

  if (Math.abs(height - lastRefreshedHeight) > 2) {
    ScrollTrigger.refresh();
  }
};

let lenisInstance = null;

const EASE_OUT_EXPO = (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t));

export const scrollToSection = (target, options = {}) => {
  const element =
    typeof target === "string" ? document.getElementById(target) : target;

  if (!element) return;

  if (lenisInstance) {
    lenisInstance.scrollTo(element, {
      offset: 0,
      duration: 1.2,
      easing: EASE_OUT_EXPO,
      ...options,
    });
    return;
  }

  window.scrollTo({
    top: element.getBoundingClientRect().top + window.scrollY,
    behavior: "smooth",
  });
};

const SmoothScroll = () => {
  useEffect(() => {
    // Mobile / touch devices pe native scroll use karo — zero pin/sticky jump
    const isTouchDevice = window.matchMedia(
      "(hover: none), (pointer: coarse)"
    ).matches;

    if (isTouchDevice) return;
    if (lenisInstance) return;

    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
      infinite: false,
      autoRaf: false,
      syncTouch: false,
    });

    lenisInstance = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    const updateLenis = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateLenis);
    gsap.ticker.lagSmoothing(0);

    let refreshTimer;

    const scheduleRefresh = () => {
      clearTimeout(refreshTimer);
      refreshTimer = setTimeout(() => {
        refreshIfHeightChanged();
      }, 150);
    };

    const handleRefresh = () => {
      lenis.resize();
    };

    ScrollTrigger.addEventListener("refresh", handleRefresh);
    window.addEventListener("load", scheduleRefresh);

    if (document.fonts?.ready) {
      document.fonts.ready.then(scheduleRefresh);
    }

    let lastHeight = document.documentElement.scrollHeight;

    const resizeObserver = new ResizeObserver(() => {
      const nextHeight = document.documentElement.scrollHeight;

      if (Math.abs(nextHeight - lastHeight) > 2) {
        lastHeight = nextHeight;
        scheduleRefresh();
      }
    });

    resizeObserver.observe(document.body);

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

      const target = document.getElementById(targetId);
      if (!target) return;

      event.preventDefault();

      lenis.scrollTo(target, {
        offset: 0,
        duration: 1.2,
        easing: EASE_OUT_EXPO,
      });
    };

    document.addEventListener("click", handleAnchorClick, true);

    let firstFrame;
    let secondFrame;

    firstFrame = requestAnimationFrame(() => {
      secondFrame = requestAnimationFrame(() => {
        refreshIfHeightChanged();
      });
    });

    return () => {
      cancelAnimationFrame(firstFrame);
      cancelAnimationFrame(secondFrame);
      clearTimeout(refreshTimer);

      resizeObserver.disconnect();
      window.removeEventListener("load", scheduleRefresh);
      document.removeEventListener("click", handleAnchorClick, true);

      ScrollTrigger.removeEventListener("refresh", handleRefresh);

      lenis.off("scroll", ScrollTrigger.update);
      gsap.ticker.remove(updateLenis);
      lenis.destroy();

      if (lenisInstance === lenis) {
        lenisInstance = null;
      }

      gsap.ticker.lagSmoothing(500, 33);
    };
  }, []);

  return null;
};

export default SmoothScroll;