import { useMemo, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { ArrowUpRight, ExternalLink, Layers3, MoveDown } from "lucide-react";
import { FaGithub } from "react-icons/fa";

import projects from "../Data/project";
import ProjectPreview from "../Components/ProjectPreview";
import ThemePreview from "../Components/ThemePreview";
import ProjectModal from "../Components/ProjectModal";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const TOTAL = projects.length;

const getActiveIndex = (p) =>
  Math.min(TOTAL - 1, Math.max(0, Math.round(p)));

const bgFor = ({ base, glow, glow2 }) =>
  `radial-gradient(ellipse 80% 60% at 18% 12%, ${glow}22, transparent 60%), radial-gradient(ellipse 70% 65% at 88% 92%, ${glow2}55, transparent 62%), ${base}`;

const Projects = () => {
  const sectionRef = useRef(null);
  const progressRef = useRef(null);
  const stRef = useRef(null);
  const holdRef = useRef(0.5);

  const [activeIndex, setActiveIndex] = useState(0);
  const [previewProject, setPreviewProject] = useState(null);

  const activeProject = projects[activeIndex];

  const bgStyles = useMemo(
    () => projects.map((project) => ({ background: bgFor(project.theme) })),
    []
  );

  const jumpToProject = (index) => {
    const st = stRef.current;
    if (!st) return;

    const hold = holdRef.current;
    const targetProgress =
      index === 0 ? 0.005 : (index + hold * 0.25) / TOTAL;
    const targetY = st.start + (st.end - st.start) * targetProgress;

    window.scrollTo({
      top: targetY,
      behavior: "smooth",
    });
  };

  useGSAP(
    () => {
      const section = sectionRef.current;

      if (!section || TOTAL === 0) return;

      const cards = gsap.utils.toArray("[data-project-card]", section);
      const layers = gsap.utils.toArray("[data-project-bg]", section);

      if (cards.length !== TOTAL) return;

      const isMobile = window.matchMedia("(max-width: 767px)").matches;
      const hold = isMobile ? 0.2 : 0.5;
      holdRef.current = hold;

      const setCardX = cards.map((card) => gsap.quickSetter(card, "xPercent"));
      const setCardOp = cards.map((card) => gsap.quickSetter(card, "opacity"));
      const setLayerOp = layers.map((layer) =>
        gsap.quickSetter(layer, "opacity")
      );
      const setProgress = progressRef.current
        ? gsap.quickSetter(progressRef.current, "scaleX")
        : null;

      cards.forEach((card, i) => {
        gsap.set(card, {
          xPercent: i === 0 ? 0 : 102,
          opacity: i === 0 ? 1 : 0,
          zIndex: i === 0 ? 10 : 1,
          force3D: true,
        });
      });

      layers.forEach((layer, i) => {
        setLayerOp[i](i === 0 ? 1 : 0);
      });

      let lastActive = 0;
      const duration = 1 - hold;

      const applyFrame = (progress) => {
        const clampedP = Math.min(Math.max(progress, 0), 0.999999);
        const p = clampedP * TOTAL;

        if (setProgress) {
          setProgress(clampedP);
        }

        const active = getActiveIndex(p);
        if (active !== lastActive) {
          lastActive = active;
          setActiveIndex(active);
        }

        for (let i = 0; i < TOTAL; i += 1) {
          if (i === 0) {
            if (p <= hold) {
              setCardX[0](0);
              setCardOp[0](1);
              setLayerOp[0](1);
            } else if (p < 1) {
              const t = (p - hold) / duration;
              setCardX[0](-102 * t);
              setCardOp[0](1 - t);
              setLayerOp[0](1 - t);
            } else {
              setCardX[0](-102);
              setCardOp[0](0);
              setLayerOp[0](0);
            }
          } else {
            const enterStart = i - 1 + hold;
            const enterEnd = i;
            const exitStart = i + hold;
            const exitEnd = i + 1;

            if (p < enterStart) {
              setCardX[i](102);
              setCardOp[i](0);
              setLayerOp[i](0);
            } else if (p < enterEnd) {
              const t = (p - enterStart) / duration;
              setCardX[i](102 * (1 - t));
              setCardOp[i](t);
              setLayerOp[i](t);
            } else if (i < TOTAL - 1 && p < exitStart) {
              setCardX[i](0);
              setCardOp[i](1);
              setLayerOp[i](1);
            } else if (i < TOTAL - 1 && p < exitEnd) {
              const t = (p - exitStart) / duration;
              setCardX[i](-102 * t);
              setCardOp[i](1 - t);
              setLayerOp[i](1 - t);
            } else if (i === TOTAL - 1) {
              setCardX[i](0);
              setCardOp[i](1);
              setLayerOp[i](1);
            } else {
              setCardX[i](-102);
              setCardOp[i](0);
              setLayerOp[i](0);
            }
          }
        }
      };

      applyFrame(0);

      const st = ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        invalidateOnRefresh: true,
        onUpdate: (self) => applyFrame(self.progress),
        onRefresh: (self) => applyFrame(self.progress),
      });

      stRef.current = st;

      return () => {
        stRef.current = null;
      };
    },
    {
      scope: sectionRef,
      dependencies: [TOTAL],
      revertOnUpdate: true,
    }
  );

  if (!activeProject) return null;

  const accent = activeProject.accent;

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative isolate h-[400svh] w-full bg-[#080808] text-white md:h-[580vh]"
      style={{
        "--project-accent": accent,
      }}
    >
      {/* NATIVE STICKY VIEWPORT */}
      <div className="sticky top-0 h-[100dvh] w-full overflow-hidden">
        {/* BACKGROUND */}
        {projects.map((project, idx) => (
          <div
            key={project.id}
            data-project-bg
            className="pointer-events-none absolute inset-0 z-0 will-change-[opacity]"
            style={bgStyles[idx]}
          />
        ))}

        <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-black/40 via-transparent to-black/60" />

        {/* MAIN CONTENT */}
        <div
          className="
            relative z-10 mx-auto
            flex h-full w-full max-w-[1800px]
            flex-col
            px-4 pt-[74px] pb-4
            sm:px-10 sm:py-6
            lg:px-16 lg:py-8
          "
        >
          {/* TOP BAR */}
          <div className="flex shrink-0 items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span
                className="h-2 w-2 shrink-0 rounded-full"
                style={{
                  backgroundColor: accent,
                }}
              />

              <span className="text-[10px] font-semibold tracking-[0.25em] text-white/75 sm:text-xs sm:tracking-[0.3em]">
                SELECTED WORKS
              </span>
            </div>

            <div className="flex items-center gap-2 sm:gap-3">
              <span className="hidden text-[10px] tracking-[0.2em] text-white/45 sm:block">
                CREATIVE DEVELOPMENT
              </span>

              <span className="h-px w-6 bg-white/30 sm:w-16" />

              <span className="text-[10px] font-semibold tracking-widest text-white sm:text-xs">
                2026
              </span>
            </div>
          </div>

          {/* PROJECT CARDS */}
          <div className="relative my-3 min-h-0 flex-1 sm:my-4 lg:my-5">
            {projects.map((project, index) => {
              const isActive = activeIndex === index;
              const shouldRenderVisual = Math.abs(index - activeIndex) <= 1;

              return (
                <article
                  key={project.id}
                  data-project-card
                  aria-hidden={!isActive}
                  className={`
                    absolute inset-y-0
                    left-0 right-0
                    md:left-[3%] md:right-[8%]
                    overflow-hidden rounded-[1.4rem]
                    border border-white/10 bg-[#0a0a0a]
                    shadow-[0_16px_36px_rgba(0,0,0,0.65)]
                    will-change-transform sm:rounded-[2rem]
                    ${isActive ? "pointer-events-auto" : "pointer-events-none"}
                  `}
                >
                  {/* Card visual */}
                  <div className="pointer-events-none absolute inset-0 z-0">
                    {shouldRenderVisual ? (
                      project.motif ? (
                        <ThemePreview
                          motif={project.motif}
                          accent={project.accent}
                          theme={project.theme}
                        />
                      ) : (
                        <ProjectPreview type={project.visualType} />
                      )
                    ) : (
                      <div
                        className="absolute inset-0"
                        style={{ background: project.theme.base }}
                      />
                    )}
                  </div>

                  {/* Readability overlays */}
                  <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-black/92 via-black/35 to-black/20" />
                  <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-black/75 via-black/25 to-transparent" />

                  {/* Card content */}
                  <div className="absolute inset-0 z-10 flex flex-col justify-end p-5 sm:p-8 lg:p-12">
                    <div className="mb-3 flex items-center gap-3 sm:mb-5">
                      <span
                        className="h-px w-7 sm:w-12"
                        style={{ backgroundColor: project.accent }}
                      />

                      <span
                        className="text-[10px] font-bold tracking-[0.22em] sm:text-xs sm:tracking-[0.28em]"
                        style={{ color: project.accent }}
                      >
                        {project.type}
                      </span>

                      <span className="text-[10px] tracking-widest text-white/45">
                        / {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 items-end gap-5 lg:grid-cols-[1fr_0.7fr] lg:gap-12">
                      <div className="min-w-0">
                        <h2
                          style={{
                            fontFamily: project.font,
                            letterSpacing: project.tracking || "-0.04em",
                          }}
                          className="
                            max-w-5xl break-words
                            text-[clamp(2rem,5.2vw,5.2rem)]
                            font-black leading-[0.95] text-white
                          "
                        >
                          {project.title}
                          <span style={{ color: project.accent }}>.</span>
                        </h2>

                        <p className="mt-3 max-w-2xl text-xs leading-5 text-white/75 sm:mt-4 sm:text-sm sm:leading-7">
                          {project.description}
                        </p>
                      </div>

                      <div className="flex min-w-0 flex-col gap-4 lg:pb-1">
                        <div>
                          <p className="mb-2 text-[10px] font-semibold tracking-[0.25em] text-white/45 sm:mb-2.5">
                            TECHNOLOGIES
                          </p>

                          <div className="flex flex-wrap gap-1.5 sm:gap-2">
                            {project.technologies?.map((technology) => (
                              <span
                                key={technology}
                                className="
                                  rounded-full border border-white/20
                                  bg-black/40 px-3 py-1
                                  text-[10px] tracking-wider text-white/85
                                  transition-colors duration-300
                                  hover:border-white/60
                                  sm:px-3.5 sm:py-1.5 sm:text-xs
                                "
                              >
                                {technology}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Actions & Status */}
                        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/20 pt-3.5 sm:pt-4">
                          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                            <button
                              type="button"
                              onClick={() => {
                                if (project.liveUrl && project.liveUrl !== "#") {
                                  window.open(
                                    project.liveUrl,
                                    "_blank",
                                    "noopener,noreferrer"
                                  );
                                } else {
                                  setPreviewProject(project);
                                }
                              }}
                              data-cursor="hover"
                              tabIndex={isActive ? 0 : -1}
                              className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[10px] font-bold tracking-[0.14em] text-black transition-transform duration-300 hover:-translate-y-0.5 sm:px-4 sm:text-[11px]"
                              style={{ backgroundColor: project.accent }}
                            >
                              <ExternalLink size={13} />
                              LIVE DEMO
                            </button>

                            {project.githubUrl && (
                              <a
                                href={project.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                data-cursor="hover"
                                tabIndex={isActive ? 0 : -1}
                                className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-black/40 px-3.5 py-2 text-[10px] font-bold tracking-[0.14em] text-white transition-colors duration-300 hover:border-white/70 sm:px-4 sm:text-[11px]"
                              >
                                <FaGithub size={13} />
                                CODE
                              </a>
                            )}

                            <a
                              href="#contact"
                              data-cursor="hover"
                              tabIndex={isActive ? 0 : -1}
                              className="
                                group inline-flex items-center gap-2
                                text-[10px] font-bold tracking-[0.15em]
                                text-white transition-colors
                                hover:text-[var(--project-accent)]
                                sm:gap-2.5 sm:text-xs
                                sm:tracking-[0.16em]
                              "
                            >
                              DISCUSS PROJECT
                              <span
                                className="
                                  flex h-7 w-7 items-center justify-center
                                  rounded-full border border-white/30
                                  transition-all duration-300
                                  group-hover:translate-x-0.5
                                  group-hover:border-[var(--project-accent)]
                                  sm:h-8 sm:w-8
                                "
                              >
                                <ArrowUpRight size={14} />
                              </span>
                            </a>
                          </div>

                          <span className="text-right text-[10px] tracking-[0.14em] text-white/50 sm:text-[11px]">
                            {project.status}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* BOTTOM PROGRESS */}
          <div className="flex shrink-0 items-center gap-3 border-t border-white/20 pt-3 sm:gap-6 sm:pt-4">
            <div className="flex shrink-0 items-center gap-2">
              <span
                className="text-lg font-bold sm:text-xl"
                style={{ color: accent }}
              >
                {String(activeIndex + 1).padStart(2, "0")}
              </span>

              <span className="text-[10px] text-white/35">/</span>

              <span className="text-[10px] text-white/55">
                {String(TOTAL).padStart(2, "0")}
              </span>
            </div>

            <div className="relative h-[2px] flex-1 overflow-hidden bg-white/20">
              <div
                ref={progressRef}
                className="absolute inset-0 origin-left"
                style={{
                  backgroundColor: accent,
                  transform: "scaleX(0)",
                }}
              />
            </div>

            <div className="hidden shrink-0 items-center gap-2 sm:flex">
              <Layers3 size={14} style={{ color: accent }} />
              <span className="text-[10px] tracking-[0.2em] text-white/50">
                PROJECT SHOWCASE
              </span>
            </div>

            <div className="flex shrink-0 items-center gap-2 text-white/50">
              <MoveDown size={13} className="animate-bounce" />
              <span className="hidden text-[10px] tracking-widest sm:block">
                KEEP SCROLLING
              </span>
            </div>
          </div>
        </div>

        {/* CLICKABLE RIGHT PROJECT COUNTER */}
        <div className="absolute right-3 top-1/2 z-20 hidden -translate-y-1/2 flex-col items-end gap-2 md:flex lg:right-7">
          {projects.map((project, index) => (
            <button
              key={project.id}
              type="button"
              data-cursor="hover"
              onClick={() => jumpToProject(index)}
              aria-label={`Jump to project ${index + 1}: ${project.title}`}
              className="group flex items-center gap-2.5 py-1 text-right"
            >
              <span
                className={`
                  text-[10px] font-semibold tracking-widest
                  transition-colors duration-300
                  ${
                    activeIndex === index
                      ? "text-white"
                      : "text-white/30 group-hover:text-white/75"
                  }
                `}
              >
                {String(index + 1).padStart(2, "0")}
              </span>

              <span
                className="h-[2px] transition-all duration-300"
                style={{
                  width: activeIndex === index ? "28px" : "12px",
                  backgroundColor:
                    activeIndex === index ? accent : "rgba(255,255,255,0.28)",
                }}
              />
            </button>
          ))}
        </div>
      </div>

      {/* INTERACTIVE LIVE PROJECT PREVIEW MODAL */}
      <ProjectModal
        project={previewProject}
        onClose={() => setPreviewProject(null)}
      />
    </section>
  );
};

export default Projects;