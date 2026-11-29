import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// ---------------------------------------------------------------
// EDIT YOUR SERVICES HERE (title, text and tags)
// ---------------------------------------------------------------
const services = [
  {
    title: "Frontend Development",
    text: "Fast, responsive websites and web apps built with React and modern tooling, from clean component structure to pixel-perfect layouts on every screen.",
    tags: ["React", "Tailwind CSS", "JavaScript"],
  },
  {
    title: "Animation & Interaction",
    text: "Scroll-driven animations, micro-interactions and smooth transitions that make a website feel alive, without hurting performance.",
    tags: ["GSAP", "Motion", "Lenis"],
  },
  {
    title: "UI Design",
    text: "Clean, modern interfaces with strong typography, spacing and colour. Simple to use, and good to look at.",
    tags: ["Layout", "Typography", "Responsive"],
  },
  {
    title: "Performance & Polish",
    text: "Optimised builds, lazy loading and careful animation budgets, so the experience stays smooth and the details feel finished.",
    tags: ["Optimisation", "Accessibility", "Clean Code"],
  },
];

const Services = () => {
  const sectionRef = useRef(null);
  const [active, setActive] = useState(0);

  useGSAP(
    () => {
      const section = sectionRef.current;

      if (!section) return;

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
      }

      const header = section.querySelectorAll("[data-svc-head]");
      const rows = section.querySelectorAll("[data-svc-row]");

      gsap.set(header, { opacity: 0, y: 40 });
      gsap.set(rows, { opacity: 0, y: 60 });

      gsap
        .timeline({
          scrollTrigger: {
            trigger: section,
            start: "top 70%",
            toggleActions: "play none none none",
          },
        })
        .to(header, {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.12,
          ease: "power3.out",
        })
        .to(
          rows,
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.12,
            ease: "power3.out",
          },
          "<0.2"
        );
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="services"
      className="relative overflow-hidden bg-[#080808] px-6 py-24 text-white sm:px-10 sm:py-32 lg:px-16"
    >
      {/* soft red light */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 50% 45% at 90% 20%, rgba(227,38,54,0.12), transparent 70%), radial-gradient(ellipse 40% 40% at 5% 95%, rgba(227,38,54,0.07), transparent 70%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1500px]">
        {/* HEADER */}

        <div className="mb-12 flex flex-col gap-8 sm:mb-20 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p
              data-svc-head
              className="mb-5 flex items-center gap-3 text-[11px] font-bold tracking-[0.3em] text-[#E32636]"
            >
              <span>03</span>
              <span className="h-px w-10 bg-[#E32636]/60" />
              <span className="text-white/50">WHAT I DO</span>
            </p>

            <h2
              data-svc-head
              className="text-[clamp(2.8rem,9vw,8rem)] font-black leading-[0.88] tracking-[-0.06em]"
            >
              CRAFTING
              <span className="svc-outline block">EXPERIENCES</span>
            </h2>
          </div>

          <p
            data-svc-head
            className="max-w-md text-sm leading-7 text-white/55 sm:text-base"
          >
            From the first idea to the final animation, this is how I turn
            designs into websites people enjoy using.
          </p>
        </div>

        {/* ROWS */}

        <ul className="border-t border-white/10">
          {services.map((service, index) => {
            const isActive = active === index;

            return (
              <li
                key={service.title}
                data-svc-row
                className="relative border-b border-white/10"
                onPointerEnter={(event) => {
                  if (event.pointerType === "mouse") setActive(index);
                }}
              >
                {/* red sweep behind the active row */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 origin-left bg-gradient-to-r from-[#E32636]/[0.16] via-[#E32636]/[0.04] to-transparent transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  style={{ transform: `scaleX(${isActive ? 1 : 0})` }}
                />

                <button
                  type="button"
                  data-cursor="hover"
                  aria-expanded={isActive}
                  onClick={() => setActive(index)}
                  className="relative z-10 flex w-full items-center gap-4 py-6 text-left sm:gap-8 sm:py-9"
                >
                  <span
                    className={`w-8 shrink-0 text-xs font-bold tracking-[0.2em] transition-colors duration-300 sm:w-14 sm:text-sm ${
                      isActive ? "text-[#E32636]" : "text-white/30"
                    }`}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span
                    className={`flex-1 text-[clamp(1.6rem,5.2vw,4.6rem)] font-black leading-none tracking-[-0.045em] transition-all duration-500 ${
                      isActive
                        ? "translate-x-2 text-white sm:translate-x-4"
                        : "svc-outline"
                    }`}
                  >
                    {service.title}
                  </span>

                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-500 sm:h-14 sm:w-14 ${
                      isActive
                        ? "rotate-45 border-[#E32636] bg-[#E32636] text-white"
                        : "border-white/20 text-white/50"
                    }`}
                  >
                    <ArrowUpRight size={20} />
                  </span>
                </button>

                {/* expandable text */}
                <div
                  className="relative z-10 grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  style={{ gridTemplateRows: isActive ? "1fr" : "0fr" }}
                >
                  <div className="overflow-hidden">
                    <div className="grid gap-6 pb-8 pl-12 sm:pb-12 sm:pl-[5.5rem] lg:grid-cols-[1fr_auto] lg:items-end lg:gap-16">
                      <p className="max-w-2xl text-sm leading-7 text-white/60 sm:text-base sm:leading-8">
                        {service.text}
                      </p>

                      <div className="flex flex-wrap gap-2 lg:justify-end">
                        {service.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-white/20 bg-black/30 px-4 py-2 text-[10px] font-semibold tracking-[0.15em] text-white/75"
                          >
                            {tag.toUpperCase()}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      <style>{`
        .svc-outline {
          color: transparent;
          -webkit-text-stroke: 1.5px rgba(255, 255, 255, 0.5);
        }

        @media (max-width: 640px) {
          .svc-outline { -webkit-text-stroke-width: 1px; }
        }
      `}</style>
    </section>
  );
};

export default Services;
