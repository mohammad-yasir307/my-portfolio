import { motion } from "motion/react";
import { useEffect, useState } from "react";
import MobileProjectPreview from "./MobileProjectPreview";
import {
  Activity,
  ArrowUpRight,
  Bell,
  CheckCircle2,
  Clapperboard,
  Film,
  Layers3,
  Play,
  Search,
  Users,
  Wallet,
  Zap,
} from "lucide-react";

/* -----------------------------------------
   REUSABLE MOTION SETTINGS
----------------------------------------- */

const floatTransition = (duration = 7, delay = 0) => ({
  duration,
  delay,
  repeat: Infinity,
  ease: "easeInOut",
});

/* -----------------------------------------
   01. SPENDLY — FINANCIAL UNIVERSE
----------------------------------------- */

const FinancePreview = () => {
  const bars = [38, 55, 44, 72, 50, 88, 64, 96, 59, 78, 48, 100];

  return (
    <div className="absolute inset-0 overflow-hidden bg-[#08090D]">
      {/* Deep financial atmosphere */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_40%,rgba(227,38,54,0.22),transparent_48%)]" />

      <motion.div
        animate={{ scale: [1, 1.25, 1], opacity: [0.2, 0.4, 0.2] }}
        transition={floatTransition(8)}
        className="absolute -right-40 top-[-20%] h-[700px] w-[700px] rounded-full bg-red-600/20 blur-[130px]"
      />

      <motion.div
        animate={{ x: [0, 100, 0], y: [0, -60, 0] }}
        transition={floatTransition(12)}
        className="absolute -bottom-64 left-[10%] h-[600px] w-[600px] rounded-full bg-orange-700/15 blur-[130px]"
      />

      {/* Financial grid */}
      <div
        className="absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.18) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.18) 1px,transparent 1px)",
          backgroundSize: "65px 65px",
        }}
      />

      {/* Giant rotating financial orbit */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 55, repeat: Infinity, ease: "linear" }}
        className="absolute right-[-8%] top-[4%] h-[680px] w-[680px] rounded-full border border-red-400/20"
      >
        <div className="absolute left-[13%] top-[13%] h-5 w-5 rounded-full bg-red-400 shadow-[0_0_35px_#E32636]" />
        <div className="absolute bottom-[14%] right-[12%] h-3 w-3 rounded-full bg-orange-300 shadow-[0_0_25px_#fb923c]" />
      </motion.div>

      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 38, repeat: Infinity, ease: "linear" }}
        className="absolute right-[1%] top-[12%] h-[510px] w-[510px] rounded-full border border-dashed border-red-300/20"
      />

      {/* Giant 3D currency coin */}
      <motion.div
        animate={{
          y: [0, -22, 0],
          rotateY: [0, 180, 360],
          rotateZ: [-8, 8, -8],
        }}
        transition={{ duration: 13, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformStyle: "preserve-3d" }}
        className="absolute right-[18%] top-[17%] hidden h-[230px] w-[230px] items-center justify-center rounded-full border-[8px] border-[#ff7777]/40 bg-gradient-to-br from-[#ff7777] via-[#9e1726] to-[#35070d] shadow-[0_0_90px_rgba(227,38,54,0.35),inset_0_0_35px_rgba(255,255,255,0.2)] lg:flex"
      >
        <div className="absolute inset-3 rounded-full border border-white/30" />
        <div className="absolute inset-7 rounded-full border border-white/20" />
        <span className="text-8xl font-black text-white drop-shadow-[0_8px_15px_rgba(0,0,0,0.4)]">
          $
        </span>
      </motion.div>

      {/* Floating finance metrics */}
      <motion.div
        animate={{ y: [0, -16, 0], rotate: [-2, 0, -2] }}
        transition={floatTransition(6)}
        className="absolute right-[8%] top-[18%] hidden w-56 rounded-2xl border border-white/15 bg-[#171014]/80 p-5 shadow-[0_20px_70px_rgba(0,0,0,0.4)] backdrop-blur-xl sm:block"
      >
        <div className="flex items-center justify-between">
          <Wallet size={20} className="text-red-400" />
          <span className="text-[9px] tracking-widest text-green-400">
            +18.6%
          </span>
        </div>
        <p className="mt-5 text-[10px] tracking-widest text-white/45">
          TOTAL BALANCE
        </p>
        <p className="mt-1 text-3xl font-bold text-white">$24,850.00</p>
        <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/10">
          <motion.div
            animate={{ width: ["35%", "82%", "55%", "82%"] }}
            transition={floatTransition(5)}
            className="h-full rounded-full bg-gradient-to-r from-red-700 to-red-400"
          />
        </div>
      </motion.div>

      {/* Animated spending graph */}
      <div className="absolute bottom-[10%] right-[5%] flex h-[32%] w-[43%] items-end gap-2 opacity-70 sm:gap-4">
        {bars.map((height, index) => (
          <motion.div
            key={index}
            animate={{
              height: [
                `${height * 0.5}%`,
                `${height}%`,
                `${height * 0.72}%`,
              ],
              opacity: [0.35, 1, 0.55],
            }}
            transition={floatTransition(3 + index * 0.18, index * 0.12)}
            className="relative w-full rounded-t-md bg-gradient-to-t from-red-950 via-red-700 to-red-300 shadow-[0_0_18px_rgba(227,38,54,0.3)]"
          >
            <div className="absolute inset-x-0 top-0 h-px bg-white/70" />
          </motion.div>
        ))}
      </div>

      {/* Transaction notification */}
      <motion.div
        animate={{ x: [0, 12, 0], y: [0, -8, 0] }}
        transition={floatTransition(7, 1)}
        className="absolute right-[35%] top-[53%] hidden rounded-xl border border-white/10 bg-[#171014]/80 p-4 backdrop-blur-xl md:block"
      >
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-red-500/15">
            <Activity size={17} className="text-red-400" />
          </div>
          <div>
            <p className="text-xs font-semibold text-white">New transaction</p>
            <p className="mt-1 text-[9px] text-white/40">Just now</p>
          </div>
          <span className="ml-5 text-sm font-bold text-red-300">-$85</span>
        </div>
      </motion.div>

      {/* Currency symbols */}
      {["$", "₹", "€", "¥", "$", "£"].map((symbol, index) => (
        <motion.span
          key={index}
          animate={{
            y: [0, -35, 0],
            rotate: [0, 15, -10, 0],
            opacity: [0.08, 0.28, 0.08],
          }}
          transition={floatTransition(5 + index, index * 0.5)}
          className="absolute text-4xl font-black text-red-300/20 sm:text-6xl"
          style={{
            left: `${8 + index * 15}%`,
            top: `${15 + (index % 3) * 22}%`,
          }}
        >
          {symbol}
        </motion.span>
      ))}

      <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/20" />
    </div>
  );
};

