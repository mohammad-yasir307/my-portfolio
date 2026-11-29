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
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const handleNavClick = (target) => {
    setMenuOpen(false);
    scrollToSection(target);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-[9990] transition-colors duration-300 ${
          scrolled
            ? "border-b border-white/10 bg-[#080808]/90"
            : "bg-gradient-to-b from-black/75 to-transparent"
        }`}
      >
        <div className="mx-auto flex h-14 max-w-[1800px] items-center justify-between px-4 sm:h-16 sm:px-8 lg:px-14">
          {/* Brand Logo */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("hero");
            }}
            className="flex items-center gap-1 text-base font-black tracking-tight text-white sm:text-lg"
          >
            <span className="bg-gradient-to-br from-white via-[#E32636] to-[#ff6b78] bg-clip-text text-transparent">
              Y/
            </span>
            <span className="text-xs font-bold tracking-[0.2em] text-white/80">
              YASIR.DEV
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-7 md:flex">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.target}
                type="button"
                onClick={() => handleNavClick(item.target)}
                className="text-xs font-semibold tracking-[0.14em] text-white/75 transition-colors hover:text-white"
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Desktop CTA + Mobile Sidebar Toggle Icon */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => handleNavClick("contact")}
              className="hidden items-center gap-1.5 rounded-full bg-[#E32636] px-4 py-1.5 text-[11px] font-bold tracking-[0.14em] text-white transition-transform hover:scale-[1.02] md:inline-flex"
            >
              LET&apos;S TALK
              <ArrowUpRight size={14} />
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/80 text-white transition-colors hover:border-[#E32636] hover:text-[#E32636] md:hidden"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Sidebar Drawer */}
      {menuOpen && (
        <div className="fixed inset-0 z-[9995] flex flex-col justify-between bg-[#080808] px-6 pt-20 pb-8 text-white md:hidden">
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