import { useEffect, useState } from "react";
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
  const [menuOpen, setMenuOpen] = useState(false);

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
    scrollToSection(target);
  };

  return (
    <>
      <div className="pointer-events-none fixed top-3 left-0 right-0 z-[9990] flex justify-center px-4 sm:top-4 sm:px-6 lg:px-10">
        <header className="liquid-glass-nav pointer-events-auto flex h-12 w-full max-w-4xl items-center justify-between rounded-full px-3 sm:h-13 sm:px-5">
          {/* Capsule Brand Logo */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("hero");
            }}
            className="flex items-center gap-2 pl-1 text-sm font-black tracking-tight text-white sm:text-base"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#E32636] text-xs font-black text-white shadow-[0_0_14px_rgba(227,38,54,0.45)]">
              Y/
            </span>
            <span className="text-xs font-bold tracking-[0.16em] text-white/95">
              YASIR.DEV
            </span>
          </a>

          {/* Desktop Capsule Nav Links */}
          <nav className="hidden items-center gap-5 md:flex">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.target}
                type="button"
                onClick={() => handleNavClick(item.target)}
                className="text-xs font-semibold tracking-[0.12em] text-white/75 transition-colors hover:text-white"
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Desktop CTA + Mobile Capsule Menu Button */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleNavClick("contact")}
              className="hidden items-center gap-1 rounded-full bg-[#E32636] px-4 py-1.5 text-[11px] font-bold tracking-[0.14em] text-white transition-transform hover:scale-[1.03] md:inline-flex"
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
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-[#E32636]/20 hover:text-[#E32636] md:hidden"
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
              className="ml-auto flex h-full w-full max-w-sm flex-col justify-between bg-[#0b0b0d] px-6 pt-6 pb-8 text-white shadow-[-20px_0_50px_rgba(0,0,0,0.75)]"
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
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-[#E32636] hover:text-white"
                  >
                    <X size={20} />
                  </motion.button>
                </motion.div>

                <div className="flex flex-col gap-4">
                  {NAV_ITEMS.map((item, idx) => (
                    <motion.button
                      key={item.target}
                      type="button"
                      variants={itemVariants}
                      whileHover={{ x: 6 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleNavClick(item.target)}
                      className="group flex items-baseline justify-between border-b border-white/10 pb-3 text-left"
                    >
                      <span className="text-2xl font-black tracking-tight text-white transition-colors group-hover:text-[#E32636]">
                        {item.label}
                      </span>
                      <span className="text-xs font-semibold tracking-widest text-[#E32636]">
                        0{idx + 1}
                      </span>
                    </motion.button>
                  ))}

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
                className="flex items-center justify-between border-t border-white/10 pt-4 text-xs text-white/50"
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