/* -----------------------------------------
   02. BOUTIQUE — LUXURY FASHION WORLD
----------------------------------------- */

const BoutiquePreview = () => {
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#17100E]">
      {/* Warm luxury lighting */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_55%_40%,rgba(190,145,105,0.24),transparent_55%)]" />

      <motion.div
        animate={{ x: [-100, 100, -100], scale: [1, 1.25, 1] }}
        transition={floatTransition(16)}
        className="absolute -left-40 top-[-20%] h-[750px] w-[750px] rounded-full bg-[#C99A70]/20 blur-[140px]"
      />

      <motion.div
        animate={{ x: [80, -100, 80], y: [0, -50, 0] }}
        transition={floatTransition(14)}
        className="absolute -right-48 bottom-[-25%] h-[700px] w-[700px] rounded-full bg-[#8B5143]/25 blur-[130px]"
      />

      {/* Editorial background grid */}
      <div
        className="absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(235,205,175,.35) 1px,transparent 1px),linear-gradient(90deg,rgba(235,205,175,.35) 1px,transparent 1px)",
          backgroundSize: "85px 85px",
        }}
      />

      {/* Flowing silk layers */}
      <motion.div
        animate={{
          x: ["-8%", "8%", "-8%"],
          rotate: [-8, -2, -8],
          skewX: [-12, -5, -12],
        }}
        transition={floatTransition(13)}
        className="absolute -right-[12%] -top-[40%] h-[180%] w-[48%] rounded-[48%] border border-[#F4D8B7]/30 bg-gradient-to-br from-[#F2D5B6]/35 via-[#A8795C]/10 to-transparent shadow-[inset_20px_0_60px_rgba(255,255,255,0.08)] blur-[1px]"
      />

      <motion.div
        animate={{
          x: ["8%", "-8%", "8%"],
          rotate: [8, 15, 8],
          skewX: [10, 3, 10],
        }}
        transition={floatTransition(16)}
        className="absolute -left-[25%] -bottom-[65%] h-[190%] w-[65%] rounded-[50%] border border-[#E6C4A5]/25 bg-gradient-to-tr from-[#9B6751]/25 via-[#E9C9A8]/20 to-transparent"
      />

      <motion.div
        animate={{ x: [-30, 35, -30], rotate: [18, 10, 18] }}
        transition={floatTransition(11)}
        className="absolute left-[30%] top-[-45%] h-[170%] w-[18%] rounded-full bg-gradient-to-b from-white/15 via-[#D5A47F]/10 to-transparent blur-xl"
      />

      {/* Luxury orbit */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 55, repeat: Infinity, ease: "linear" }}
        className="absolute right-[8%] top-[8%] h-[500px] w-[500px] rounded-full border border-[#D8B18E]/30"
      >
        <div className="absolute left-[15%] top-[12%] h-3 w-3 rounded-full bg-[#E6C49F] shadow-[0_0_25px_#E6C49F]" />
      </motion.div>

      {/* Editorial fashion frames */}
      <motion.div
        animate={{ y: [0, -18, 0], rotate: [-4, -1, -4] }}
        transition={floatTransition(8)}
        className="absolute right-[16%] top-[13%] hidden h-[360px] w-[230px] border border-[#E5C6A7]/50 bg-gradient-to-b from-[#C49A79]/40 via-[#5E4035]/60 to-[#1A100D] p-3 shadow-[0_25px_80px_rgba(0,0,0,0.45)] sm:block"
      >
        <div className="relative h-full overflow-hidden border border-[#E5C6A7]/25">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_35%,rgba(255,222,185,0.5),transparent_50%)]" />
          <motion.div
            animate={{ y: [0, -12, 0], rotate: [-3, 3, -3] }}
            transition={floatTransition(7)}
            className="absolute left-1/2 top-[15%] h-[72%] w-[54%] -translate-x-1/2 rounded-t-[45%] rounded-b-[20%] border border-[#F0D6BA]/50 bg-gradient-to-b from-[#E5C4A4]/80 via-[#986A55] to-[#33201B] shadow-[0_0_45px_rgba(0,0,0,0.3)]"
          />
          <div className="absolute bottom-5 left-0 right-0 text-center text-[9px] tracking-[0.35em] text-[#F0D9C1]/80">
            ATELIER / 026
          </div>
        </div>
      </motion.div>

      <motion.div
        animate={{ y: [0, 20, 0], rotate: [5, 1, 5] }}
        transition={floatTransition(10, 1)}
        className="absolute right-[38%] bottom-[12%] hidden h-[210px] w-[145px] border border-white/20 bg-gradient-to-br from-[#D9B28D]/30 to-[#5C352D]/50 p-2 backdrop-blur-md lg:block"
      >
        <div className="h-full border border-white/20 bg-gradient-to-b from-[#E8C6A4]/25 to-transparent" />
      </motion.div>

      {/* Floating golden dust */}
      {Array.from({ length: 24 }).map((_, index) => (
        <motion.div
          key={index}
          animate={{
            y: [0, -90 - (index % 4) * 20, 0],
            x: [0, index % 2 ? 25 : -25, 0],
            opacity: [0.08, 0.75, 0.08],
            scale: [0.6, 1.4, 0.6],
          }}
          transition={floatTransition(5 + (index % 5), index * 0.2)}
          className="absolute h-1.5 w-1.5 rounded-full bg-[#F1D4B5] shadow-[0_0_12px_#D9B28D]"
          style={{
            left: `${(index * 17) % 100}%`,
            top: `${(index * 23) % 100}%`,
          }}
        />
      ))}

      <div className="absolute inset-0 bg-gradient-to-t from-[#0B0807]/80 via-transparent to-[#0B0807]/20" />
    </div>
  );
};

