import { useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import {
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  Code2,
  Gamepad2,
  Lightbulb,
  Music2,
  Rocket,
  Sparkles,
  Target,
} from "lucide-react";

import TechToolbox from "../Components/TechToolbox";
import InteractiveTypography from "../Components/InteractiveTypography";

gsap.registerPlugin(ScrollTrigger);

const journey = [
  {
    number: "01",
    title: "THE CURIOSITY",
    description:
      "It started with a simple interest in computers. Watching people write code made me curious about how digital experiences were created.",
    icon: Lightbulb,
  },
  {
    number: "02",
    title: "THE FIRST STEP",
    description:
      "That curiosity turned into action. I started learning programming, understanding how the web works and building my own things.",
    icon: Code2,
  },
  {
    number: "03",
    title: "THE CREATIVE SIDE",
    description:
      "I discovered that development is not just about writing code. Design, motion, interactions and creative problem-solving make it even more exciting.",
    icon: Sparkles,
  },
  {
    number: "04",
    title: "THE BIGGER VISION",
    description:
      "My vision is to become a professional full-stack developer, build meaningful digital products and eventually become a successful businessman.",
    icon: Rocket,
  },
];

const identityCards = [
  {
    icon: BrainCircuit,
    title: "CREATIVE THINKER",
    detail: "Ideas beyond the ordinary",
  },
  {
    icon: Code2,
    title: "FULL STACK JOURNEY",
    detail: "Frontend to backend ecosystem",
  },
  {
    icon: Rocket,
    title: "BIG VISION",
    detail: "Developer today. Entrepreneur tomorrow.",
  },
];

const waveformBars = [
  18, 32, 24, 48, 35, 65, 42, 78, 52, 95, 58, 75, 40,
  88, 54, 70, 35, 60, 28, 45, 20, 38, 25, 50, 30,
];

const visionParticles = [
  { x: "8%", y: "18%", size: 3, delay: 0, duration: 7 },
  { x: "18%", y: "76%", size: 2, delay: 1.2, duration: 8 },
  { x: "32%", y: "12%", size: 3, delay: 2, duration: 6 },
  { x: "46%", y: "84%", size: 2, delay: 0.8, duration: 9 },
  { x: "57%", y: "24%", size: 2, delay: 1.7, duration: 7 },
  { x: "68%", y: "72%", size: 3, delay: 2.4, duration: 8 },
  { x: "78%", y: "14%", size: 2, delay: 0.4, duration: 6 },
  { x: "91%", y: "56%", size: 3, delay: 1.5, duration: 9 },
  { x: "87%", y: "88%", size: 2, delay: 2.8, duration: 7 },
  { x: "39%", y: "48%", size: 2, delay: 1, duration: 8 },
  { x: "13%", y: "43%", size: 2, delay: 2.2, duration: 6 },
  { x: "73%", y: "42%", size: 2, delay: 0.6, duration: 7 },
];

const introLines = [
  {
    parts: [{ text: "NOT JUST", fill: undefined, outline: "#E32636" }],
    className: "text-[clamp(2.4rem,5.4vw,5.1rem)]",
  },
  {
    parts: [
      { text: "CODE.", fill: undefined, outline: "#E32636" },
      { text: "IDEAS.", fill: "#E32636", outline: "#FFFFFF" },
    ],
    className: "text-[clamp(2.4rem,5.4vw,5.1rem)]",
  },
  {
    parts: [{ text: "NOT JUST", fill: undefined, outline: "#E32636" }],
    className: "text-[clamp(2.4rem,5.4vw,5.1rem)]",
  },
  {
    parts: [{ text: "WEBSITES.", fill: undefined, outline: "#E32636" }],
    className: "text-[clamp(2.25rem,5vw,4.75rem)]",
  },
  {
    parts: [{ text: "EXPERIENCES.", fill: "#E32636", outline: "#FFFFFF" }],
    className: "text-[clamp(2.05rem,4.5vw,4.35rem)]",
  },
];

const About = () => {
  const sectionRef = useRef(null);
  const portraitRef = useRef(null);
  const portraitAreaRef = useRef(null);
  const spotlightRef = useRef(null);
  const visionCardRef = useRef(null);

  const [portraitHovered, setPortraitHovered] = useState(false);

  useGSAP(
    () => {
      const headingElements = gsap.utils.toArray("[data-about-heading]");

      gsap.fromTo(
        headingElements,
        {
          y: 44,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            toggleActions: "play reverse play reverse",
          },
        },
      );

      gsap.utils.toArray("[data-about-reveal]").forEach((element) => {
        gsap.fromTo(
          element,
          {
            y: 65,
            opacity: 0,
          },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: element,
              start: "top 85%",
              toggleActions: "play reverse play reverse",
            },
          },
        );
      });

      gsap.fromTo(
        portraitRef.current,
        {
          clipPath: "circle(0% at 50% 50%)",
          scale: 0.78,
          opacity: 0,
        },
        {
          clipPath: "circle(72% at 50% 50%)",
          scale: 1,
          opacity: 1,
          duration: 1.7,
          ease: "power4.inOut",
          scrollTrigger: {
            trigger: portraitAreaRef.current,
            start: "top 75%",
            toggleActions: "play reverse play reverse",
          },
        },
      );

      gsap.utils.toArray("[data-about-orbit]").forEach((ring, index) => {
        gsap.to(ring, {
          rotate: index % 2 === 0 ? 360 : -360,
          duration: index % 2 === 0 ? 30 : 42,
          repeat: -1,
          ease: "none",
        });
      });

      gsap.fromTo(
        "[data-journey-line]",
        {
          scaleY: 0,
        },
        {
          scaleY: 1,
          transformOrigin: "top",
          ease: "none",
          scrollTrigger: {
            trigger: "[data-journey-container]",
            start: "top 65%",
            end: "bottom 65%",
            scrub: 1,
          },
        },
      );

      gsap.to("[data-portrait-glow]", {
        opacity: 0.85,
        scale: 1.12,
        duration: 2.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    },
    { scope: sectionRef },
  );

  // 3D portrait movement — only when interacting with the actual image
  const handlePortraitMove = (event) => {
    if (
      !portraitRef.current ||
      !spotlightRef.current ||
      event.pointerType === "touch"
    ) {
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();

    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    const rotateY = (x / rect.width - 0.5) * 13;
    const rotateX = (0.5 - y / rect.height) * 13;

    gsap.to(portraitRef.current, {
      rotateX,
      rotateY,
      transformPerspective: 1100,
      duration: 0.2,
      ease: "power2.out",
      overwrite: "auto",
    });

    gsap.to(spotlightRef.current, {
      x: x - 150,
      y: y - 150,
      opacity: 1,
      duration: 0.4,
      ease: "power2.out",
    });
  };

  // Desktop hover activation
  const handlePortraitEnter = (event) => {
    if (event.pointerType === "touch") return;

    setPortraitHovered(true);
  };

  // Desktop hover exit; mobile touch interaction remains toggle-based
  const handlePortraitLeave = (event) => {
    if (event?.pointerType === "touch") return;

    setPortraitHovered(false);

    if (!portraitRef.current || !spotlightRef.current) return;

    gsap.to(portraitRef.current, {
      rotateX: 0,
      rotateY: 0,
      scale: 1,
      duration: 0.8,
      ease: "elastic.out(1, 0.5)",
    });

    gsap.to(spotlightRef.current, {
      opacity: 0,
      duration: 0.5,
    });
  };

  // Mobile tap activation / deactivation
  const handlePortraitTap = (event) => {
    if (event.pointerType !== "touch") return;

    setPortraitHovered((prev) => !prev);
  };

  // DREAM BIG card — interactive background movement
  const handleVisionMove = (event) => {
    if (!visionCardRef.current || event.pointerType === "touch") return;

    const rect = event.currentTarget.getBoundingClientRect();

    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    const normalizedX = (x / rect.width - 0.5) * 2;
    const normalizedY = (y / rect.height - 0.5) * 2;

    const card = visionCardRef.current;

    card.style.setProperty("--vision-x", `${x}px`);
    card.style.setProperty("--vision-y", `${y}px`);
    card.style.setProperty("--vision-dx", `${normalizedX * 12}`);
    card.style.setProperty("--vision-dy", `${normalizedY * 12}`);
    card.style.setProperty("--vision-opacity", "1");
  };

  const handleVisionLeave = () => {
    if (!visionCardRef.current) return;

    const card = visionCardRef.current;

    card.style.setProperty("--vision-x", "50%");
    card.style.setProperty("--vision-y", "50%");
    card.style.setProperty("--vision-dx", "0");
    card.style.setProperty("--vision-dy", "0");
    card.style.setProperty("--vision-opacity", "0");
  };

  return (
    <section
      ref={sectionRef}
      id="about"
      className="
        relative isolate overflow-hidden
        bg-[#080808] px-5
        pt-12 pb-28
        text-white
        sm:px-8 sm:pt-14
        lg:px-16 lg:pt-16 lg:pb-36
      "
    >
      {/* Background atmosphere */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-48 top-40 h-[500px] w-[500px] rounded-full bg-[#E32636]/10 blur-[150px]" />

        <div className="absolute -right-48 top-[45%] h-[550px] w-[550px] rounded-full bg-[#E32636]/10 blur-[160px]" />

        <div className="absolute bottom-0 left-1/2 h-[400px] w-[700px] -translate-x-1/2 rounded-full bg-red-950/20 blur-[150px]" />

        <div className="absolute inset-0 opacity-[0.035] [background-image:linear-gradient(rgba(255,255,255,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.5)_1px,transparent_1px)] [background-size:70px_70px]" />
      </div>

      <div className="relative mx-auto max-w-[1450px]">
        {/* Section label */}
        <div data-about-reveal className="mb-16 flex items-center gap-4">
          <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-[#E32636] shadow-[0_0_18px_#E32636]" />

          <span className="text-[10px] font-bold tracking-[0.35em] text-white/65 sm:text-xs">
            GET TO KNOW ME
          </span>

          <div className="h-px flex-1 bg-gradient-to-r from-[#E32636]/60 to-transparent" />

          <span className="text-[10px] tracking-[0.25em] text-white/50 sm:text-xs">
            01 / ABOUT
          </span>
        </div>

        {/* Main introduction */}
        <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-8">
          <div className="relative z-10 min-w-0 lg:translate-y-8">
            <motion.p
              data-about-heading
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.4 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="mb-5 inline-flex items-center gap-2.5 text-xs font-bold tracking-[0.38em] text-[#FF3548]"
            >
              <span className="h-[1.5px] w-6 bg-[#E32636]" />
              A LITTLE INTRODUCTION
            </motion.p>

            <div data-about-heading className="max-w-3xl">
              <div className="space-y-1.5 sm:space-y-2">
                {introLines.map((line, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -22 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: false, amount: 0.3 }}
                    whileHover={{ x: 6 }}
                    transition={{
                      duration: 0.55,
                      delay: idx * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`flex flex-wrap items-baseline gap-x-3 gap-y-1 font-black uppercase leading-[1.02] tracking-[-0.03em] ${line.className}`}
                  >
                    {line.parts.map((part, pIdx) => (
                      <InteractiveTypography
                        key={pIdx}
                        text={part.text}
                        className="font-black uppercase leading-[1.02] tracking-[-0.03em]"
                        fillColor={part.fill}
                        outlineColor={part.outline}
                      />
                    ))}
                  </motion.div>
                ))}
              </div>
            </div>

            <div data-about-reveal className="mt-7 flex max-w-xl gap-4">
              <div className="mt-1 h-14 w-1 shrink-0 bg-[#E32636] shadow-[0_0_20px_#E32636]" />

              <div>
                <p className="text-lg font-medium leading-relaxed text-white sm:text-xl">
                  I'm Yasir, a creative mind who loves turning ideas into
                  interactive digital experiences.
                </p>

                <p className="mt-4 text-sm leading-7 text-white/50 sm:text-base">
                  My journey started with an interest in computers. Today, I'm
                  exploring the world of full-stack development, creative
                  interfaces and immersive web experiences.
                </p>
              </div>
            </div>

            <motion.a
              data-about-reveal
              href="#contact"
              whileHover={{ x: 8, scale: 1.02 }}
              whileTap={{ scale: 0.96 }}
              className="group mt-8 inline-flex items-center gap-5 border border-[#E32636] bg-[#E32636]/10 px-7 py-4 text-xs font-bold tracking-[0.2em] shadow-[0_0_25px_rgba(227,38,54,0.12)] transition-all hover:bg-[#E32636] hover:shadow-[0_0_35px_rgba(227,38,54,0.35)]"
            >
              LET'S CONNECT
              <ArrowUpRight
                size={18}
                className="text-[#E32636] transition-colors group-hover:text-white"
              />
            </motion.a>
          </div>

          {/* Cinematic circular portrait */}
          <div
            ref={portraitAreaRef}
            className="relative mx-auto mt-14 flex aspect-square w-full max-w-[650px] items-center justify-center sm:mt-16 lg:mt-0 lg:-translate-y-[70px]"
          >
            {/* Mobile tap hint */}
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{
                opacity: [0.55, 1, 0.55],
                y: [0, -4, 0],
              }}
              transition={{
                opacity: {
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                },
                y: {
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                },
              }}
              className="
                pointer-events-none absolute
                left-1/2 top-[2%] z-40
                -translate-x-1/2
                whitespace-nowrap
                sm:hidden
              "
            >
              <span
                className="
                  inline-flex items-center gap-2
                  rounded-full border border-red-500/40
                  bg-black/75 px-4 py-2
                  text-[9px] font-bold tracking-[0.22em]
                  text-white/85
                  shadow-[0_0_20px_rgba(227,38,54,0.2)]
                  backdrop-blur-xl
                "
              >
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#FF3548] shadow-[0_0_10px_#E32636]" />
                TAP ON PORTRAIT
              </span>
            </motion.div>

            <div
              data-portrait-glow
              className="pointer-events-none absolute inset-[15%] rounded-full bg-red-600/20 blur-[90px]"
            />

            <div
              data-about-orbit
              className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[94%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-red-500/25"
            >
              <span className="absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FF3548] shadow-[0_0_18px_#E32636]" />

              <span className="absolute bottom-[13%] left-[9%] h-2 w-2 rounded-full bg-white/70 shadow-[0_0_12px_white]" />
            </div>

            <div
              data-about-orbit
              className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[82%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-red-500/30"
            />

            <div className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[73%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-red-500/50 shadow-[0_0_35px_rgba(227,38,54,0.22),inset_0_0_25px_rgba(227,38,54,0.12)]" />

            <div className="pointer-events-none absolute right-[12%] top-[18%] z-20 h-3 w-3 rounded-full border border-red-400 bg-[#E32636] shadow-[0_0_18px_#E32636]" />

            <div className="pointer-events-none absolute bottom-[15%] left-[14%] z-20 h-2 w-2 rounded-full bg-[#E32636] shadow-[0_0_16px_#E32636]" />

            <div
              ref={spotlightRef}
              className="pointer-events-none absolute left-0 top-0 z-30 h-[300px] w-[300px] rounded-full bg-red-500/20 opacity-0 blur-[70px]"
            />

            {/* Interactive portrait — hover/tap only on this frame */}
            <div
              ref={portraitRef}
              onPointerEnter={handlePortraitEnter}
              onPointerMove={handlePortraitMove}
              onPointerLeave={handlePortraitLeave}
              onPointerUp={handlePortraitTap}
              className="relative z-10 aspect-square w-[68%] overflow-hidden rounded-full border-[3px] border-[#E32636]/70 bg-[#111111] shadow-[0_0_35px_rgba(227,38,54,0.25),0_0_90px_rgba(227,38,54,0.12)]"
              style={{
                transformStyle: "preserve-3d",
                clipPath: "circle(72% at 50% 50%)",
                touchAction: "pan-y",
              }}
            >
              {/* Original image — zooms and slides left */}
              <motion.img
                src="/Yasir-Cinematic.jpeg"
                alt="Yasir - Creative Developer"
                draggable="false"
                initial={false}
                animate={{
                  scale: portraitHovered ? 1.8 : 1,
                  x: portraitHovered ? "-24%" : "0%",
                  y: "0%",
                }}
                transition={{
                  type: "spring",
                  stiffness: 115,
                  damping: 19,
                  mass: 0.9,
                }}
                style={{
                  transformOrigin: "center center",
                  willChange: "transform",
                }}
                className="absolute inset-0 h-full w-full select-none rounded-full object-cover object-[65%_25%]"
              />

              {/* Original image atmosphere */}
              <div className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-t from-black/45 via-transparent to-red-500/10" />

              {/* Dark gradient behind the text */}
              <motion.div
                aria-hidden="true"
                animate={{
                  opacity: portraitHovered ? 1 : 0,
                  x: portraitHovered ? 0 : 35,
                }}
                transition={{
                  duration: 0.65,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="pointer-events-none absolute inset-y-0 right-0 z-10 w-[65%] bg-gradient-to-l from-black via-black/85 to-transparent"
              />

              {/* Typing introduction */}
              <AnimatePresence>
                {portraitHovered && (
                  <motion.div
                    key="portrait-intro"
                    initial={{
                      opacity: 0,
                      x: 35,
                      filter: "blur(10px)",
                    }}
                    animate={{
                      opacity: 1,
                      x: 0,
                      filter: "blur(0px)",
                    }}
                    exit={{
                      opacity: 0,
                      x: 20,
                      filter: "blur(8px)",
                    }}
                    transition={{
                      duration: 0.55,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="pointer-events-none absolute right-[5%] top-1/2 z-20 flex w-[49%] -translate-y-1/2 flex-col items-start"
                  >
                    <motion.span
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.12, duration: 0.4 }}
                      className="mb-3 text-[7px] font-bold tracking-[0.28em] text-[#FF3548] sm:text-[9px]"
                    >
                      A LITTLE ABOUT ME
                    </motion.span>

                    {["CREATIVE", "DEVELOPER", "BIG DREAMER"].map(
                      (line, lineIndex) => (
                        <div key={line} className="mb-1 flex flex-wrap">
                          {line.split("").map((character, charIndex) => (
                            <motion.span
                              key={`${line}-${charIndex}`}
                              initial={{
                                opacity: 0,
                                y: 12,
                                filter: "blur(5px)",
                              }}
                              animate={{
                                opacity: 1,
                                y: 0,
                                filter: "blur(0px)",
                              }}
                              transition={{
                                delay:
                                  0.3 +
                                  lineIndex * 0.42 +
                                  charIndex * 0.045,
                                duration: 0.25,
                                ease: "easeOut",
                              }}
                              className={`text-[clamp(0.65rem,1.65vw,1.2rem)] font-black leading-tight tracking-[-0.04em] ${
                                lineIndex === 1
                                  ? "text-[#E32636]"
                                  : "text-white"
                              }`}
                            >
                              {character === " " ? "\u00A0" : character}
                            </motion.span>
                          ))}
                        </div>
                      ),
                    )}

                    <motion.div
                      initial={{ width: 0, opacity: 0 }}
                      animate={{ width: "75%", opacity: 1 }}
                      transition={{
                        delay: 1.8,
                        duration: 0.6,
                        ease: "easeOut",
                      }}
                      className="mt-4 h-[2px] bg-gradient-to-r from-[#E32636] to-transparent shadow-[0_0_12px_#E32636]"
                    />

                    <motion.span
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 2, duration: 0.45 }}
                      className="mt-3 text-[6px] font-semibold tracking-[0.18em] text-white/55 sm:text-[8px]"
                    >
                      THINK. CREATE. BUILD.
                    </motion.span>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Inner circular border */}
              <div className="pointer-events-none absolute inset-0 z-30 rounded-full ring-1 ring-inset ring-red-400/30" />
            </div>

            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -bottom-1 left-0 z-40 border border-red-500/40 bg-[#0b0b0b]/95 px-5 py-4 shadow-[0_0_35px_rgba(227,38,54,0.2)] backdrop-blur-xl sm:-left-2"
            >
              <div className="flex items-center gap-3">
                <span className="h-2 w-2 rounded-full bg-red-500 shadow-[0_0_12px_#E32636]" />

                <span className="text-sm font-black tracking-[0.2em]">
                  YASIR
                </span>
              </div>

              <p className="mt-2 text-[9px] tracking-[0.25em] text-white/50">
                CREATIVE DEVELOPER
              </p>
            </motion.div>

            <motion.div
              animate={{ y: [0, 12, 0], rotate: [0, 3, 0] }}
              transition={{
                duration: 3.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -right-1 top-[12%] z-40 hidden border border-red-500/30 bg-[#101010]/95 p-4 shadow-[0_0_30px_rgba(227,38,54,0.15)] backdrop-blur-xl sm:block"
            >
              <Code2 size={28} className="text-[#E32636]" />

              <p className="mt-2 text-[9px] tracking-[0.2em] text-white/60">
                BUILDING IDEAS
              </p>
            </motion.div>

            <div className="pointer-events-none absolute bottom-[8%] right-[12%] z-20 hidden rounded-full border border-white/10 bg-black/70 px-4 py-2 backdrop-blur-md sm:block">
              <span className="text-[8px] font-bold tracking-[0.2em] text-white/65">
                ✦ THINK · CREATE · REPEAT
              </span>
            </div>
          </div>
        </div>

        {/* Identity Cards */}
        <div className="mt-24 grid gap-3 sm:grid-cols-3">
          {identityCards.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                data-about-reveal
                whileHover={{
                  y: -10,
                  rotateY: index === 1 ? 5 : -5,
                  rotateX: 4,
                  scale: 1.025,
                  borderColor: "rgba(227,38,54,0.75)",
                }}
                transition={{
                  type: "spring",
                  stiffness: 260,
                  damping: 18,
                }}
                style={{ transformPerspective: 900 }}
                data-fx-spot className="group relative flex items-center gap-4 overflow-hidden border border-white/10 bg-[#111111]/90 p-5"
              >
                <motion.div
                  animate={{
                    y: [0, -5, 0],
                    rotate: [0, 5, 0],
                  }}
                  transition={{
                    duration: 3 + index * 0.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: index * 0.3,
                  }}
                  className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center border border-red-500/25 bg-red-500/10 text-[#E32636] shadow-[0_0_18px_rgba(227,38,54,0.12)]"
                >
                  <Icon size={25} />
                </motion.div>

                <div className="relative z-10">
                  <p className="text-[10px] font-bold tracking-[0.18em] text-white">
                    {item.title}
                  </p>

                  <p className="mt-1 text-xs text-white/45">{item.detail}</p>
                </div>

                <span className="relative z-10 ml-auto text-xs text-white/20">
                  0{index + 1}
                </span>

                <motion.div
                  animate={{ opacity: [0.08, 0.2, 0.08] }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    delay: index * 0.5,
                  }}
                  className="pointer-events-none absolute -right-10 -top-12 h-32 w-32 rounded-full bg-red-600/30 blur-[45px]"
                />

                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-gradient-to-r from-transparent via-[#E32636] to-transparent transition-transform duration-700 group-hover:scale-x-100" />
              </motion.div>
            );
          })}
        </div>

        {/* Journey */}
        <div className="mt-40">
          <div data-about-reveal className="mb-14">
            <p className="text-xs font-bold tracking-[0.35em] text-[#E32636]">
              THE STORY SO FAR
            </p>

            <h3 className="mt-5 text-4xl font-black uppercase tracking-tight sm:text-6xl">
              FROM CURIOSITY
              <br />
              TO <span className="text-[#E32636]">CREATION.</span>
            </h3>

            <p className="mt-5 max-w-2xl text-sm leading-7 text-white/45 sm:text-base">
              Every developer has a starting point. Mine began with curiosity
              about computers and a desire to understand how people create
              things with code.
            </p>
          </div>

          <div
            data-journey-container
            className="relative space-y-5 pl-7 sm:pl-12"
          >
            <div className="absolute bottom-5 left-[7px] top-5 w-px bg-white/10 sm:left-[11px]" />

            <div
              data-journey-line
              className="absolute left-[7px] top-5 h-[calc(100%-40px)] w-px origin-top bg-gradient-to-b from-[#E32636] via-red-500 to-transparent shadow-[0_0_12px_#E32636] sm:left-[11px]"
            />

            {journey.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.number}
                  data-about-reveal
                  whileHover={{
                    x: 8,
                    borderColor: "rgba(227,38,54,0.65)",
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 220,
                    damping: 20,
                  }}
                  data-fx-spot className="group relative isolate overflow-hidden border border-white/10 bg-[#101010] p-6 sm:p-8"
                >
                  <div className="pointer-events-none absolute inset-0 -z-10">
                    <div className="absolute inset-0 bg-gradient-to-r from-red-950/30 via-transparent to-transparent opacity-70" />

                    <div className="absolute -right-10 -top-20 h-56 w-56 rounded-full bg-red-600/10 blur-[75px]" />

                    <motion.div
                      animate={{
                        x: ["-20%", "110%"],
                        opacity: [0, 0.55, 0],
                      }}
                      transition={{
                        duration: 5 + index,
                        repeat: Infinity,
                        ease: "linear",
                        delay: index * 0.8,
                      }}
                      className="absolute top-0 h-full w-24 rotate-[18deg] bg-gradient-to-r from-transparent via-red-500/10 to-transparent blur-xl"
                    />

                    <div className="absolute inset-0 opacity-[0.08] [background-image:linear-gradient(135deg,rgba(227,38,54,0.8)_1px,transparent_1px)] [background-size:28px_28px]" />

                    <motion.div
                      animate={{
                        scale: [0.85, 1.2, 0.85],
                        opacity: [0.2, 0.65, 0.2],
                      }}
                      transition={{
                        duration: 3 + index * 0.5,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: index * 0.4,
                      }}
                      className="absolute right-[12%] top-1/2 h-2 w-2 rounded-full bg-[#FF3548] shadow-[0_0_20px_#E32636]"
                    />

                    <span className="absolute -right-2 -top-9 text-[130px] font-black leading-none text-red-500/[0.045] sm:text-[170px]">
                      {item.number}
                    </span>
                  </div>

                  <div className="absolute -left-[29px] top-8 flex h-4 w-4 items-center justify-center rounded-full border border-red-500 bg-[#080808] shadow-[0_0_15px_#E32636] sm:-left-[45px]">
                    <motion.span
                      animate={{
                        scale: [1, 1.8, 1],
                        opacity: [1, 0.45, 1],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        delay: index * 0.45,
                      }}
                      className="h-1.5 w-1.5 rounded-full bg-red-500"
                    />
                  </div>

                  <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center">
                    <motion.div
                      animate={{
                        y: [0, -4, 0],
                        boxShadow: [
                          "0 0 10px rgba(227,38,54,0.05)",
                          "0 0 24px rgba(227,38,54,0.22)",
                          "0 0 10px rgba(227,38,54,0.05)",
                        ],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        delay: index * 0.4,
                      }}
                      className="flex h-14 w-14 shrink-0 items-center justify-center border border-red-500/30 bg-red-500/10"
                    >
                      <Icon size={24} className="text-[#E32636]" />
                    </motion.div>

                    <div className="flex-1">
                      <div className="mb-2 flex items-center gap-3">
                        <span className="text-[10px] tracking-[0.2em] text-[#E32636]">
                          {item.number}
                        </span>

                        <h4 className="text-sm font-black tracking-[0.18em] sm:text-base">
                          {item.title}
                        </h4>
                      </div>

                      <p className="max-w-3xl text-sm leading-7 text-white/55">
                        {item.description}
                      </p>
                    </div>

                    <ArrowUpRight
                      size={20}
                      className="shrink-0 text-white/25 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#E32636]"
                    />
                  </div>

                  <motion.div
                    animate={{ scaleX: [0.15, 1, 0.15] }}
                    transition={{
                      duration: 4 + index * 0.5,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: index * 0.5,
                    }}
                    className="absolute bottom-0 left-0 h-[2px] w-full origin-left bg-gradient-to-r from-[#E32636] via-red-400/60 to-transparent"
                  />
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Digital Toolbox */}
        <TechToolbox />

        {/* Beyond Code */}
        <div className="mt-40">
          <div data-about-reveal className="mb-12">
            <p className="text-xs font-bold tracking-[0.35em] text-[#E32636]">
              THE HUMAN SIDE
            </p>

            <h3 className="mt-5 text-4xl font-black uppercase tracking-tight sm:text-6xl">
              MORE THAN
              <br />
              <span className="text-[#E32636]">JUST CODE.</span>
            </h3>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {/* Gaming Card */}
            <motion.div
              data-about-reveal
              whileHover={{
                y: -10,
                rotateX: 2,
                borderColor: "rgba(227,38,54,0.65)",
              }}
              transition={{
                type: "spring",
                stiffness: 220,
                damping: 18,
              }}
              style={{ transformPerspective: 900 }}
              data-fx-spot className="group relative isolate min-h-[290px] overflow-hidden border border-white/10 bg-[#101010] p-8"
            >
              <div className="pointer-events-none absolute inset-0 -z-10">
                <div className="absolute inset-0 bg-gradient-to-br from-red-950/35 via-[#101010] to-black" />

                <div className="absolute inset-0 opacity-[0.13] [background-image:linear-gradient(rgba(227,38,54,0.7)_1px,transparent_1px),linear-gradient(90deg,rgba(227,38,54,0.7)_1px,transparent_1px)] [background-size:35px_35px]" />

                <motion.div
                  animate={{
                    rotate: 360,
                    scale: [0.9, 1.08, 0.9],
                  }}
                  transition={{
                    rotate: {
                      duration: 22,
                      repeat: Infinity,
                      ease: "linear",
                    },
                    scale: {
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut",
                    },
                  }}
                  className="absolute -right-16 -top-24 h-72 w-72 rounded-full border border-red-500/20"
                >
                  <div className="absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 rounded-full bg-red-500 shadow-[0_0_18px_#E32636]" />
                </motion.div>

                <motion.div
                  animate={{
                    rotate: -360,
                    scale: [1, 0.85, 1],
                  }}
                  transition={{
                    rotate: {
                      duration: 28,
                      repeat: Infinity,
                      ease: "linear",
                    },
                    scale: {
                      duration: 5,
                      repeat: Infinity,
                      ease: "easeInOut",
                    },
                  }}
                  className="absolute -right-7 -top-14 h-52 w-52 rounded-full border border-dashed border-red-400/25"
                />

                <motion.div
                  animate={{
                    opacity: [0.15, 0.45, 0.15],
                    scale: [0.9, 1.2, 0.9],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute right-10 top-8 h-36 w-36 rounded-full bg-red-600/30 blur-[65px]"
                />
              </div>

              <motion.div
                animate={{
                  y: [0, -7, 0],
                  rotate: [0, -5, 0],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="relative z-10 flex h-14 w-14 items-center justify-center border border-red-500/35 bg-red-500/10 text-[#E32636] shadow-[0_0_25px_rgba(227,38,54,0.15)]"
              >
                <Gamepad2 size={35} />
              </motion.div>

              <h4 className="relative z-10 mt-12 text-2xl font-black uppercase tracking-wider transition-colors duration-300 group-hover:text-[#FF3548]">
                GAMING
              </h4>

              <p className="relative z-10 mt-3 max-w-sm text-sm leading-7 text-white/55">
                Gaming is one of the things I enjoy outside development. I love
                interactive worlds and creative experiences.
              </p>

              <motion.span
                animate={{
                  opacity: [0.035, 0.09, 0.035],
                  x: [0, -8, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                }}
                className="absolute bottom-3 right-5 text-7xl font-black text-white"
              >
                01
              </motion.span>

              <div className="absolute bottom-0 left-0 h-[2px] w-full origin-left scale-x-0 bg-gradient-to-r from-red-600 via-red-400 to-transparent transition-transform duration-700 group-hover:scale-x-100" />
            </motion.div>

            {/* Singing Card */}
            <motion.div
              data-about-reveal
              whileHover={{
                y: -10,
                rotateX: 2,
                borderColor: "rgba(227,38,54,0.65)",
              }}
              transition={{
                type: "spring",
                stiffness: 220,
                damping: 18,
              }}
              style={{ transformPerspective: 900 }}
              data-fx-spot className="group relative isolate min-h-[290px] overflow-hidden border border-white/10 bg-[#101010] p-8"
            >
              <div className="pointer-events-none absolute inset-0 -z-10">
                <div className="absolute inset-0 bg-gradient-to-br from-red-950/30 via-[#101010] to-black" />

                <motion.div
                  animate={{
                    opacity: [0.12, 0.32, 0.12],
                    scale: [0.85, 1.15, 0.85],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute -right-8 top-0 h-56 w-56 rounded-full bg-red-600/25 blur-[75px]"
                />

                <div className="absolute bottom-7 right-5 flex h-28 items-center gap-[5px] opacity-50 sm:right-8">
                  {waveformBars.map((height, index) => (
                    <motion.span
                      key={index}
                      animate={{
                        scaleY: [0.35, 0.65 + height / 100, 0.4],
                        opacity: [0.35, 1, 0.45],
                      }}
                      transition={{
                        duration: 0.8 + (index % 5) * 0.18,
                        repeat: Infinity,
                        repeatType: "mirror",
                        ease: "easeInOut",
                        delay: index * 0.055,
                      }}
                      style={{
                        height: `${height}%`,
                        transformOrigin: "center",
                      }}
                      className="w-[3px] rounded-full bg-gradient-to-t from-red-900 via-red-500 to-[#FF6875] shadow-[0_0_9px_rgba(227,38,54,0.7)] sm:w-1"
                    />
                  ))}
                </div>

                {[0, 1, 2].map((ring) => (
                  <motion.div
                    key={ring}
                    animate={{
                      scale: [0.7, 1.45],
                      opacity: [0.35, 0],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeOut",
                      delay: ring * 1,
                    }}
                    className="absolute bottom-12 right-20 h-20 w-20 rounded-full border border-red-500/40 sm:right-28"
                  />
                ))}
              </div>

              <motion.div
                animate={{
                  y: [0, -7, 0],
                  rotate: [0, 5, 0],
                }}
                transition={{
                  duration: 3.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="relative z-10 flex h-14 w-14 items-center justify-center border border-red-500/35 bg-red-500/10 text-[#E32636] shadow-[0_0_25px_rgba(227,38,54,0.15)]"
              >
                <Music2 size={35} />
              </motion.div>

              <h4 className="relative z-10 mt-12 text-2xl font-black uppercase tracking-wider transition-colors duration-300 group-hover:text-[#FF3548]">
                SINGING
              </h4>

              <p className="relative z-10 mt-3 max-w-sm text-sm leading-7 text-white/55">
                Music is another creative side of me. Singing gives me a
                different way to express myself.
              </p>

              <motion.span
                animate={{
                  opacity: [0.035, 0.09, 0.035],
                  x: [0, -8, 0],
                }}
                transition={{
                  duration: 4.5,
                  repeat: Infinity,
                }}
                className="absolute bottom-3 right-5 text-7xl font-black text-white"
              >
                02
              </motion.span>

              <div className="absolute bottom-0 left-0 h-[2px] w-full origin-left scale-x-0 bg-gradient-to-r from-red-600 via-red-400 to-transparent transition-transform duration-700 group-hover:scale-x-100" />
            </motion.div>
          </div>
        </div>

        {/* Future Vision — Interactive Liquid Chrome Background */}
        <motion.div
          ref={visionCardRef}
          data-about-reveal
          onPointerMove={handleVisionMove}
          onPointerLeave={handleVisionLeave}
          whileHover={{
            borderColor: "rgba(180,205,230,0.55)",
          }}
          className="
            vision-card group relative mt-40 isolate
            overflow-hidden border border-white/15
            bg-[#090b10] p-8
            sm:p-12 lg:p-16
          "
          style={{
            "--vision-x": "50%",
            "--vision-y": "50%",
            "--vision-dx": "0",
            "--vision-dy": "0",
            "--vision-opacity": "0",
          }}
        >
          {/* Background layers */}
          <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
            {/* Deep base atmosphere */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#101722] via-[#090b10] to-[#11101b]" />

            {/* Interactive mouse-following light */}
            <div
              className="
                vision-cursor-light absolute inset-0
                opacity-0 transition-opacity duration-500
                group-hover:opacity-100
              "
              style={{
                background:
                  "radial-gradient(480px circle at var(--vision-x) var(--vision-y), rgba(190,220,255,0.17), rgba(140,160,210,0.07) 38%, transparent 72%)",
                opacity: "var(--vision-opacity)",
              }}
            />

            {/* Large liquid chrome aurora */}
            <motion.div
              animate={{
                x: ["-12%", "10%", "-12%"],
                y: ["0%", "12%", "0%"],
                rotate: [0, 12, 0],
                scale: [1, 1.16, 1],
              }}
              transition={{
                duration: 15,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="
                vision-parallax absolute
                -right-[18%] -top-[65%]
                h-[650px] w-[650px]
                rounded-full
                bg-[radial-gradient(circle,rgba(155,190,235,0.23)_0%,rgba(100,130,180,0.12)_30%,rgba(100,80,160,0.08)_48%,transparent_70%)]
                blur-[45px]
              "
            />

            {/* Secondary violet liquid cloud */}
            <motion.div
              animate={{
                x: ["10%", "-12%", "10%"],
                y: ["-8%", "10%", "-8%"],
                scale: [0.9, 1.2, 0.9],
              }}
              transition={{
                duration: 18,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="
                absolute -bottom-[70%] -left-[12%]
                h-[650px] w-[650px]
                rounded-full
                bg-[radial-gradient(circle,rgba(125,105,190,0.2),rgba(95,125,175,0.1)_38%,transparent_70%)]
                blur-[55px]
              "
            />

            {/* Ice blue moving light */}
            <motion.div
              animate={{
                x: ["-20%", "120%"],
                opacity: [0, 0.65, 0],
              }}
              transition={{
                duration: 9,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="
                absolute top-[25%] left-0
                h-[1px] w-[45%]
                bg-gradient-to-r from-transparent via-[#d9ecff]/80 to-transparent
                shadow-[0_0_25px_8px_rgba(175,215,255,0.12)]
                blur-[1px]
              "
            />

            {/* Metallic diagonal reflection */}
            <motion.div
              animate={{
                x: ["-120%", "220%"],
                opacity: [0, 0.45, 0],
              }}
              transition={{
                duration: 11,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 2,
              }}
              className="
                absolute -top-[40%] left-0
                h-[180%] w-[18%]
                rotate-[25deg]
                bg-gradient-to-r from-transparent via-white/[0.07] to-transparent
                blur-[18px]
              "
            />

            {/* Orbital chrome ring one */}
            <motion.div
              animate={{
                rotate: 360,
                scale: [0.96, 1.04, 0.96],
              }}
              transition={{
                rotate: {
                  duration: 42,
                  repeat: Infinity,
                  ease: "linear",
                },
                scale: {
                  duration: 7,
                  repeat: Infinity,
                  ease: "easeInOut",
                },
              }}
              style={{
                x: "calc(var(--vision-dx) * 1px)",
                y: "calc(var(--vision-dy) * 1px)",
              }}
              className="
                absolute -right-[13%] -top-[80%]
                h-[650px] w-[650px]
                rounded-full border border-white/[0.13]
                shadow-[0_0_35px_rgba(160,195,235,0.07),inset_0_0_35px_rgba(160,195,235,0.04)]
              "
            >
              <div className="absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 rounded-full border border-white/70 bg-[#b9d9ff] shadow-[0_0_18px_#a8d4ff]" />

              <div className="absolute bottom-[18%] left-[8%] h-2 w-2 rounded-full bg-[#c7b8ff] shadow-[0_0_18px_#a88aff]" />
            </motion.div>

            {/* Orbital chrome ring two */}
            <motion.div
              animate={{ rotate: -360 }}
              transition={{
                duration: 55,
                repeat: Infinity,
                ease: "linear",
              }}
              style={{
                x: "calc(var(--vision-dx) * -1px)",
                y: "calc(var(--vision-dy) * -1px)",
              }}
              className="
                absolute -right-[9%] -top-[67%]
                h-[520px] w-[520px]
                rounded-full border border-dashed border-[#b9d9ff]/20
              "
            />

            {/* Small orbiting light */}
            <motion.div
              animate={{
                rotate: 360,
              }}
              transition={{
                duration: 24,
                repeat: Infinity,
                ease: "linear",
              }}
              className="
                absolute right-[9%] top-[22%]
                h-32 w-32 rounded-full
                border border-white/[0.08]
              "
            >
              <motion.span
                animate={{
                  scale: [0.8, 1.4, 0.8],
                  opacity: [0.55, 1, 0.55],
                }}
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="
                  absolute -top-1 left-1/2
                  h-2 w-2 -translate-x-1/2
                  rounded-full bg-white
                  shadow-[0_0_16px_5px_rgba(190,220,255,0.35)]
                "
              />
            </motion.div>

            {/* Animated grid */}
            <motion.div
              animate={{
                backgroundPosition: ["0px 0px", "70px 70px"],
              }}
              transition={{
                duration: 12,
                repeat: Infinity,
                ease: "linear",
              }}
              className="
                absolute inset-0
                opacity-[0.075]
                [background-image:linear-gradient(rgba(200,220,255,0.45)_1px,transparent_1px),linear-gradient(90deg,rgba(200,220,255,0.45)_1px,transparent_1px)]
                [background-size:70px_70px]
                [mask-image:linear-gradient(to_bottom,black,transparent_95%)]
              "
            />

            {/* Floating particles */}
            {visionParticles.map((particle, index) => (
              <motion.span
                key={index}
                animate={{
                  y: [0, -24, 0],
                  x: [0, index % 2 === 0 ? 12 : -12, 0],
                  opacity: [0.15, 0.8, 0.15],
                  scale: [0.7, 1.35, 0.7],
                }}
                transition={{
                  duration: particle.duration,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: particle.delay,
                }}
                style={{
                  left: particle.x,
                  top: particle.y,
                  width: `${particle.size}px`,
                  height: `${particle.size}px`,
                }}
                className="
                  absolute rounded-full
                  bg-[#d7eaff]
                  shadow-[0_0_12px_3px_rgba(180,215,255,0.35)]
                "
              />
            ))}

            {/* Floating glass particles */}
            <motion.div
              animate={{
                y: [0, -16, 0],
                rotate: [0, 45, 0],
                opacity: [0.12, 0.35, 0.12],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="
                absolute right-[34%] top-[17%]
                h-5 w-5 rotate-45
                border border-[#d9eaff]/40
                bg-white/[0.035]
                shadow-[0_0_25px_rgba(190,220,255,0.12)]
                backdrop-blur-sm
              "
            />

            <motion.div
              animate={{
                y: [0, 18, 0],
                rotate: [0, -45, 0],
                opacity: [0.1, 0.3, 0.1],
              }}
              transition={{
                duration: 10,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1.5,
              }}
              className="
                absolute right-[17%] bottom-[16%]
                h-8 w-8 rotate-45
                border border-violet-200/25
                bg-violet-300/[0.035]
              "
            />

            {/* Subtle background typography */}
            <motion.div
              animate={{
                x: [0, -12, 0],
                opacity: [0.025, 0.055, 0.025],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="
                absolute -right-5 bottom-[-25%]
                select-none text-[250px]
                font-black leading-none tracking-[-0.1em]
                text-white
                sm:text-[350px]
              "
            >
              未来
            </motion.div>

            {/* Bottom chrome reflection */}
            <div className="
              absolute inset-x-0 bottom-0 h-px
              bg-gradient-to-r
              from-transparent via-[#c8e3ff]/60 to-transparent
              shadow-[0_0_20px_rgba(180,220,255,0.25)]
            " />

            {/* Inner glass vignette */}
            <div className="
              absolute inset-0
              bg-[radial-gradient(ellipse_at_center,transparent_20%,rgba(0,0,0,0.24)_100%)]
            " />
          </div>

          {/* Interactive card border reflection */}
          <div
            className="
              pointer-events-none absolute inset-0
              border border-white/[0.06]
              transition-all duration-500
              group-hover:border-[#c9e5ff]/25
            "
          />

          {/* Content */}
          <div className="relative z-10 max-w-3xl">
            <div className="flex items-center gap-3">
              <Target size={19} className="text-[#b8d9ff]" />

              <p className="text-xs font-bold tracking-[0.3em] text-[#b8d9ff]">
                WHAT'S NEXT?
              </p>
            </div>

            <h3 className="mt-7 text-4xl font-black uppercase leading-[0.95] sm:text-6xl lg:text-7xl">
              DREAM BIG.
              <br />
              BUILD
              <span className="bg-gradient-to-r from-white via-[#b9d9ff] to-[#bdaaff] bg-clip-text text-transparent">
                {" "}BIGGER.
              </span>
            </h3>

            <p className="mt-7 max-w-2xl text-sm leading-8 text-white/55 sm:text-base">
              I want to become a professional full-stack developer, create
              products that solve real problems and eventually build something
              of my own as a businessman. This is just the beginning of the
              journey.
            </p>

            <motion.a
              href="#contact"
              whileHover={{ x: 8, scale: 1.025 }}
              whileTap={{ scale: 0.96 }}
              className="
                group/vision-button relative mt-10
                inline-flex items-center gap-4
                overflow-hidden border border-[#b9d9ff]/50
                bg-[#b9d9ff]/10 px-7 py-4
                text-xs font-black tracking-[0.2em]
                text-white backdrop-blur-xl
                transition-all duration-500
                hover:border-[#d8eaff]
                hover:bg-[#b9d9ff]/20
                hover:shadow-[0_0_35px_rgba(165,205,255,0.2)]
              "
            >
              <span className="
                pointer-events-none absolute inset-0
                -translate-x-full
                bg-gradient-to-r from-transparent via-white/20 to-transparent
                transition-transform duration-700
                group-hover/vision-button:translate-x-full
              " />

              <span className="relative z-10">
                LET'S BUILD SOMETHING
              </span>

              <ArrowRight
                size={17}
                className="
                  relative z-10
                  text-[#c9e5ff]
                  transition-transform duration-300
                  group-hover/vision-button:translate-x-1
                "
              />
            </motion.a>
          </div>

          {/* Small corner indicator */}
          <div className="
            pointer-events-none absolute
            right-7 top-7 hidden
            items-center gap-2
            text-[8px] font-bold tracking-[0.25em]
            text-white/30 sm:flex
          ">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#b9d9ff] shadow-[0_0_10px_#b9d9ff]" />
            THE NEXT CHAPTER
          </div>

          {/* Interactive light-following CSS */}
          <style>{`
            .vision-card {
              --vision-x: 50%;
              --vision-y: 50%;
              --vision-dx: 0;
              --vision-dy: 0;
              --vision-opacity: 0;
              isolation: isolate;
              transition:
                border-color 500ms ease,
                box-shadow 500ms ease;
            }

            .vision-card:hover {
              box-shadow:
                0 0 45px rgba(145, 185, 230, 0.055),
                inset 0 0 45px rgba(155, 190, 235, 0.035);
            }

            .vision-card .vision-cursor-light {
              transition: opacity 400ms ease;
            }

            @media (hover: hover) and (pointer: fine) {
              .vision-card:hover .vision-cursor-light {
                opacity: 1;
              }
            }

            @media (prefers-reduced-motion: reduce) {
              .vision-card *,
              .vision-card *::before,
              .vision-card *::after {
                animation-duration: 0.01ms !important;
                animation-iteration-count: 1 !important;
                scroll-behavior: auto !important;
              }
            }
          `}</style>
        </motion.div>
      </div>
    </section>
  );
};

export default About;