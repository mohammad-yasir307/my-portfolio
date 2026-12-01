import { motion } from "motion/react";
import {
  Activity,
  CheckCircle2,
  Clapperboard,
  Film,
  Layers3,
  Play,
  Wallet,
  Zap,
} from "lucide-react";

const float = (duration = 6, delay = 0) => ({
  duration,
  delay,
  repeat: Infinity,
  ease: "easeInOut",
});

const FinanceMobile = () => {
  const bars = [35, 55, 42, 78, 52, 95, 65, 85];

  return (
    <div className="absolute inset-0 overflow-hidden bg-[#08090D]">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_35%,rgba(227,38,54,0.3),transparent_65%)]" />

      <div className="pointer-events-none absolute -right-24 top-[8%] h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(220,38,38,0.26),transparent_70%)]" />
      <div className="pointer-events-none absolute -left-28 top-[28%] h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(194,65,12,0.22),transparent_70%)]" />

      <div
        className="absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.2) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.2) 1px,transparent 1px)",
          backgroundSize: "38px 38px",
        }}
      />

      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
        style={{ willChange: "transform" }}
        className="absolute right-[-25%] top-[13%] h-64 w-64 rounded-full border border-red-400/35"
      >
        <div className="absolute left-[12%] top-[15%] h-3 w-3 rounded-full bg-red-300" />
        <div className="absolute bottom-[12%] right-[15%] h-2 w-2 rounded-full bg-orange-300" />
      </motion.div>

      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 32, repeat: Infinity, ease: "linear" }}
        style={{ willChange: "transform" }}
        className="absolute right-[-12%] top-[21%] h-48 w-48 rounded-full border border-dashed border-red-300/25"
      />

      <motion.div
        animate={{
          y: [0, -10, 0],
          rotateY: [0, 180, 360],
          rotateZ: [-6, 6, -6],
        }}
        transition={float(9)}
        style={{ transformStyle: "preserve-3d", willChange: "transform" }}
        className="absolute right-[17%] top-[22%] flex h-24 w-24 items-center justify-center rounded-full border-[5px] border-red-300/60 bg-gradient-to-br from-red-400 via-red-800 to-[#25050A]"
      >
        <div className="absolute inset-2 rounded-full border border-white/30" />
        <span className="text-5xl font-black text-white">$</span>
      </motion.div>

      <motion.div
        animate={{ y: [0, -8, 0], rotate: [-1.5, 1, -1.5] }}
        transition={float(5)}
        style={{ willChange: "transform" }}
        className="absolute left-[7%] top-[19%] w-36 rounded-xl border border-white/15 bg-[#171014]/95 p-3 shadow-[0_14px_32px_rgba(0,0,0,0.45)]"
      >
        <div className="flex items-center justify-between">
          <Wallet size={15} className="text-red-400" />
          <span className="text-[8px] text-green-400">+18.6%</span>
        </div>
        <p className="mt-3 text-[8px] tracking-widest text-white/45">
          TOTAL BALANCE
        </p>
        <p className="mt-1 text-lg font-bold text-white">$24,850</p>
        <div className="mt-3 h-1 overflow-hidden rounded-full bg-white/10">
          <motion.div
            animate={{ scaleX: [0.35, 0.88, 0.58, 0.88] }}
            transition={float(4)}
            style={{ transformOrigin: "left center", willChange: "transform" }}
            className="h-full w-full rounded-full bg-gradient-to-r from-red-700 to-red-300"
          />
        </div>
      </motion.div>

      <div className="absolute bottom-[30%] right-[7%] flex h-24 w-[48%] items-end gap-1.5 opacity-80">
        {bars.map((height, index) => (
          <motion.div
            key={index}
            animate={{
              scaleY: [0.55, 1, 0.72],
              opacity: [0.5, 1, 0.65],
            }}
            transition={float(2.5 + index * 0.2, index * 0.12)}
            style={{
              height: `${height}%`,
              transformOrigin: "bottom center",
              willChange: "transform",
            }}
            className="relative w-full rounded-t-sm bg-gradient-to-t from-red-950 via-red-700 to-red-300"
          />
        ))}
      </div>

      {["$", "₹", "€", "¥"].map((symbol, index) => (
        <span
          key={symbol}
          className="pointer-events-none absolute text-3xl font-black text-red-300/20"
          style={{
            left: `${8 + index * 24}%`,
            top: `${40 + (index % 2) * 15}%`,
          }}
        >
          {symbol}
        </span>
      ))}
    </div>
  );
};

