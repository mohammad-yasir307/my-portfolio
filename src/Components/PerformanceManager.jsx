import { useEffect } from "react";
import gsap from "gsap";

// Sections are treated as "off-screen" when they are further than this
// away from the viewport. A big margin means animations are already
// running again BEFORE the section scrolls into view (no visible pop).
const ROOT_MARGIN = "400px 0px 400px 0px";

// GSAP infinite tweens that THIS component paused (so it never
// resumes something that another part of the app paused on purpose).
const pausedGsap = new Set();

// tween -> the <section> it lives in (cached, so lookup happens once)
const sectionOfAnimation = new WeakMap();

// section -> browser animations (CSS / WAAPI) paused by this component
const pausedBrowserAnimations = new Map();

// ------------------------------------------------------------------
// CSS keyframe + Web Animations (infinite ones only)
// Uses the Animation API instead of CSS selectors, so toggling a
// section never forces the browser to re-style the whole section.
// ------------------------------------------------------------------

const isInfinite = (animation) => {
  try {
    return animation.effect?.getComputedTiming().iterations === Infinity;
  } catch {
    return false;
  }
};

const pauseBrowserAnimations = (section) => {
  if (typeof section.getAnimations !== "function") return;

  let animations = [];

  try {
    animations = section.getAnimations({ subtree: true });
  } catch {
    return;
  }

  const list = pausedBrowserAnimations.get(section) ?? [];

  animations.forEach((animation) => {
    if (animation.playState === "running" && isInfinite(animation)) {
      animation.pause();
      list.push(animation);
    }
  });

  if (list.length) pausedBrowserAnimations.set(section, list);
};

const resumeBrowserAnimations = (section) => {
  const list = pausedBrowserAnimations.get(section);

  if (!list) return;

  list.forEach((animation) => {
    if (animation.playState === "paused") animation.play();
  });

  pausedBrowserAnimations.delete(section);
};

// ------------------------------------------------------------------
// GSAP infinite tweens
// ------------------------------------------------------------------

const getFirstElementTarget = (animation) => {
  try {
    if (typeof animation.targets === "function") {
      const targets = animation.targets();

      for (let i = 0; i < targets.length; i += 1) {
        if (targets[i] instanceof Element) return targets[i];
      }

      return null;
    }

    // Timeline: look inside its children for the first DOM target.
    if (typeof animation.getChildren === "function") {
      const children = animation.getChildren(true, true, false);

      for (let i = 0; i < children.length; i += 1) {
        const targets = children[i].targets?.() ?? [];

        for (let j = 0; j < targets.length; j += 1) {
          if (targets[j] instanceof Element) return targets[j];
        }
      }
    }
  } catch {
    // Ignore: unknown animation shape.
  }

  return null;
};

const syncInfiniteGsapAnimations = () => {
  const animations = gsap.globalTimeline.getChildren(false, true, true);

  animations.forEach((animation) => {
    if (
      typeof animation.repeat !== "function" ||
      animation.repeat() !== -1
    ) {
      return;
    }

    let section = sectionOfAnimation.get(animation);

    if (section === undefined) {
      const element = getFirstElementTarget(animation);
      section = element ? element.closest("section[id]") : null;
      sectionOfAnimation.set(animation, section);
    }

    if (!section) return;

    const isOffscreen = section.dataset.offscreen === "true";

    if (isOffscreen && !animation.paused()) {
      animation.paused(true);
      pausedGsap.add(animation);
    } else if (!isOffscreen && pausedGsap.has(animation)) {
      animation.paused(false);
      pausedGsap.delete(animation);
    }
  });
};

/**
 * PerformanceManager
 *
 * Marks every <section id="..."> with data-offscreen="true|false".
 *  - Pauses infinite CSS / Web animations of off-screen sections.
 *  - Pauses infinite GSAP animations of off-screen sections.
 *  - TechToolbox reads the attribute to stop
 *    rendering / physics while their section is off-screen.
 *
 * Nothing changes visually: work only stops while you cannot see it.
 *
 * Props:
 *  sectionCount - how many sections are mounted (re-scan when it grows)
 *  forceHidden  - treat every section as off-screen (used on preloader)
 */
const PerformanceManager = ({ sectionCount = 0, forceHidden = false }) => {
  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll("section[id]")
    );

    if (!sections.length) return;

    // Old browser without IntersectionObserver: never pause anything.
    if (typeof IntersectionObserver === "undefined") {
      sections.forEach((section) => {
        section.dataset.offscreen = "false";
      });
      return;
    }

    const visibility = new Map(
      sections.map((section) => [section, true])
    );

    const apply = () => {
      let changed = false;

      sections.forEach((section) => {
        const hidden = forceHidden || !visibility.get(section);
        const value = hidden ? "true" : "false";

        // Avoid animation scans and DOM writes when visibility is unchanged.
        if (section.dataset.offscreen === value) return;

        changed = true;
        section.dataset.offscreen = value;

        if (hidden) {
          pauseBrowserAnimations(section);
        } else {
          resumeBrowserAnimations(section);
        }
      });

      if (changed) syncInfiniteGsapAnimations();
    };

    // Catch animations that started slightly after the sections mounted.
    const lateSync = setTimeout(() => {
      sections.forEach((section) => {
        if (section.dataset.offscreen === "true") {
          pauseBrowserAnimations(section);
        }
      });

      syncInfiniteGsapAnimations();
    }, 800);

    if (forceHidden) {
      apply();

      return () => {
        clearTimeout(lateSync);
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          visibility.set(entry.target, entry.isIntersecting);
        });

        apply();
      },
      { rootMargin: ROOT_MARGIN }
    );

    sections.forEach((section) => observer.observe(section));

    return () => {
      clearTimeout(lateSync);
      observer.disconnect();
    };
  }, [sectionCount, forceHidden]);

  return null;
};

export default PerformanceManager;