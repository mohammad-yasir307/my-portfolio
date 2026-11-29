import { useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

import { Icon, addCollection } from "@iconify/react";
// Only the icons used on this page (made by scripts/trim-icons.mjs)
import simpleIcons from "../Data/simpleIconsTrimmed.json";

import {
  ArrowUpRight,
  ChevronDown,
  Sparkles,
  Code2,
  Globe,
  ShieldCheck,
  Waves,
  Move3D,
  Workflow,
  Cloud,
  Bug,
} from "lucide-react";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import skillGroups from "../Data/skills";

gsap.registerPlugin(ScrollTrigger);
addCollection(simpleIcons);

// --------------------------------------------------
// TECHNOLOGY ICONS
// --------------------------------------------------

const iconMap = {
  React: "simple-icons:react",
  JavaScript: "simple-icons:javascript",
  TypeScript: "simple-icons:typescript",
  HTML5: "simple-icons:html5",
  CSS3: "simple-icons:css3",
  Tailwind: "simple-icons:tailwindcss",
  Next: "simple-icons:nextdotjs",
  ReactRouter: "simple-icons:reactrouter",
  Redux: "simple-icons:redux",

  Node: "simple-icons:nodedotjs",
  Express: "simple-icons:express",
  MongoDB: "simple-icons:mongodb",
  PostgreSQL: "simple-icons:postgresql",
  MySQL: "simple-icons:mysql",
  Redis: "simple-icons:redis",

  Python: "simple-icons:python",
  Java: "simple-icons:java",

  GSAP: "simple-icons:gsap",
  Three: "simple-icons:threedotjs",

  Vite: "simple-icons:vite",
  Git: "simple-icons:git",
  GitHub: "simple-icons:github",
  VSCode: "simple-icons:visualstudiocode",
  Npm: "simple-icons:npm",
  Postman: "simple-icons:postman",
  Figma: "simple-icons:figma",

  Docker: "simple-icons:docker",
  Vercel: "simple-icons:vercel",
  Netlify: "simple-icons:netlify",
  Firebase: "simple-icons:firebase",
  Supabase: "simple-icons:supabase",

  Vitest: "simple-icons:vitest",
  Jest: "simple-icons:jest",

  API: Globe,
  Auth: ShieldCheck,
  Motion: Move3D,
  Lenis: Waves,
  Physics: Workflow,
  Cloud: Cloud,
  Bug: Bug,
};

// --------------------------------------------------
// OFFICIAL BRAND COLORS
// --------------------------------------------------

const brandColors = {
  "simple-icons:react": "#61DAFB",
  "simple-icons:javascript": "#F7DF1E",
  "simple-icons:typescript": "#3178C6",
  "simple-icons:html5": "#E34F26",
  "simple-icons:css3": "#1572B6",
  "simple-icons:tailwindcss": "#06B6D4",
  "simple-icons:nextdotjs": "#FFFFFF",
  "simple-icons:reactrouter": "#F44250",
  "simple-icons:redux": "#764ABC",

  "simple-icons:nodedotjs": "#5FA04E",
  "simple-icons:express": "#FFFFFF",
  "simple-icons:mongodb": "#47A248",
  "simple-icons:postgresql": "#4169E1",
  "simple-icons:mysql": "#4479A1",
  "simple-icons:redis": "#FF4438",

  "simple-icons:python": "#3776AB",
  "simple-icons:java": "#ED8B00",

  "simple-icons:gsap": "#88CE02",
  "simple-icons:threedotjs": "#FFFFFF",

  "simple-icons:vite": "#646CFF",
  "simple-icons:git": "#F05032",
  "simple-icons:github": "#FFFFFF",
  "simple-icons:visualstudiocode": "#007ACC",
  "simple-icons:npm": "#CB3837",
  "simple-icons:postman": "#FF6C37",
  "simple-icons:figma": "#F24E1E",

  "simple-icons:docker": "#2496ED",
  "simple-icons:vercel": "#FFFFFF",
  "simple-icons:netlify": "#00C7B7",
  "simple-icons:firebase": "#FFCA28",
  "simple-icons:supabase": "#3ECF8E",

  "simple-icons:vitest": "#6E9F18",
  "simple-icons:jest": "#C21325",
};

// --------------------------------------------------
// REUSABLE ICON
// --------------------------------------------------

const SkillIcon = ({ icon, size = 24, className = "" }) => {
  if (typeof icon === "string") {
    return (
      <Icon
        icon={icon}
        width={size}
        height={size}
        color={brandColors[icon] || "currentColor"}
        className={className}
      />
    );
  }

  const FallbackIcon = icon || Code2;

  return <FallbackIcon size={size} className={className} />;
};

// --------------------------------------------------
// SKILLS SECTION
// --------------------------------------------------

const Skills = () => {
  const sectionRef = useRef(null);

  const [activeCategory, setActiveCategory] = useState("frontend");
  const [activeSkill, setActiveSkill] = useState(null);
  const [categoryOpen, setCategoryOpen] = useState(false);

  const activeGroup =
    skillGroups.find((group) => group.id === activeCategory) || skillGroups[0];

  // ------------------------------------------------
  // EXISTING GSAP SCROLL REVEALS
  // ------------------------------------------------

  useGSAP(
    () => {
      const section = sectionRef.current;

      const revealElements = gsap.utils.toArray(
        "[data-skills-heading], [data-skills-bottom]",
        section,
      );

      revealElements.forEach((element, index) => {
        gsap.fromTo(
          element,
          {
            y: 65,
            opacity: 0,
            scale: 0.96,
            filter: "blur(8px)",
          },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            filter: "blur(0px)",
            duration: 1,
            delay: element.hasAttribute("data-skills-card")
              ? (index % 2) * 0.08
              : 0,
            ease: "power3.out",
            immediateRender: true,
            clearProps: "filter",
            scrollTrigger: {
              trigger: element,
              start: "top 82%",
              toggleActions: "play reverse play reverse",
              invalidateOnRefresh: true,
            },
          },
        );
      });
    },
    {
      scope: sectionRef,
      dependencies: [],
      revertOnUpdate: true,
    },
  );

  // ------------------------------------------------
  // CATEGORY SWITCHING
  // ------------------------------------------------

  const changeCategory = (id) => {
    setActiveCategory(id);
    setActiveSkill(null);
  };

  // ------------------------------------------------
  // CARD INTERACTION
  // ------------------------------------------------

  const handleSkillClick = (skillId) => {
    const isTouchDevice = window.matchMedia(
      "(hover: none), (pointer: coarse)",
    ).matches;

    setActiveSkill((current) => {
      if (isTouchDevice) {
        return current === skillId ? null : skillId;
      }

      return skillId;
    });
  };

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative isolate overflow-hidden bg-[#080808] px-5 py-28 text-white sm:px-8 lg:px-16 lg:py-36"
    >
      {/* BACKGROUND ATMOSPHERE */}

      <div className="pointer-events-none absolute -right-40 top-20 h-[450px] w-[450px] rounded-full bg-[#E32636]/[0.09] blur-[150px]" />

      <motion.div
        aria-hidden="true"
        animate={{
          x: [0, 45, -25, 0],
          y: [0, -30, 25, 0],
          scale: [1, 1.2, 0.9, 1],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute -left-40 top-[35%] h-[350px] w-[350px] rounded-full bg-red-700/10 blur-[120px]"
      />

      <motion.div
        aria-hidden="true"
        animate={{ rotate: 360 }}
        transition={{
          duration: 70,
          repeat: Infinity,
          ease: "linear",
        }}
        className="pointer-events-none absolute -right-48 top-[30%] h-[520px] w-[520px] rounded-full border border-red-500/[0.08]"
      />

      <div className="pointer-events-none absolute inset-0 opacity-[0.035] [background-image:linear-gradient(rgba(255,255,255,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.5)_1px,transparent_1px)] [background-size:75px_75px]" />

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* HEADING */}

        <div className="mb-16">
          <div
            data-skills-heading
            data-skills-reveal
            className="mb-6 flex items-center gap-3"
          >
            <motion.span
              animate={{
                opacity: [0.4, 1, 0.4],
                scale: [0.8, 1.25, 0.8],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
              className="h-2 w-2 rounded-full bg-[#E32636] shadow-[0_0_15px_#E32636]"
            />

            <span className="text-xs font-semibold tracking-[0.3em] text-[#E32636]">
              THE SYSTEMS BEHIND MY WORK
            </span>
          </div>

          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div>
              <h2
                data-skills-heading
                data-skills-reveal
                className="text-5xl font-black uppercase leading-[0.95] tracking-[-0.06em] sm:text-7xl lg:text-8xl"
              >
                MY TECH
                <br />
                <span className="text-[#E32636]">UNIVERSE.</span>
              </h2>
            </div>

            <p
              data-skills-heading
              data-skills-reveal
              className="max-w-md text-sm leading-7 text-[#858585] sm:text-base"
            >
              From crafting interactive interfaces to exploring the technologies
              that power full-stack applications — this is the ecosystem behind
              my development journey.
            </p>
          </div>
        </div>

        {/* MAIN CONTENT */}

        <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
          {/* CATEGORY DROPDOWN */}

          <div className="flex flex-col gap-4">
            <div>
              <label
                htmlFor="skills-category"
                className="mb-3 block text-[10px] font-semibold tracking-[0.25em] text-[#666]"
              >
                EXPLORE CATEGORIES
              </label>

              <div className="relative">
                <motion.button
                  type="button"
                  onClick={() => setCategoryOpen((prev) => !prev)}
                  aria-expanded={categoryOpen}
                  aria-haspopup="listbox"
                  className="flex h-[72px] w-full items-center justify-between rounded-2xl border border-[#E32636]/30 bg-gradient-to-br from-[#1c1517] to-[#101010] px-5 text-left shadow-[0_15px_45px_rgba(0,0,0,0.3)] transition-all duration-300 hover:border-[#E32636]/70 hover:shadow-[0_0_30px_rgba(227,38,54,0.12)]"
                  whileTap={{ scale: 0.99 }}
                >
                  <span>
                    <span className="mb-1 block text-[9px] font-semibold tracking-[0.25em] text-[#E32636]">
                      {activeGroup.number} / SELECTED CATEGORY
                    </span>
                    <span className="block text-base font-bold tracking-wide text-white">
                      {activeGroup.label}
                    </span>
                  </span>

                  <motion.span
                    animate={{ rotate: categoryOpen ? 180 : 0 }}
                    transition={{ duration: 0.25 }}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E32636]/30 bg-[#E32636]/10 text-[#E32636]"
                  >
                    <ChevronDown size={18} />
                  </motion.span>
                </motion.button>

                <AnimatePresence>
                  {categoryOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -8, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -8, scale: 0.98 }}
                      transition={{ duration: 0.18 }}
                      role="listbox"
                      className="absolute left-0 right-0 top-[82px] z-50 overflow-hidden rounded-2xl border border-white/10 bg-[#151515] p-2 shadow-[0_25px_70px_rgba(0,0,0,0.7)]"
                    >
                      {skillGroups.map((group) => {
                        const selected = activeCategory === group.id;

                        return (
                          <button
                            key={group.id}
                            type="button"
                            role="option"
                            aria-selected={selected}
                            onClick={() => {
                              changeCategory(group.id);
                              setCategoryOpen(false);
                            }}
                            className={`flex w-full items-center justify-between rounded-xl px-4 py-3 text-left transition-all duration-200 ${
                              selected
                                ? "bg-[#E32636]/15 text-white"
                                : "text-[#999] hover:bg-white/[0.06] hover:text-white"
                            }`}
                          >
                            <span className="flex items-center gap-3">
                              <span
                                className={`text-[10px] font-bold tracking-widest ${
                                  selected ? "text-[#E32636]" : "text-[#555]"
                                }`}
                              >
                                {group.number}
                              </span>

                              <span className="text-sm font-semibold">
                                {group.label}
                              </span>
                            </span>

                            <span className="text-[10px] tracking-wider text-[#666]">
                              {String(group.skills.length).padStart(2, "0")}{" "}
                              SKILLS
                            </span>
                          </button>
                        );
                      })}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <p className="mt-3 text-[10px] leading-5 tracking-[0.08em] text-[#666]">
                {activeGroup.skills.length} SKILLS IN THIS CATEGORY
              </p>
            </div>

            {/* LEARNING NOTE */}

            <div className="mt-2 rounded-xl border border-white/[0.06] bg-[#111111]/70 p-5">
              <div className="mb-3 flex items-center gap-2">
                <Sparkles size={15} className="text-[#E32636]" />

                <span className="text-[10px] font-semibold tracking-[0.2em] text-[#858585]">
                  ALWAYS LEARNING
                </span>
              </div>

              <p className="text-xs leading-6 text-[#777]">
                Building stronger foundations, exploring new technologies and
                continuously expanding my development toolkit.
              </p>
            </div>
          </div>

          {/* SKILLS DISPLAY */}

          <div data-fx-spot className="relative min-h-[430px] rounded-2xl border border-white/[0.07] bg-[#111111]/80 p-5 sm:p-8">
            <div className="pointer-events-none absolute inset-0 rounded-2xl bg-[radial-gradient(ellipse_at_80%_0%,rgba(227,38,54,0.09),transparent_55%)]" />

            <AnimatePresence mode="wait">
              <motion.div
                key={activeGroup.id}
                initial={{
                  opacity: 0,
                  y: 22,
                  filter: "blur(8px)",
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                  filter: "blur(0px)",
                }}
                exit={{
                  opacity: 0,
                  y: -14,
                  filter: "blur(5px)",
                }}
                transition={{
                  duration: 0.4,
                  ease: "easeOut",
                }}
                className="relative z-10"
              >
                {/* CATEGORY HEADER */}

                <div className="mb-8 flex flex-col justify-between gap-4 border-b border-white/[0.07] pb-6 sm:flex-row sm:items-end">
                  <div>
                    <span className="mb-3 block text-[10px] font-semibold tracking-[0.25em] text-[#E32636]">
                      CATEGORY / {activeGroup.number}
                    </span>

                    <h3 className="text-2xl font-bold tracking-tight sm:text-3xl">
                      {activeGroup.label}
                    </h3>

                    <p className="mt-2 text-sm text-[#777]">
                      {activeGroup.description}
                    </p>
                  </div>

                  <span className="text-xs tracking-wider text-[#555]">
                    {String(activeGroup.skills.length).padStart(2, "0")}{" "}
                    TECHNOLOGIES
                  </span>
                </div>

                {/* --------------------------------
                    SKILL CARDS
                -------------------------------- */}

                <div className="grid gap-x-4 gap-y-8 sm:grid-cols-2">
                  {activeGroup.skills.map((skill, index) => {
                    const skillId = `${activeGroup.id}-${skill.name}`;
                    const isActive = activeSkill === skillId;
                    const skillIcon = iconMap[skill.icon] || Code2;

                    return (
                      <motion.button
                        key={skillId}
                        type="button"
                        aria-pressed={isActive}
                        onHoverStart={() => setActiveSkill(skillId)}
                        onHoverEnd={() => setActiveSkill(null)}
                        onClick={() => handleSkillClick(skillId)}
                        whileHover={{ y: -5 }}
                        whileTap={{ scale: 0.985 }}
                        style={{
                          zIndex: isActive ? 30 : 1,
                        }}
                        data-fx-spot className={`group relative isolate w-full overflow-visible rounded-xl border bg-[#151515] p-5 text-left transition-colors duration-300 ${
                          isActive
                            ? "border-white/25 shadow-[0_18px_55px_rgba(0,0,0,0.5)]"
                            : "border-white/[0.07] hover:border-white/20"
                        }`}
                      >
                        {/* CARD ATMOSPHERE */}

                        <motion.div
                          aria-hidden="true"
                          animate={{
                            opacity: isActive ? 1 : 0,
                          }}
                          transition={{ duration: 0.35 }}
                          className="pointer-events-none absolute inset-0 z-0 rounded-xl bg-[radial-gradient(ellipse_at_75%_15%,rgba(227,38,54,0.17),transparent_65%)]"
                        />

                        {/* SUBTLE CARD BORDER GLOW */}

                        <motion.div
                          aria-hidden="true"
                          animate={{
                            opacity: isActive ? 1 : 0,
                          }}
                          transition={{ duration: 0.35 }}
                          className="pointer-events-none absolute -inset-px -z-10 rounded-xl bg-gradient-to-br from-[#E32636]/25 via-transparent to-white/10 blur-md"
                        />

                        {/* --------------------------------
                            THE ORIGINAL TECHNOLOGY ICON

                            ONE ICON.
                            NO DUPLICATE FLOATING ICON.
                        -------------------------------- */}

                        <motion.div
                          aria-hidden="true"
                          initial={false}
                          animate={{
                            y: isActive ? -112 : 0,
                            x: isActive ? -3 : 0,
                            scale: isActive ? 0.62 : 1,
                            rotate: isActive ? -10 : 0,
                            opacity: isActive ? 1 : 0.17,
                          }}
                          transition={{
                            type: "spring",
                            stiffness: 145,
                            damping: 13,
                            mass: 0.85,
                          }}
                          style={{
                            transformOrigin: "65% 65%",
                            willChange: "transform",
                          }}
                          className="pointer-events-none absolute bottom-[-22px] right-[-12px] z-20 flex h-[190px] w-[190px] items-center justify-center"
                        >
                          {/* BRAND ICON */}

                          <motion.div
                            animate={{
                              filter: isActive
                                ? "drop-shadow(0px 18px 25px rgba(0,0,0,0.65)) drop-shadow(0px 0px 22px rgba(255,255,255,0.16))"
                                : "drop-shadow(0px 0px 12px rgba(255,255,255,0.04))",
                            }}
                            transition={{
                              duration: 0.35,
                            }}
                            className="flex h-full w-full items-center justify-center"
                          >
                            <SkillIcon
                              icon={skillIcon}
                              size={190}
                              className="h-full w-full"
                            />
                          </motion.div>
                        </motion.div>

                        {/* SOFT LIGHT UNDER THE ICON */}

                        <motion.div
                          aria-hidden="true"
                          animate={{
                            opacity: isActive ? 0.8 : 0,
                            scale: isActive ? 1 : 0.5,
                          }}
                          transition={{
                            duration: 0.4,
                          }}
                          className="pointer-events-none absolute -top-5 right-8 z-10 h-24 w-24 rounded-full bg-white/10 blur-[35px]"
                        />

                        {/* --------------------------------
                            CARD CONTENT
                        -------------------------------- */}

                        <div className="relative z-10">
                          {/* TOP ROW */}

                          <div className="mb-7 flex items-start justify-between">
                            <span className="text-[9px] font-semibold tracking-[0.22em] text-[#777]">
                              TECHNOLOGY / {String(index + 1).padStart(2, "0")}
                            </span>

                            <ArrowUpRight
                              size={17}
                              className={`transition-all duration-300 ${
                                isActive
                                  ? "-translate-y-1 translate-x-1 text-[#E32636]"
                                  : "text-[#555]"
                              }`}
                            />
                          </div>

                          {/* TITLE */}

                          <h4 className="mb-2 text-lg font-bold">
                            {skill.name}
                          </h4>

                          <p className="mb-5 min-h-10 max-w-[85%] text-xs leading-5 text-[#777]">
                            {skill.detail}
                          </p>

                          {/* TAGS */}

                          <div className="flex flex-wrap items-center gap-2">
                            <span className="inline-flex rounded-full border border-white/[0.08] bg-black/20 px-3 py-1.5 text-[9px] font-semibold tracking-[0.16em] text-[#858585]">
                              {skill.tag}
                            </span>

                            <span
                              className={`text-[9px] tracking-wider transition-colors duration-300 ${
                                isActive ? "text-[#E32636]" : "text-[#555]"
                              }`}
                            >
                              {isActive ? "ACTIVE" : "EXPLORE"}
                            </span>
                          </div>
                        </div>

                        {/* ANIMATED BOTTOM LIGHT */}

                        <motion.div
                          animate={{
                            x: isActive ? ["-100%", "200%"] : "-100%",
                          }}
                          transition={{
                            duration: 1.1,
                            repeat: isActive ? Infinity : 0,
                            repeatDelay: 0.8,
                            ease: "easeInOut",
                          }}
                          className="pointer-events-none absolute bottom-0 left-0 z-30 h-px w-1/2 bg-gradient-to-r from-transparent via-[#E32636] to-transparent"
                        />
                      </motion.button>
                    );
                  })}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* BOTTOM STATEMENT */}

        <div
          className="mt-12 flex flex-col justify-between gap-4 border-t border-white/[0.07] pt-6 sm:flex-row sm:items-center"
          data-skills-reveal
          data-skills-bottom
        >
          <p className="text-xs tracking-wider text-[#666]">
            BUILT WITH CURIOSITY. POWERED BY CREATIVITY.
          </p>

          <p className="text-xs font-semibold tracking-wider text-[#E32636]">
            MORE TO EXPLORE <span className="ml-2">↗</span>
          </p>
        </div>
      </div>
    </section>
  );
};

export default Skills;
