import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { scrollToSection } from "./SmoothScroll";

const navLinks = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Projects", id: "projects" },
  { label: "Services", id: "services" },
  { label: "Skills", id: "skills" },
];

const glassSurface = `
  relative isolate
  border border-white/[0.10]
  bg-[linear-gradient(135deg,rgba(255,255,255,0.105),rgba(255,255,255,0.025)_42%,rgba(12,12,12,0.55))]
  backdrop-blur-[14px]
  shadow-[0_12px_45px_rgba(0,0,0,0.42),inset_0_0_0_1px_rgba(255,255,255,0.025)]
`;

const GlassReflection = () => (
  <>
    <span className="pointer-events-none absolute inset-0 -z-10 rounded-[inherit] bg-[radial-gradient(ellipse_at_15%_0%,rgba(255,255,255,0.13),transparent_42%),radial-gradient(ellipse_at_85%_100%,rgba(227,38,54,0.12),transparent_48%)]" />
    <span className="pointer-events-none absolute inset-0 -z-10 rounded-[inherit] bg-gradient-to-b from-white/[0.025] via-transparent to-black/20" />
    <span className="pointer-events-none absolute inset-[1px] -z-10 rounded-[inherit] border border-white/[0.035]" />
  </>
);

const Navbar = () => {
  const [activeSection, setActiveSection] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.getElementById(link.id))
      .filter(Boolean);

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-35% 0px -50% 0px",
        threshold: [0, 0.2, 0.5, 0.8, 1],
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, []);

  // Lock background scroll while full-screen mobile menu is open
  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [menuOpen]);

  const navigateTo = (id) => {
    setActiveSection(id);
    setMenuOpen(false);
    scrollToSection(id);
  };

  return (
    <header className="fixed left-0 right-0 top-3 z-[100] flex justify-center px-4 pt-2 sm:px-6 sm:pt-3">
      {/* DESKTOP NAVBAR */}
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.7,
          ease: [0.22, 1, 0.36, 1],
        }}
        className={`
          ${glassSurface}
          hidden md:flex
          h-[48px] items-center justify-between
          gap-6 rounded-full px-5
        `}
      >
        <GlassReflection />

        <button
          onClick={() => navigateTo("home")}
          aria-label="Go to home"
          className="flex shrink-0 items-center justify-center rounded-full px-2 text-lg font-bold tracking-[-0.08em] text-white"
        >
          Y<span className="text-[#E32636]">/</span>
        </button>

        <div className="flex items-center gap-2">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;

            return (
              <motion.button
                key={link.id}
                onClick={() => navigateTo(link.id)}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.96 }}
                className={`
                  relative flex shrink-0
                  items-center justify-center
                  whitespace-nowrap rounded-full
                  px-4 py-1.5
                  text-xs font-medium tracking-wide
                  transition-colors duration-300
                  ${isActive ? "text-white" : "text-[#B0A9AA] hover:text-white"}
                `}
              >
                {isActive && (
                  <motion.span
                    layoutId="active-nav"
                    transition={{
                      type: "spring",
                      stiffness: 350,
                      damping: 30,
                    }}
                    className="absolute inset-0 rounded-full border border-[#FF4545]/20 bg-[#E32636]/20 shadow-[inset_0_0_15px_rgba(227,38,54,0.12)]"
                  />
                )}

                <span className="relative z-10">{link.label}</span>
              </motion.button>
            );
          })}
        </div>

        <motion.button
          onClick={() => navigateTo("contact")}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          className="ml-1 flex h-[38px] shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-white/15 bg-gradient-to-br from-[#FF4545] to-[#B81025] px-4 text-[10px] font-semibold tracking-wider text-white shadow-[0_3px_18px_rgba(227,38,54,0.25)]"
        >
          <span>LET'S TALK</span>
          <ArrowUpRight size={14} />
        </motion.button>
      </motion.nav>

      {/* MOBILE TOP BAR (stays above full-screen menu) */}
      <div className="relative z-[120] w-full max-w-[420px] md:hidden">
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className={`
            ${glassSurface}
            flex h-[46px] w-full
            items-center justify-between
            rounded-full px-4
          `}
        >
          <GlassReflection />

          <button
            onClick={() => navigateTo("home")}
            aria-label="Go to home"
            className="rounded-full px-2 text-lg font-bold tracking-[-0.08em] text-white"
          >
            Y<span className="text-[#E32636]">/</span>
          </button>

          <motion.button
            whileTap={{ scale: 0.92 }}
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/20 bg-gradient-to-br from-[#FF4545] to-[#B81025] p-1.5 text-white shadow-[0_2px_15px_rgba(227,38,54,0.35)]"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={menuOpen ? "close" : "menu"}
                initial={{ opacity: 0, rotate: -90 }}
                animate={{ opacity: 1, rotate: 0 }}
                exit={{ opacity: 0, rotate: 90 }}
                transition={{ duration: 0.2 }}
                className="flex items-center justify-center"
              >
                {menuOpen ? <X size={16} /> : <Menu size={16} />}
              </motion.span>
            </AnimatePresence>
          </motion.button>
        </motion.div>
      </div>

      {/* FULL-SCREEN MOBILE MENU OVERLAY */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: "-4%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "-4%" }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="
              fixed inset-0 z-[110]
              flex h-[100dvh] w-full flex-col justify-between
              overflow-hidden bg-[#080808]/95
              px-6 pt-24 pb-8 text-white
              backdrop-blur-2xl md:hidden
            "
          >
            {/* Subtle ambient glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10"
              style={{
                background:
                  "radial-gradient(circle at 85% 15%, rgba(227,38,54,0.18), transparent 45%), radial-gradient(circle at 15% 85%, rgba(227,38,54,0.10), transparent 45%)",
              }}
            />

            {/* Top label bar */}
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <span className="text-[10px] font-bold tracking-[0.28em] text-white/50">
                EXPLORE
              </span>

              <span className="inline-flex items-center gap-2 text-[10px] font-semibold tracking-[0.18em] text-green-400">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-green-400" />
                AVAILABLE
              </span>
            </div>

            {/* Full-screen numbered nav links */}
            <nav className="my-auto flex flex-col gap-1 py-4">
              {navLinks.map((link, index) => {
                const isActive = activeSection === link.id;

                return (
                  <motion.button
                    key={link.id}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{
                      delay: 0.04 + index * 0.05,
                      duration: 0.35,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    onClick={() => navigateTo(link.id)}
                    className={`
                      group flex w-full items-center justify-between
                      rounded-2xl px-4 py-3.5 text-left
                      transition-colors duration-300
                      ${
                        isActive
                          ? "bg-[#E32636]/15 text-white"
                          : "text-white/65 hover:bg-white/[0.04] hover:text-white"
                      }
                    `}
                  >
                    <div className="flex items-baseline gap-4">
                      <span
                        className={`text-xs font-bold tracking-widest ${
                          isActive ? "text-[#E32636]" : "text-white/30"
                        }`}
                      >
                        0{index + 1}
                      </span>

                      <span className="text-2xl font-black uppercase tracking-tight">
                        {link.label}
                      </span>
                    </div>

                    {isActive ? (
                      <span className="h-2 w-2 rounded-full bg-[#E32636] shadow-[0_0_12px_#E32636]" />
                    ) : (
                      <ArrowUpRight
                        size={18}
                        className="text-white/25 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white/70"
                      />
                    )}
                  </motion.button>
                );
              })}
            </nav>

            {/* Bottom CTA + Brand */}
            <div className="border-t border-white/10 pt-5">
              <motion.button
                whileTap={{ scale: 0.97 }}
                onClick={() => navigateTo("contact")}
                className="flex h-[52px] w-full items-center justify-between rounded-2xl border border-white/15 bg-gradient-to-br from-[#FF4545] to-[#B81025] px-5 text-xs font-bold tracking-[0.18em] text-white shadow-[0_8px_25px_rgba(227,38,54,0.3)]"
              >
                <span>LET'S TALK</span>
                <ArrowUpRight size={18} />
              </motion.button>

              <p className="mt-4 text-center text-[10px] tracking-[0.25em] text-white/35">
                YASIR.DEV · CREATIVE DEVELOPER
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;