/* -----------------------------------------
   03. MOVIEVERSE — CINEMATIC FILM WORLD
----------------------------------------- */

const MoviePreview = () => {
  const frames = [
    { left: "57%", top: "13%", rotate: -12, duration: 9 },
    { left: "76%", top: "39%", rotate: 9, duration: 11 },
    { left: "58%", top: "56%", rotate: 7, duration: 13 },
    { left: "88%", top: "10%", rotate: -8, duration: 10 },
  ];

  return (
    <div className="absolute inset-0 overflow-hidden bg-[#070609]">
      {/* Cinematic atmosphere */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_42%,rgba(125,18,38,0.3),transparent_55%)]" />

      <motion.div
        animate={{ scale: [1, 1.4, 1], opacity: [0.18, 0.4, 0.18] }}
        transition={floatTransition(10)}
        className="absolute -right-40 -top-40 h-[750px] w-[750px] rounded-full bg-red-800/30 blur-[140px]"
      />

      <motion.div
        animate={{ x: [0, 90, 0], y: [0, -60, 0] }}
        transition={floatTransition(15)}
        className="absolute -left-48 bottom-[-35%] h-[650px] w-[650px] rounded-full bg-purple-950/50 blur-[130px]"
      />

      {/* Moving cinema spotlights */}
      <motion.div
        animate={{ rotate: [-22, 22, -22], opacity: [0.08, 0.3, 0.08] }}
        transition={floatTransition(12)}
        className="absolute -top-[45%] left-[32%] h-[150%] w-[34%] origin-top bg-gradient-to-b from-red-100/25 via-red-500/10 to-transparent blur-2xl"
        style={{ clipPath: "polygon(35% 0,65% 0,100% 100%,0 100%)" }}
      />

      <motion.div
        animate={{ rotate: [25, -15, 25], opacity: [0.05, 0.2, 0.05] }}
        transition={floatTransition(16)}
        className="absolute -top-[35%] right-[8%] h-[150%] w-[25%] origin-top bg-gradient-to-b from-white/20 to-transparent blur-2xl"
        style={{ clipPath: "polygon(40% 0,60% 0,100% 100%,0 100%)" }}
      />

      {/* Giant rotating film reel */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 32, repeat: Infinity, ease: "linear" }}
        className="absolute right-[15%] top-[15%] hidden h-[430px] w-[430px] items-center justify-center rounded-full border-[15px] border-[#9B263D]/70 bg-gradient-to-br from-[#3D101B] to-[#09070A] shadow-[0_0_100px_rgba(150,20,50,0.25),inset_0_0_60px_rgba(255,255,255,0.06)] lg:flex"
      >
        <div className="absolute inset-8 rounded-full border border-red-200/20" />
        <div className="absolute inset-[42%] rounded-full border-[12px] border-[#9B263D] bg-[#09070A]" />
        {[0, 72, 144, 216, 288].map((angle) => (
          <div
            key={angle}
            className="absolute h-[76px] w-[76px] rounded-full border-[8px] border-[#7D2636] bg-[#09070A] shadow-inner"
            style={{
              transform: `rotate(${angle}deg) translateY(-125px)`,
            }}
          />
        ))}
      </motion.div>

      {/* Floating movie poster frames */}
      {frames.map((frame, index) => (
        <motion.div
          key={index}
          animate={{
            y: [0, -28, 0],
            rotate: [frame.rotate - 3, frame.rotate + 3, frame.rotate - 3],
            opacity: [0.25, 0.7, 0.25],
          }}
          transition={floatTransition(frame.duration, index * 0.6)}
          className="absolute hidden h-56 w-36 overflow-hidden rounded-md border border-red-200/25 bg-gradient-to-br from-red-950 via-[#29121D] to-black shadow-[0_0_45px_rgba(227,38,54,0.15)] sm:block"
          style={{ left: frame.left, top: frame.top }}
        >
          <div className="absolute inset-3 border border-white/10" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_35%,rgba(220,70,90,0.55),transparent_55%)]" />
          <div className="absolute left-1/2 top-1/2 h-20 w-16 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/25 bg-white/10 blur-sm" />
          <Film className="absolute bottom-4 left-4 text-white/45" size={18} />
          <span className="absolute bottom-4 right-4 text-[7px] tracking-[0.2em] text-white/40">
            FRAME 0{index + 1}
          </span>
        </motion.div>
      ))}

      {/* Continuous film strip */}
      <motion.div
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-[10%] flex gap-3 opacity-30"
      >
        {Array.from({ length: 16 }).map((_, index) => (
          <div
            key={index}
            className="relative h-24 w-40 shrink-0 border-y-4 border-dashed border-white/40 bg-gradient-to-br from-red-900/80 via-[#34101B] to-black"
          >
            <div className="absolute inset-3 border border-white/20" />
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
              <Play size={18} className="text-white/50" />
            </div>
          </div>
        ))}
      </motion.div>

      {/* Floating cinematic controls */}
      <motion.div
        animate={{ y: [0, -15, 0], rotate: [-2, 1, -2] }}
        transition={floatTransition(7)}
        className="absolute right-[9%] top-[12%] hidden rounded-2xl border border-white/10 bg-black/50 p-4 backdrop-blur-xl md:block"
      >
        <div className="flex items-center gap-3">
          <Clapperboard className="text-red-400" size={22} />
          <div>
            <p className="text-xs font-semibold text-white">NOW SHOWING</p>
            <p className="mt-1 text-[8px] tracking-widest text-white/40">
              CINEMA EXPERIENCE
            </p>
          </div>
        </div>
      </motion.div>

      {/* Projector dust */}
      {Array.from({ length: 22 }).map((_, index) => (
        <motion.div
          key={index}
          animate={{ y: [0, -100, 0], opacity: [0, 0.65, 0] }}
          transition={floatTransition(4 + (index % 6), index * 0.3)}
          className="absolute h-1 w-1 rounded-full bg-red-100"
          style={{
            left: `${(index * 13) % 100}%`,
            top: `${(index * 19) % 100}%`,
          }}
        />
      ))}

      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/25" />
    </div>
  );
};

