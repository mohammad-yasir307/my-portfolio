import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { scrollToSection } from "./SmoothScroll";

const NAV_ITEMS = [
  { label: "Home", target: "hero" },
  { label: "About", target: "about" },
  { label: "Projects", target: "projects" },
  { label: "Skills", target: "skills" },
  { label: "Beyond Code", target: "beyond-code" },
];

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
        <header className="liquid-glass-nav pointer-events-auto flex h-12 w-full max-w-4xl items-center justify-between rounded-full border border-white/20 px-3 sm:h-13 sm:px-5">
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

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:border-[#E32636] hover:text-[#E32636] md:hidden"
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </header>
      </div>

      {/* Mobile Sidebar Drawer with Dedicated Close Button */}
      {menuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          className="fixed inset-0 z-[9995] flex flex-col justify-between bg-[#080808]/95 px-6 pt-6 pb-8 text-white md:hidden"
        >
          <div>
            {/* Top Bar Inside Sidebar with Close Button */}
            <div className="mb-8 flex items-center justify-between">
              <span className="text-xs font-bold tracking-[0.22em] text-white/60">
                NAVIGATION
              </span>

              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close sidebar"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:border-[#E32636] hover:bg-[#E32636]/20 hover:text-[#E32636]"
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex flex-col gap-5">
              {NAV_ITEMS.map((item, idx) => (
                <button
                  key={item.target}
                  type="button"
                  onClick={() => handleNavClick(item.target)}
                  className="flex items-baseline justify-between border-b border-white/10 pb-3 text-left"
                >
                  <span className="text-2xl font-black tracking-tight text-white">
                    {item.label}
                  </span>
                  <span className="text-xs font-semibold tracking-widest text-[#E32636]">
                    0{idx + 1}
                  </span>
                </button>
              ))}

              <button
                type="button"
                onClick={() => handleNavClick("contact")}
                className="mt-2 inline-flex w-fit items-center gap-2 rounded-full bg-[#E32636] px-6 py-3 text-xs font-bold tracking-[0.16em] text-white"
              >
                LET&apos;S TALK
                <ArrowUpRight size={15} />
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-4 text-xs text-white/50">
            <span>yasiraman29@gmail.com</span>
            <span>@callme__yasir</span>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;