const BoutiqueMobile = () => {
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#17100E]">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_35%,rgba(211,166,126,0.3),transparent_65%)]" />

      <div className="pointer-events-none absolute -left-24 top-[10%] h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(201,154,112,0.24),transparent_70%)]" />
      <div className="pointer-events-none absolute -right-24 top-[30%] h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(139,81,67,0.28),transparent_70%)]" />

      <div
        className="absolute inset-0 opacity-[0.09]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(235,205,175,.4) 1px,transparent 1px),linear-gradient(90deg,rgba(235,205,175,.4) 1px,transparent 1px)",
          backgroundSize: "42px 42px",
        }}
      />

      <motion.div
        animate={{
          x: ["-6%", "6%", "-6%"],
          rotate: [-10, -4, -10],
        }}
        transition={float(9)}
        style={{ willChange: "transform" }}
        className="absolute -right-[22%] -top-[8%] h-[90%] w-[65%] rounded-[45%] border border-[#F4D8B7]/35 bg-gradient-to-br from-[#F2D5B6]/30 via-[#A8795C]/12 to-transparent"
      />

      <motion.div
        animate={{
          x: ["6%", "-6%", "6%"],
          rotate: [10, 5, 10],
        }}
        transition={float(11)}
        style={{ willChange: "transform" }}
        className="absolute -left-[35%] top-[12%] h-[80%] w-[70%] rounded-[50%] border border-[#E6C4A5]/30 bg-gradient-to-tr from-[#9B6751]/30 via-[#E9C9A8]/12 to-transparent"
      />

      <motion.div
        animate={{ y: [0, -10, 0], rotate: [-3, 2, -3] }}
        transition={float(7)}
        style={{ willChange: "transform" }}
        className="absolute right-[12%] top-[17%] h-64 w-40 border border-[#E5C6A7]/60 bg-gradient-to-b from-[#C49A79]/45 via-[#5E4035]/70 to-[#1A100D] p-2 shadow-[0_16px_36px_rgba(0,0,0,0.5)]"
      >
        <div className="relative h-full overflow-hidden border border-[#E5C6A7]/30">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_35%,rgba(255,222,185,0.55),transparent_55%)]" />

          <motion.div
            animate={{ y: [0, -8, 0], rotate: [-2.5, 2.5, -2.5] }}
            transition={float(6)}
            style={{ willChange: "transform" }}
            className="absolute left-1/2 top-[12%] h-[72%] w-[58%] -translate-x-1/2 rounded-t-[45%] rounded-b-[20%] border border-[#F0D6BA]/60 bg-gradient-to-b from-[#E5C4A4] via-[#986A55] to-[#33201B]"
          />

          <span className="absolute bottom-3 left-0 right-0 text-center text-[8px] tracking-[0.3em] text-[#F0D9C1]/80">
            ATELIER / 026
          </span>
        </div>
      </motion.div>

      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
        style={{ willChange: "transform" }}
        className="absolute left-[-18%] top-[25%] h-48 w-48 rounded-full border border-[#D8B18E]/35"
      >
        <div className="absolute left-[15%] top-[12%] h-2.5 w-2.5 rounded-full bg-[#E6C49F]" />
      </motion.div>

      {Array.from({ length: 8 }).map((_, index) => (
        <span
          key={index}
          className="pointer-events-none absolute h-1.5 w-1.5 rounded-full bg-[#F1D4B5]/45"
          style={{
            left: `${10 + ((index * 23) % 82)}%`,
            top: `${14 + ((index * 29) % 72)}%`,
          }}
        />
      ))}
    </div>
  );
};