/* -----------------------------------------
   04. NEON RUNNER — 3D CYBERPUNK TUNNEL
----------------------------------------- */

const RunnerPreview = () => {
  const obstacles = [
    { left: "23%", delay: 0, duration: 3.2 },
    { left: "48%", delay: 1.1, duration: 3.8 },
    { left: "72%", delay: 2, duration: 3.4 },
    { left: "36%", delay: 2.8, duration: 4.1 },
    { left: "83%", delay: 1.8, duration: 3.6 },
  ];

  return (
    <div className="absolute inset-0 overflow-hidden bg-[#050511]">
      {/* Neon atmosphere */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,rgba(99,40,220,0.24),transparent_55%)]" />

      <motion.div
        animate={{ scale: [1, 1.5, 1], opacity: [0.2, 0.5, 0.2] }}
        transition={floatTransition(8)}
        className="absolute left-[30%] top-[5%] h-[600px] w-[600px] rounded-full bg-purple-700/30 blur-[130px]"
      />

      <motion.div
        animate={{ x: [-80, 80, -80], y: [0, 60, 0] }}
        transition={floatTransition(10)}
        className="absolute right-[-10%] top-[15%] h-[500px] w-[500px] rounded-full bg-cyan-500/20 blur-[120px]"
      />

      {/* Tunnel depth */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ perspective: "750px" }}
      >
        <div className="absolute inset-0 flex items-center justify-center">
          {[0, 1, 2, 3, 4, 5].map((item) => (
            <motion.div
              key={item}
              animate={{
                scale: [0.12 + item * 0.1, 1.1, 0.12 + item * 0.1],
                opacity: [0.05, 0.5, 0.05],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "linear",
                delay: item * 0.8,
              }}
              className="absolute h-[90%] w-[68%] rounded-[50%] border-2 border-cyan-400/50 shadow-[0_0_35px_rgba(34,211,238,0.2),inset_0_0_35px_rgba(34,211,238,0.1)]"
            />
          ))}
        </div>
      </div>

      {/* Moving perspective floor */}
      <div className="absolute bottom-[-25%] left-[-45%] h-[90%] w-[190%] overflow-hidden">
        <motion.div
          animate={{ y: ["-20%", "0%"] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(rgba(34,211,238,0.6) 1px,transparent 1px),linear-gradient(90deg,rgba(34,211,238,0.5) 1px,transparent 1px)",
            backgroundSize: "65px 65px",
            transform: "perspective(380px) rotateX(62deg)",
            transformOrigin: "top center",
            maskImage: "linear-gradient(to bottom,transparent,black 30%,black)",
          }}
        />
      </div>

      {/* Neon side rails */}
      <motion.div
        animate={{ opacity: [0.3, 0.9, 0.3] }}
        transition={floatTransition(2.5)}
        className="absolute bottom-[-10%] left-[8%] h-[80%] w-[2px] rotate-[18deg] bg-cyan-300 shadow-[0_0_20px_#22D3EE]"
      />
      <motion.div
        animate={{ opacity: [0.9, 0.3, 0.9] }}
        transition={floatTransition(2.5, 1)}
        className="absolute bottom-[-10%] right-[8%] h-[80%] w-[2px] -rotate-[18deg] bg-fuchsia-400 shadow-[0_0_20px_#E879F9]"
      />

      {/* Obstacles rushing through the tunnel */}
      {obstacles.map((obstacle, index) => (
        <motion.div
          key={index}
          initial={{ y: "-20vh", scale: 0.2, opacity: 0 }}
          animate={{
            y: "115vh",
            scale: [0.2, 1.1, 1.8],
            opacity: [0, 1, 0],
            rotate: [0, 90, 180],
          }}
          transition={{
            duration: obstacle.duration,
            repeat: Infinity,
            delay: obstacle.delay,
            ease: "linear",
          }}
          className="absolute top-0 h-12 w-12 border-2 border-fuchsia-400 bg-fuchsia-500/15 shadow-[0_0_35px_rgba(217,70,239,0.65)] sm:h-16 sm:w-16"
          style={{ left: obstacle.left }}
        />
      ))}

      {/* Central energy core */}
      <motion.div
        animate={{
          y: [0, -20, 0],
          rotate: [0, 180, 360],
          scale: [1, 1.1, 1],
        }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-1/2 top-[38%] flex h-32 w-32 -translate-x-1/2 items-center justify-center rounded-[30px] border border-cyan-300/60 bg-cyan-400/10 shadow-[0_0_100px_rgba(34,211,238,0.3)] backdrop-blur-sm sm:h-48 sm:w-48"
      >
        <div className="absolute inset-3 rounded-[24px] border border-cyan-200/30" />
        <Zap
          size={65}
          className="text-cyan-300 drop-shadow-[0_0_25px_#22D3EE]"
        />
      </motion.div>

      {/* Speed streaks */}
      {Array.from({ length: 24 }).map((_, index) => (
        <motion.div
          key={index}
          initial={{ x: "-20vw", opacity: 0 }}
          animate={{ x: "120vw", opacity: [0, 0.9, 0] }}
          transition={{
            duration: 1.3 + (index % 4) * 0.35,
            repeat: Infinity,
            delay: index * 0.22,
            ease: "linear",
          }}
          className="absolute h-[2px] w-24 bg-gradient-to-r from-transparent via-cyan-300 to-transparent shadow-[0_0_12px_#22D3EE]"
          style={{ top: `${(index * 13) % 100}%` }}
        />
      ))}

      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" />
    </div>
  );
};

