import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { scrollToSection } from "./SmoothScroll";

const NAV_ITEMS = [
  { label: "Home", target: "hero" },
  { label: "About", target: "about" },
  { label: "Projects", target: "projects" },
  { label: "Skills", target: "skills" },
  { label: "Beyond Code", target: "beyond-code" },
];

const drawerVariants = {
  hidden: {
    opacity: 0,
    x: "100%",
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.42,
      ease: [0.22, 1, 0.36, 1],
      when: "beforeChildren",
      staggerChildren: 0.06,
      delayChildren: 0.08,
    },
  },
  exit: {
    opacity: 0,
    x: "100%",
    transition: {
      duration: 0.3,
      ease: [0.4, 0, 0.2, 1],
      when: "afterChildren",
      staggerChildren: 0.03,
      staggerDirection: -1,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    x: 28,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.35,
      ease: [0.22, 1, 0.36, 1],
    },
  },
  exit: {
    opacity: 0,
    x: 16,
    transition: {
      duration: 0.2,
      ease: [0.4, 0, 1, 1],
    },
  },
};

const Navbar = () => {
  const headerRef = useRef(null);
  const iconRef = useRef(null);
  const ctaRef = useRef(null);

  const [menuOpen, setMenuOpen] = useState(false);
  const [activeTarget, setActiveTarget] = useState("hero");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [reached, setReached] = useState({
    icon: false,
    cta: false,
  });

  useEffect(() => {
    let rafId = null;

    const updateProgressAndActive = () => {
      rafId = null;
      const doc = document.documentElement;
      const maxScroll = doc.scrollHeight - window.innerHeight;
      const pct =
        maxScroll > 0 ? Math.min(Math.max(window.scrollY / maxScroll, 0), 1) : 0;
      setScrollProgress(pct);

      const probe = window.scrollY + window.innerHeight * 0.35;
      let current = "hero";

      for (const item of NAV_ITEMS) {
        const el =
          document.getElementById(item.target) ||
          (item.target === "hero" ? document.getElementById("home") : null);
        if (!el) continue;
        if (probe >= el.offsetTop) {
          current = item.target;
        }
      }

      setActiveTarget((prev) => (prev === current ? prev : current));

      if (headerRef.current) {
        const headerRect = headerRef.current.getBoundingClientRect();
        const progressRightEdge = headerRect.left + headerRect.width * pct;

        const isElementReached = (el) => {
          if (!el || pct <= 0) return false;
          const rect = el.getBoundingClientRect();
          const center = rect.left + rect.width * 0.5;
          return progressRightEdge >= center;
        };

        const nextIcon = isElementReached(iconRef.current);
        const nextCta = isElementReached(ctaRef.current);

        setReached((prev) =>
          prev.icon === nextIcon && prev.cta === nextCta
            ? prev
            : { icon: nextIcon, cta: nextCta }
        );
      }
    };

    const onScrollOrResize = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateProgressAndActive);
      }
    };

    updateProgressAndActive();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const handleNavClick = (target) => {
    setMenuOpen(false);
    setActiveTarget(target);

    if (target === "hero") {
      const heroEl =
        document.getElementById("hero") || document.getElementById("home");
      if (typeof scrollToSection === "function") {
        scrollToSection(heroEl ? heroEl.id : "hero");
      }
      if (!heroEl || window.scrollY > 0) {
        window.scrollTo({
          top: heroEl ? heroEl.offsetTop : 0,
          behavior: "smooth",
        });
      }
      return;
    }

    if (typeof scrollToSection === "function") {
      scrollToSection(target);
    } else {
      const el = document.getElementById(target);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  return (
    <>
      <div
        style={{ fontFamily: "Arial, sans-serif" }}
        className="pointer-events-none fixed top-3 left-0 right-0 z-[9990] flex justify-center px-4 font-bold sm:top-4 sm:px-6 lg:px-10"
      >
        <header
          ref={headerRef}
          className="liquid-glass-nav pointer-events-auto relative flex h-12 w-full max-w-4xl items-center justify-between overflow-hidden rounded-full border border-white/15 bg-[#0a0a0c]/90 px-3 sm:h-13 sm:px-5"
        >
          {/* Red (#E32636) Progress Fill Inside Capsule */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-0 w-full origin-left bg-[#E32636]"
            style={{ transform: `scaleX(${scrollProgress})` }}
          />

          {/* Capsule Brand Logo */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("hero");
            }}
            className="relative z-10 flex items-center gap-2 pl-1 text-sm font-bold tracking-tight text-white sm:text-base"
          >
            <span
              ref={iconRef}
              className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-extrabold transition-colors duration-200 ${
                reached.icon
                  ? "bg-white text-[#E32636] shadow-[0_2px_12px_rgba(0,0,0,0.25)]"
                  : "bg-[#E32636] text-white shadow-[0_0_14px_rgba(227,38,54,0.45)]"
              }`}
            >
              Y/
            </span>
            <span className="text-xs font-extrabold tracking-[0.14em] text-white/95">
              YASIR.DEV
            </span>
          </a>

          {/* Desktop Nav Links */}
          <nav className="relative z-10 hidden items-center gap-5 md:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = activeTarget === item.target;
              return (
                <button
                  key={item.target}
                  type="button"
                  onClick={() => handleNavClick(item.target)}
                  className={`text-xs font-bold tracking-[0.12em] transition-colors duration-200 ${
                    isActive
                      ? "text-white underline decoration-[#E32636] decoration-2 underline-offset-4"
                      : "text-white/80 hover:text-white"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Desktop CTA + Mobile Capsule Menu Button */}
          <div className="relative z-10 flex items-center gap-2">
            <button
              ref={ctaRef}
              type="button"
              onClick={() => handleNavClick("contact")}
              className={`hidden items-center gap-1 rounded-full px-4 py-1.5 text-[11px] font-extrabold tracking-[0.14em] transition-all duration-200 hover:scale-[1.03] md:inline-flex ${
                reached.cta
                  ? "bg-white text-[#E32636] shadow-[0_2px_12px_rgba(0,0,0,0.25)]"
                  : "bg-[#E32636] text-white"
              }`}
            >
              LET&apos;S TALK
              <ArrowUpRight size={13} />
            </button>

            <motion.button
              type="button"
              whileTap={{ scale: 0.9 }}
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 font-bold text-white transition-colors hover:bg-[#E32636]/20 hover:text-[#E32636] md:hidden"
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </motion.button>
          </div>
        </header>
      </div>

      {/* Animated Mobile Sidebar Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-sidebar-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setMenuOpen(false)}
            className="fixed inset-0 z-[9995] bg-black/60 md:hidden"
            style={{ fontFamily: "Arial, sans-serif" }}
          >
            <motion.aside
              key="mobile-sidebar-panel"
              role="dialog"
              aria-modal="true"
              aria-label="Navigation menu"
              variants={drawerVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              onClick={(e) => e.stopPropagation()}
              className="ml-auto flex h-full w-full max-w-sm flex-col justify-between bg-[#0b0b0d] px-6 pt-6 pb-8 font-bold text-white shadow-[-20px_0_50px_rgba(0,0,0,0.75)]"
            >
              <div>
                {/* Top Bar Inside Sidebar with Animated Close Button */}
                <motion.div
                  variants={itemVariants}
                  className="mb-8 flex items-center justify-between"
                >
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-[#E32636]" />
                    <span className="text-xs font-bold tracking-[0.22em] text-white/65">
                      NAVIGATION
                    </span>
                  </div>

                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.88, rotate: -90 }}
                    onClick={() => setMenuOpen(false)}
                    aria-label="Close sidebar"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 font-bold text-white transition-colors hover:bg-[#E32636] hover:text-white"
                  >
                    <X size={20} />
                  </motion.button>
                </motion.div>

                <div className="flex flex-col gap-4">
                  {NAV_ITEMS.map((item, idx) => {
                    const isActive = activeTarget === item.target;
                    return (
                      <motion.button
                        key={item.target}
                        type="button"
                        variants={itemVariants}
                        whileHover={{ x: 6 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => handleNavClick(item.target)}
                        className="group flex items-baseline justify-between border-b border-white/10 pb-3 text-left"
                      >
                        <span
                          className={`text-2xl font-bold tracking-tight transition-colors ${
                            isActive
                              ? "text-[#E32636]"
                              : "text-white group-hover:text-[#E32636]"
                          }`}
                        >
                          {item.label}
                        </span>
                        <span className="text-xs font-bold tracking-widest text-[#E32636]">
                          0{idx + 1}
                        </span>
                      </motion.button>
                    );
                  })}

                  <motion.button
                    type="button"
                    variants={itemVariants}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={() => handleNavClick("contact")}
                    className="mt-3 inline-flex w-fit items-center gap-2 rounded-full bg-[#E32636] px-6 py-3 text-xs font-bold tracking-[0.16em] text-white shadow-[0_10px_25px_rgba(227,38,54,0.35)]"
                  >
                    LET&apos;S TALK
                    <ArrowUpRight size={15} />
                  </motion.button>
                </div>
              </div>

              <motion.div
                variants={itemVariants}
                className="flex items-center justify-between border-t border-white/10 pt-4 text-xs font-bold text-white/50"
              >
                <span>yasiraman29@gmail.com</span>
                <span>@callme__yasir</span>
              </motion.div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;