const MovieMobile = () => {
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#070609]">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_35%,rgba(150,20,50,0.35),transparent_65%)]" />

      <div className="pointer-events-none absolute -right-24 top-[8%] h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(153,27,27,0.28),transparent_70%)]" />

      <motion.div
        animate={{ rotate: [-14, 14, -14] }}
        transition={float(10)}
        style={{
          clipPath: "polygon(35% 0,65% 0,100% 100%,0 100%)",
          willChange: "transform",
        }}
        className="pointer-events-none absolute -top-[30%] left-[25%] h-[120%] w-[45%] origin-top bg-gradient-to-b from-red-100/20 via-red-500/10 to-transparent opacity-60"
      />

      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        style={{ willChange: "transform" }}
        className="absolute right-[-13%] top-[18%] flex h-60 w-60 items-center justify-center rounded-full border-[10px] border-[#9B263D]/80 bg-gradient-to-br from-[#3D101B] to-[#09070A] shadow-[0_0_45px_rgba(150,20,50,0.3)]"
      >
        <div className="absolute inset-5 rounded-full border border-red-200/25" />

        {[0, 72, 144, 216, 288].map((angle) => (
          <div
            key={angle}
            className="absolute h-10 w-10 rounded-full border-[5px] border-[#7D2636] bg-[#09070A]"
            style={{ transform: `rotate(${angle}deg) translateY(-75px)` }}
          />
        ))}

        <div className="h-12 w-12 rounded-full border-[7px] border-[#9B263D] bg-[#09070A]" />
      </motion.div>

      <motion.div
        animate={{ y: [0, -10, 0], rotate: [-4, 2, -4] }}
        transition={float(7)}
        style={{ willChange: "transform" }}
        className="absolute left-[8%] top-[20%] h-40 w-28 overflow-hidden rounded-md border border-red-200/30 bg-gradient-to-br from-red-950 via-[#29121D] to-black shadow-[0_12px_28px_rgba(0,0,0,0.5)]"
      >
        <div className="absolute inset-2 border border-white/15" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_35%,rgba(220,70,90,0.55),transparent_60%)]" />
        <Film className="absolute bottom-3 left-3 text-white/60" size={17} />
        <span className="absolute right-3 top-3 text-[7px] tracking-widest text-white/50">
          01
        </span>
      </motion.div>

      <motion.div
        animate={{ y: [0, 12, 0], rotate: [4, -2.5, 4] }}
        transition={float(8, 1)}
        style={{ willChange: "transform" }}
        className="absolute left-[28%] top-[43%] h-32 w-24 overflow-hidden rounded-md border border-red-200/25 bg-gradient-to-br from-red-900/80 to-black shadow-[0_12px_24px_rgba(0,0,0,0.45)]"
      >
        <div className="absolute inset-2 border border-white/15" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_35%,rgba(220,70,90,0.45),transparent_60%)]" />
        <Play className="absolute bottom-3 right-3 text-white/60" size={16} />
      </motion.div>

      <motion.div
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
        style={{ willChange: "transform" }}
        className="absolute bottom-[29%] flex gap-2 opacity-45"
      >
        {Array.from({ length: 12 }).map((_, index) => (
          <div
            key={index}
            className="relative h-14 w-24 shrink-0 border-y-4 border-dashed border-white/40 bg-gradient-to-br from-red-900/80 to-black"
          >
            <div className="absolute inset-2 border border-white/20" />
          </div>
        ))}
      </motion.div>

      <motion.div
        animate={{ y: [0, -8, 0], rotate: [-1.5, 1, -1.5] }}
        transition={float(6)}
        style={{ willChange: "transform" }}
        className="absolute right-[8%] top-[48%] flex items-center gap-2 rounded-xl border border-white/10 bg-[#0d0a0f]/95 p-3"
      >
        <Clapperboard size={19} className="text-red-400" />
        <div>
          <p className="text-[9px] font-bold text-white">NOW SHOWING</p>
          <p className="mt-1 text-[7px] tracking-widest text-white/45">
            CINEMA EXPERIENCE
          </p>
        </div>
      </motion.div>
    </div>
  );
};