/* -----------------------------------------
   05. TEAMFLOW — CONNECTED WORKFLOW WORLD
----------------------------------------- */

const TeamFlowPreview = () => {
  const nodes = [
    { x: "12%", y: "24%" },
    { x: "36%", y: "12%" },
    { x: "70%", y: "20%" },
    { x: "22%", y: "67%" },
    { x: "57%", y: "73%" },
    { x: "88%", y: "58%" },
  ];

  const tasks = [
    { title: "Design system", tag: "DESIGN", color: "bg-violet-400" },
    { title: "Development", tag: "IN PROGRESS", color: "bg-blue-400" },
    { title: "Product launch", tag: "UP NEXT", color: "bg-cyan-400" },
  ];

  return (
    <div className="absolute inset-0 overflow-hidden bg-[#080B19]">
      {/* SaaS atmosphere */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_55%_42%,rgba(100,70,210,0.25),transparent_55%)]" />

      <motion.div
        animate={{ x: [-80, 100, -80], y: [0, 60, 0] }}
        transition={floatTransition(14)}
        className="absolute -left-32 top-[-10%] h-[650px] w-[650px] rounded-full bg-violet-700/25 blur-[140px]"
      />

      <motion.div
        animate={{ x: [80, -100, 80], y: [0, -50, 0] }}
        transition={floatTransition(16)}
        className="absolute -right-40 bottom-[-15%] h-[650px] w-[650px] rounded-full bg-blue-600/25 blur-[140px]"
      />

      {/* Tech grid */}
      <div
        className="absolute inset-0 opacity-[0.09]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(167,139,250,.5) 1px,transparent 1px),linear-gradient(90deg,rgba(167,139,250,.5) 1px,transparent 1px)",
          backgroundSize: "75px 75px",
        }}
      />

      {/* Workflow connections */}
      <svg
        className="absolute inset-0 h-full w-full opacity-60"
        viewBox="0 0 1000 700"
        preserveAspectRatio="none"
      >
        <motion.path
          d="M120 160 L360 85 L700 140 L880 410 L570 520 L220 470 Z"
          fill="none"
          stroke="#A78BFA"
          strokeWidth="2"
          strokeDasharray="9 12"
          animate={{ strokeDashoffset: [0, -150] }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        />

        <motion.path
          d="M120 160 L220 470 L570 520 L700 140 M360 85 L570 520 M700 140 L220 470"
          fill="none"
          stroke="#38BDF8"
          strokeWidth="1.5"
          strokeDasharray="5 15"
          animate={{ strokeDashoffset: [0, 150] }}
          transition={{ duration: 11, repeat: Infinity, ease: "linear" }}
        />

        <motion.circle
          r="7"
          fill="#C4B5FD"
          animate={{ cx: [120, 360, 700, 880, 570, 220, 120], cy: [160, 85, 140, 410, 520, 470, 160] }}
          transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
          style={{ filter: "drop-shadow(0 0 10px #A78BFA)" }}
        />
      </svg>

      {/* Network nodes */}
      {nodes.map((node, index) => (
        <motion.div
          key={index}
          animate={{
            scale: [1, 1.7, 1],
            opacity: [0.3, 1, 0.3],
            boxShadow: [
              "0 0 10px rgba(167,139,250,0.2)",
              "0 0 35px rgba(167,139,250,0.9)",
              "0 0 10px rgba(167,139,250,0.2)",
            ],
          }}
          transition={floatTransition(3 + index, index * 0.5)}
          className="absolute h-3 w-3 rounded-full bg-violet-300"
          style={{ left: node.x, top: node.y }}
        />
      ))}

      {/* Main workflow board */}
      <motion.div
        animate={{ y: [0, -18, 0], rotate: [-2, 0, -2] }}
        transition={floatTransition(8)}
        className="absolute right-[9%] top-[14%] hidden w-[340px] rounded-2xl border border-violet-300/20 bg-[#11152B]/85 p-5 shadow-[0_25px_90px_rgba(100,70,210,0.2)] backdrop-blur-xl md:block"
      >
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-500/25">
              <Layers3 size={18} className="text-violet-300" />
            </div>
            <div>
              <p className="text-xs font-semibold text-white">Workspace</p>
              <p className="mt-1 text-[9px] text-white/40">Product team</p>
            </div>
          </div>
          <Bell size={16} className="text-white/45" />
        </div>

        <div className="mt-5 flex items-center justify-between">
          <p className="text-[10px] tracking-widest text-white/50">
            ACTIVE PROJECTS
          </p>
          <span className="text-xs font-bold text-violet-300">08</span>
        </div>

        <div className="mt-3 space-y-3">
          {tasks.map((task, index) => (
            <motion.div
              key={task.title}
              animate={{ x: [0, index % 2 === 0 ? 5 : -5, 0] }}
              transition={floatTransition(5 + index)}
              className="rounded-xl border border-white/10 bg-white/[0.035] p-3"
            >
              <div className="flex items-center gap-2">
                <span className={`h-2 w-2 rounded-full ${task.color}`} />
                <span className="text-[10px] font-medium text-white/85">
                  {task.title}
                </span>
                <ArrowUpRight size={12} className="ml-auto text-white/35" />
              </div>
              <p className="mt-2 pl-4 text-[8px] tracking-widest text-white/35">
                {task.tag}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Team collaboration card */}
      <motion.div
        animate={{ y: [0, 20, 0], rotate: [3, 0, 3] }}
        transition={floatTransition(9)}
        className="absolute bottom-[13%] right-[34%] hidden w-56 rounded-2xl border border-blue-300/20 bg-[#101C32]/85 p-4 shadow-[0_20px_80px_rgba(56,189,248,0.12)] backdrop-blur-xl lg:block"
      >
        <div className="flex items-center gap-2">
          <Users size={17} className="text-blue-300" />
          <span className="text-xs font-semibold text-white">Team members</span>
        </div>
        <div className="mt-4 flex -space-x-2">
          {["bg-violet-400", "bg-blue-400", "bg-cyan-400", "bg-indigo-400"].map(
            (color, index) => (
              <div
                key={index}
                className={`h-9 w-9 rounded-full border-2 border-[#101C32] ${color}`}
              />
            )
          )}
        </div>
        <div className="mt-4 flex items-center gap-2 text-[9px] text-green-300">
          <CheckCircle2 size={13} />
          Team synced
        </div>
      </motion.div>

      {/* Floating progress panel */}
      <motion.div
        animate={{ y: [0, -12, 0], rotate: [2, -1, 2] }}
        transition={floatTransition(7, 1)}
        className="absolute left-[12%] top-[35%] hidden w-52 rounded-xl border border-white/10 bg-[#11152B]/80 p-4 backdrop-blur-xl sm:block"
      >
        <div className="flex items-center gap-2">
          <Activity size={15} className="text-cyan-300" />
          <span className="text-[10px] text-white/75">Project progress</span>
        </div>
        <p className="mt-4 text-3xl font-bold text-white">78%</p>
        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">
          <motion.div
            animate={{ width: ["25%", "78%", "60%", "78%"] }}
            transition={floatTransition(6)}
            className="h-full rounded-full bg-gradient-to-r from-violet-500 to-cyan-300"
          />
        </div>
      </motion.div>

      {/* Ambient particles */}
      {Array.from({ length: 20 }).map((_, index) => (
        <motion.div
          key={index}
          animate={{
            y: [0, -65, 0],
            opacity: [0.1, 0.75, 0.1],
            scale: [0.8, 1.4, 0.8],
          }}
          transition={floatTransition(5 + (index % 5), index * 0.3)}
          className="absolute h-1.5 w-1.5 rounded-full bg-violet-200"
          style={{
            left: `${(index * 17) % 100}%`,
            top: `${(index * 21) % 100}%`,
          }}
        />
      ))}

      <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/20" />
    </div>
  );
};

/* -----------------------------------------
   MAIN PROJECT BACKGROUND
----------------------------------------- */

const DESKTOP_QUERY = "(min-width: 640px)";

const ProjectPreview = ({ type }) => {
  // Only ONE version (desktop or mobile) is rendered, so the hidden one
  // is not running its animations in the background.
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window === "undefined"
      ? true
      : window.matchMedia(DESKTOP_QUERY).matches
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia(DESKTOP_QUERY);

    const update = () => {
      setIsDesktop(mediaQuery.matches);
    };

    update();
    mediaQuery.addEventListener("change", update);

    return () => {
      mediaQuery.removeEventListener("change", update);
    };
  }, []);

  const previews = {
    finance: FinancePreview,
    boutique: BoutiquePreview,
    movie: MoviePreview,
    runner: RunnerPreview,
    teamflow: TeamFlowPreview,
  };

  const PreviewComponent = previews[type];

  return (
    <div className="absolute inset-0 h-full w-full overflow-hidden">
      {isDesktop ? (
        /* Desktop / tablet backgrounds */
        <div className="absolute inset-0">
          {PreviewComponent ? (
            <PreviewComponent />
          ) : (
            <div className="absolute inset-0 bg-[#080808]" />
          )}
        </div>
      ) : (
        /* Mobile-only backgrounds */
        <div className="absolute inset-0">
          <MobileProjectPreview type={type} />
        </div>
      )}
    </div>
  );
};

export default ProjectPreview;