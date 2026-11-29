import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Mobile address-bar show/hide fires resize events which re-calculate every
// pin and makes sections jump. This stops ScrollTrigger from reacting to them.
ScrollTrigger.config({ ignoreMobileResize: true });

// Height of the page at the moment of the last ScrollTrigger refresh.
// A refresh is heavy (it re-measures every pin and trigger), so it is only
// repeated when the page height really changed since the last one.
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

// One shared Lenis instance for the entire application.
let lenisInstance = null;

const EASE_OUT_EXPO = (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t));

// Reusable navigation function for Navbar and other components.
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
    behavior: "auto",
  });
};

const SmoothScroll = () => {
  useEffect(() => {
    if (lenisInstance) return;

    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
      infinite: false,
      autoRaf: false, // GSAP ticker drives Lenis (single RAF loop)
      syncTouch: false,
    });

    lenisInstance = lenis;

    // Lenis -> ScrollTrigger sync (same frame, so pins never lag the scroll).
    lenis.on("scroll", ScrollTrigger.update);

    const updateLenis = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateLenis);
    gsap.ticker.lagSmoothing(0);

    // ---------------------------------------------------------------
    // REFRESH MANAGEMENT
    // Pin start/end positions are measured in pixels. If the page height
    // changes after they were measured (fonts, images, Hero typing, etc.)
    // the pin starts at the wrong place -> "jump to top" feeling.
    // ---------------------------------------------------------------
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

    // Refresh once everything (images, fonts) has really loaded.
    window.addEventListener("load", scheduleRefresh);

    if (document.fonts?.ready) {
      document.fonts.ready.then(scheduleRefresh);
    }

    // Refresh whenever the total document height changes.
    let lastHeight = document.documentElement.scrollHeight;

    const resizeObserver = new ResizeObserver(() => {
      const nextHeight = document.documentElement.scrollHeight;

      // Ignore the height changes caused by pin-spacers growing while
      // ScrollTrigger itself is refreshing.
      if (Math.abs(nextHeight - lastHeight) > 2) {
        lastHeight = nextHeight;
        scheduleRefresh();
      }
    });

    resizeObserver.observe(document.body);

    // Intercept every internal hash link across the website.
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

    // The heavy refresh already happened while the preloader was showing.
    // Here it only runs if the page height changed after that.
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