const RunnerMobile = () => {
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#050511]">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_35%,rgba(99,40,220,0.3),transparent_65%)]" />

      <div className="pointer-events-none absolute left-[15%] top-[10%] h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(126,34,206,0.28),transparent_70%)]" />
      <div className="pointer-events-none absolute right-[-25%] top-[25%] h-60 w-60 rounded-full bg-[radial-gradient(circle,rgba(6,182,212,0.22),transparent_70%)]" />

      <div className="absolute inset-0 flex items-center justify-center">
        {[0, 1, 2].map((item) => (
          <motion.div
            key={item}
            animate={{
              scale: [0.35 + item * 0.2, 1.05, 0.35 + item * 0.2],
              opacity: [0.15, 0.6, 0.15],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "linear",
              delay: item * 0.9,
            }}
            style={{ willChange: "transform, opacity" }}
            className="absolute h-[48%] w-[68%] rounded-[50%] border-2 border-cyan-300/60"
          />
        ))}
      </div>

      <div className="absolute bottom-[13%] left-[-45%] h-[55%] w-[190%] overflow-hidden">
        <motion.div
          animate={{ y: ["-25%", "0%"] }}
          transition={{ duration: 1.3, repeat: Infinity, ease: "linear" }}
          style={{
            backgroundImage:
              "linear-gradient(rgba(34,211,238,0.65) 1px,transparent 1px),linear-gradient(90deg,rgba(34,211,238,0.55) 1px,transparent 1px)",
            backgroundSize: "38px 38px",
            transform: "perspective(300px) rotateX(62deg)",
            transformOrigin: "top center",
            maskImage: "linear-gradient(to bottom,transparent,black 25%,black)",
            willChange: "transform",
          }}
          className="absolute inset-0"
        />
      </div>

      <div className="pointer-events-none absolute bottom-[8%] left-[8%] h-[55%] w-[2px] rotate-[18deg] bg-cyan-300/75" />
      <div className="pointer-events-none absolute bottom-[8%] right-[8%] h-[55%] w-[2px] -rotate-[18deg] bg-fuchsia-400/75" />

      <motion.div
        animate={{
          y: [0, -10, 0],
          rotate: [0, 180, 360],
          scale: [1, 1.08, 1],
        }}
        transition={float(7)}
        style={{ willChange: "transform" }}
        className="absolute left-1/2 top-[28%] flex h-24 w-24 -translate-x-1/2 items-center justify-center rounded-[25px] border border-cyan-300/70 bg-cyan-400/15"
      >
        <div className="absolute inset-2 rounded-[18px] border border-cyan-200/30" />
        <Zap size={43} className="text-cyan-300" />
      </motion.div>

      {[0, 1, 2, 3].map((item) => (
        <motion.div
          key={item}
          initial={{ y: "-10vh", opacity: 0 }}
          animate={{
            y: "75vh",
            scale: [0.4, 1.1, 1.5],
            opacity: [0, 0.9, 0],
            rotate: [0, 90, 180],
          }}
          transition={{
            duration: 3.1 + (item % 2) * 0.6,
            repeat: Infinity,
            delay: item * 0.8,
            ease: "linear",
          }}
          style={{ left: `${14 + item * 22}%`, willChange: "transform, opacity" }}
          className="absolute top-0 h-8 w-8 border-2 border-fuchsia-400 bg-fuchsia-500/20"
        />
      ))}
    </div>
  );
};

const TeamFlowMobile = () => {
  const nodes = [
    { x: "12%", y: "22%" },
    { x: "48%", y: "13%" },
    { x: "85%", y: "26%" },
    { x: "20%", y: "60%" },
    { x: "58%", y: "72%" },
    { x: "88%", y: "61%" },
  ];

  return (
    <div className="absolute inset-0 overflow-hidden bg-[#080B19]">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_38%,rgba(100,70,210,0.3),transparent_65%)]" />

      <div className="pointer-events-none absolute -left-24 top-[10%] h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(109,40,217,0.28),transparent_70%)]" />
      <div className="pointer-events-none absolute -right-24 top-[28%] h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.26),transparent_70%)]" />

      <div
        className="absolute inset-0 opacity-[0.1]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(167,139,250,.5) 1px,transparent 1px),linear-gradient(90deg,rgba(167,139,250,.5) 1px,transparent 1px)",
          backgroundSize: "38px 38px",
        }}
      />

      <svg
        className="absolute inset-0 h-full w-full opacity-70"
        viewBox="0 0 360 650"
        preserveAspectRatio="none"
      >
        <motion.path
          d="M42 145 L173 85 L310 170 L215 465 L72 390 Z"
          fill="none"
          stroke="#A78BFA"
          strokeWidth="2"
          strokeDasharray="7 9"
          animate={{ strokeDashoffset: [0, -120] }}
          transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
        />

        <motion.path
          d="M42 145 L72 390 L215 465 L310 170 M173 85 L215 465"
          fill="none"
          stroke="#38BDF8"
          strokeWidth="1.5"
          strokeDasharray="5 10"
          animate={{ strokeDashoffset: [0, 120] }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        />

        <motion.circle
          r="5"
          fill="#C4B5FD"
          animate={{
            cx: [42, 173, 310, 215, 72, 42],
            cy: [145, 85, 170, 465, 390, 145],
          }}
          transition={{ duration: 9, repeat: Infinity, ease: "linear" }}
        />
      </svg>

      {nodes.map((node, index) => (
        <span
          key={index}
          className="pointer-events-none absolute h-2.5 w-2.5 rounded-full bg-violet-300/80"
          style={{ left: node.x, top: node.y }}
        />
      ))}

      <motion.div
        animate={{ y: [0, -8, 0], rotate: [-1.5, 1, -1.5] }}
        transition={float(6)}
        style={{ willChange: "transform" }}
        className="absolute right-[7%] top-[18%] w-48 rounded-xl border border-violet-300/25 bg-[#11152B]/95 p-3 shadow-[0_14px_34px_rgba(0,0,0,0.45)]"
      >
        <div className="flex items-center gap-2 border-b border-white/10 pb-3">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-violet-500/25">
            <Layers3 size={15} className="text-violet-300" />
          </div>
          <div>
            <p className="text-[10px] font-semibold text-white">Workspace</p>
            <p className="text-[7px] text-white/40">Product team</p>
          </div>
        </div>

        <p className="mb-2 mt-3 text-[8px] tracking-widest text-white/45">
          ACTIVE PROJECTS
        </p>

        {["Design system", "Development", "Product launch"].map((task, index) => (
          <div
            key={task}
            className="mb-2 flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] p-2"
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                index === 0
                  ? "bg-violet-400"
                  : index === 1
                    ? "bg-blue-400"
                    : "bg-cyan-400"
              }`}
            />
            <span className="text-[8px] text-white/80">{task}</span>
            <CheckCircle2 size={11} className="ml-auto text-green-300" />
          </div>
        ))}
      </motion.div>

      <motion.div
        animate={{ y: [0, 10, 0], rotate: [1.5, -1, 1.5] }}
        transition={float(7)}
        style={{ willChange: "transform" }}
        className="absolute bottom-[28%] left-[7%] w-36 rounded-xl border border-blue-300/20 bg-[#101C32]/95 p-3 shadow-[0_14px_28px_rgba(0,0,0,0.45)]"
      >
        <div className="flex items-center gap-2">
          <Activity size={14} className="text-cyan-300" />
          <span className="text-[9px] text-white/75">Project progress</span>
        </div>
        <p className="mt-3 text-2xl font-bold text-white">78%</p>
        <div className="mt-2 h-1 overflow-hidden rounded-full bg-white/10">
          <motion.div
            animate={{ scaleX: [0.3, 0.78, 0.55, 0.78] }}
            transition={float(5)}
            style={{ transformOrigin: "left center", willChange: "transform" }}
            className="h-full w-full rounded-full bg-gradient-to-r from-violet-500 to-cyan-300"
          />
        </div>
      </motion.div>

      <motion.div
        animate={{ y: [0, -7, 0] }}
        transition={float(5)}
        style={{ willChange: "transform" }}
        className="absolute bottom-[18%] right-[8%] flex items-center gap-2 rounded-full border border-green-300/20 bg-[#101C25]/95 px-3 py-2"
      >
        <CheckCircle2 size={13} className="text-green-300" />
        <span className="text-[8px] text-green-200">Team synced</span>
      </motion.div>
    </div>
  );
};

const mobilePreviews = {
  finance: FinanceMobile,
  boutique: BoutiqueMobile,
  movie: MovieMobile,
  runner: RunnerMobile,
  teamflow: TeamFlowMobile,
};

const MobileProjectPreview = ({ type }) => {
  const Preview = mobilePreviews[type];

  if (!Preview) {
    return <div className="absolute inset-0 bg-[#080808]" />;
  }

  return (
    <div className="absolute inset-0 h-full w-full overflow-hidden">
      <Preview />
    </div>
  );
};

export default MobileProjectPreview;