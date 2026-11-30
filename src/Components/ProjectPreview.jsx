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
  Users,
  Wallet,
  Zap,
} from "lucide-react";

const PreviewStyles = () => (
  <style>{`
    @keyframes ppFloat {
      0%, 100% { transform: translate3d(0, 0, 0); }
      50% { transform: translate3d(0, -12px, 0); }
    }
    @keyframes ppSpin {
      to { transform: rotate(360deg); }
    }
    @keyframes ppStrip {
      to { transform: translate3d(-50%, 0, 0); }
    }
    .pp-float {
      animation: ppFloat 7s ease-in-out infinite;
      will-change: transform;
    }
    .pp-float-slow {
      animation: ppFloat 10s ease-in-out infinite reverse;
      will-change: transform;
    }
    .pp-spin {
      animation: ppSpin 40s linear infinite;
      will-change: transform;
    }
    .pp-strip {
      animation: ppStrip 26s linear infinite;
      will-change: transform;
    }
    @media (prefers-reduced-motion: reduce) {
      .pp-float, .pp-float-slow, .pp-spin, .pp-strip {
        animation: none;
      }
    }
  `}</style>
);

/* 01. SPENDLY */
const FinancePreview = () => {
  const bars = [38, 55, 44, 72, 50, 88, 64, 96, 59, 78, 48, 100];

  return (
    <div className="absolute inset-0 overflow-hidden bg-[#08090D]">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 75% 60% at 75% 38%, rgba(227,38,54,0.22), transparent 62%)",
        }}
      />

      <div
        className="pointer-events-none absolute inset-0 opacity-[0.09]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.22) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.22) 1px,transparent 1px)",
          backgroundSize: "65px 65px",
        }}
      />

      <div className="pp-spin pointer-events-none absolute right-[-6%] top-[6%] hidden h-[560px] w-[560px] rounded-full border border-red-400/20 lg:block">
        <div className="absolute left-[13%] top-[13%] h-4 w-4 rounded-full bg-red-400" />
      </div>

      <div className="pp-float pointer-events-none absolute right-[18%] top-[18%] hidden h-[200px] w-[200px] items-center justify-center rounded-full border-[6px] border-[#ff7777]/40 bg-gradient-to-br from-[#ff7777] via-[#9e1726] to-[#35070d] shadow-[0_18px_45px_rgba(0,0,0,0.55)] lg:flex">
        <span className="text-7xl font-black text-white">$</span>
      </div>

      <div className="pp-float-slow pointer-events-none absolute right-[8%] top-[18%] hidden w-56 rounded-2xl border border-white/15 bg-[#171014]/90 p-5 sm:block">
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
          <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-red-700 to-red-400" />
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-[10%] right-[5%] flex h-[30%] w-[42%] items-end gap-2 opacity-65 sm:gap-3.5">
        {bars.map((height, index) => (
          <div
            key={index}
            style={{ height: `${height}%` }}
            className="w-full rounded-t-md bg-gradient-to-t from-red-950 via-red-700 to-red-300"
          />
        ))}
      </div>

      <div className="pointer-events-none absolute right-[35%] top-[53%] hidden rounded-xl border border-white/10 bg-[#171014]/90 p-4 md:block">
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
      </div>
    </div>
  );
};

/* 02. BOUTIQUE */
const BoutiquePreview = () => {
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#17100E]">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 75% 60% at 58% 40%, rgba(190,145,105,0.22), transparent 65%)",
        }}
      />

      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(235,205,175,.35) 1px,transparent 1px),linear-gradient(90deg,rgba(235,205,175,.35) 1px,transparent 1px)",
          backgroundSize: "85px 85px",
        }}
      />

      <div className="pp-float-slow pointer-events-none absolute -right-[12%] -top-[35%] h-[160%] w-[44%] -rotate-6 rounded-[48%] border border-[#F4D8B7]/25 bg-gradient-to-br from-[#F2D5B6]/20 via-[#A8795C]/10 to-transparent" />

      <div className="pp-spin pointer-events-none absolute right-[8%] top-[8%] hidden h-[460px] w-[460px] rounded-full border border-[#D8B18E]/25 sm:block">
        <div className="absolute left-[15%] top-[12%] h-3 w-3 rounded-full bg-[#E6C49F]" />
      </div>

      <div className="pp-float pointer-events-none absolute right-[16%] top-[13%] hidden h-[340px] w-[220px] -rotate-3 border border-[#E5C6A7]/45 bg-gradient-to-b from-[#C49A79]/35 via-[#5E4035]/55 to-[#1A100D] p-3 shadow-[0_20px_50px_rgba(0,0,0,0.5)] sm:block">
        <div className="relative h-full overflow-hidden border border-[#E5C6A7]/25">
          <div className="absolute left-1/2 top-[15%] h-[70%] w-[54%] -translate-x-1/2 rounded-t-[45%] rounded-b-[20%] border border-[#F0D6BA]/45 bg-gradient-to-b from-[#E5C4A4]/75 via-[#986A55] to-[#33201B]" />
          <div className="absolute bottom-4 left-0 right-0 text-center text-[9px] tracking-[0.35em] text-[#F0D9C1]/80">
            ATELIER / 026
          </div>
        </div>
      </div>

      <div className="pp-float-slow pointer-events-none absolute right-[38%] bottom-[12%] hidden h-[200px] w-[140px] rotate-3 border border-white/20 bg-gradient-to-br from-[#D9B28D]/25 to-[#5C352D]/45 p-2 lg:block">
        <div className="h-full border border-white/20 bg-gradient-to-b from-[#E8C6A4]/20 to-transparent" />
      </div>
    </div>
  );
};

/* 03. MOVIEVERSE */
const MoviePreview = () => {
  const frames = [
    { left: "57%", top: "13%", rotate: "-rotate-12", cls: "pp-float" },
    { left: "76%", top: "39%", rotate: "rotate-6", cls: "pp-float-slow" },
    { left: "58%", top: "56%", rotate: "rotate-6", cls: "pp-float" },
  ];

  return (
    <div className="absolute inset-0 overflow-hidden bg-[#070609]">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 75% 60% at 75% 42%, rgba(125,18,38,0.28), transparent 65%)",
        }}
      />

      <div className="pp-spin pointer-events-none absolute right-[15%] top-[15%] hidden h-[390px] w-[390px] items-center justify-center rounded-full border-[14px] border-[#9B263D]/65 bg-gradient-to-br from-[#3D101B] to-[#09070A] lg:flex">
        <div className="absolute inset-7 rounded-full border border-red-200/20" />
        <div className="absolute inset-[42%] rounded-full border-[10px] border-[#9B263D] bg-[#09070A]" />
        {[0, 72, 144, 216, 288].map((angle) => (
          <div
            key={angle}
            className="absolute h-[68px] w-[68px] rounded-full border-[7px] border-[#7D2636] bg-[#09070A]"
            style={{
              transform: `rotate(${angle}deg) translateY(-112px)`,
            }}
          />
        ))}
      </div>

      {frames.map((frame, index) => (
        <div
          key={index}
          style={{ left: frame.left, top: frame.top }}
          className={`${frame.cls} ${frame.rotate} pointer-events-none absolute hidden h-52 w-36 overflow-hidden rounded-md border border-red-200/25 bg-gradient-to-br from-red-950 via-[#29121D] to-black opacity-65 sm:block`}
        >
          <div className="absolute inset-3 border border-white/10" />
          <Film className="absolute bottom-4 left-4 text-white/45" size={18} />
          <span className="absolute bottom-4 right-4 text-[7px] tracking-[0.2em] text-white/40">
            FRAME 0{index + 1}
          </span>
        </div>
      ))}

      <div className="pp-strip pointer-events-none absolute bottom-[10%] flex gap-3 opacity-25">
        {Array.from({ length: 14 }).map((_, index) => (
          <div
            key={index}
            className="relative h-22 w-36 shrink-0 border-y-4 border-dashed border-white/40 bg-gradient-to-br from-red-900/80 via-[#34101B] to-black"
          >
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
              <Play size={16} className="text-white/50" />
            </div>
          </div>
        ))}
      </div>

      <div className="pp-float pointer-events-none absolute right-[9%] top-[12%] hidden rounded-2xl border border-white/10 bg-[#120d12]/90 p-4 md:block">
        <div className="flex items-center gap-3">
          <Clapperboard className="text-red-400" size={22} />
          <div>
            <p className="text-xs font-semibold text-white">NOW SHOWING</p>
            <p className="mt-1 text-[8px] tracking-widest text-white/40">
              CINEMA EXPERIENCE
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

/* 04. NEON RUNNER */
const RunnerPreview = () => {
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#050511]">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 75% 60% at 55% 42%, rgba(99,40,220,0.24), transparent 65%)",
        }}
      />

      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        {[0.92, 0.72, 0.52, 0.34].map((scale, i) => (
          <div
            key={i}
            style={{ width: `${scale * 68}%`, height: `${scale * 86}%` }}
            className="absolute rounded-[50%] border border-cyan-400/35"
          />
        ))}
      </div>

      <div
        className="pointer-events-none absolute bottom-[-20%] left-[-30%] h-[75%] w-[160%] opacity-45"
        style={{
          backgroundImage:
            "linear-gradient(rgba(34,211,238,0.45) 1px,transparent 1px),linear-gradient(90deg,rgba(34,211,238,0.4) 1px,transparent 1px)",
          backgroundSize: "65px 65px",
          transform: "perspective(420px) rotateX(62deg)",
          transformOrigin: "top center",
        }}
      />

      <div className="pp-float pointer-events-none absolute left-1/2 top-[38%] flex h-32 w-32 -translate-x-1/2 items-center justify-center rounded-[30px] border border-cyan-300/60 bg-cyan-400/10 sm:h-44 sm:w-44">
        <Zap size={58} className="text-cyan-300" />
      </div>
    </div>
  );
};

/* 05. TEAMFLOW */
const TeamFlowPreview = () => {
  const tasks = [
    { title: "Design system", tag: "DESIGN", color: "bg-violet-400" },
    { title: "Development", tag: "IN PROGRESS", color: "bg-blue-400" },
    { title: "Product launch", tag: "UP NEXT", color: "bg-cyan-400" },
  ];

  return (
    <div className="absolute inset-0 overflow-hidden bg-[#080B19]">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 75% 60% at 58% 42%, rgba(100,70,210,0.24), transparent 65%)",
        }}
      />

      <div
        className="pointer-events-none absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(167,139,250,.5) 1px,transparent 1px),linear-gradient(90deg,rgba(167,139,250,.5) 1px,transparent 1px)",
          backgroundSize: "75px 75px",
        }}
      />

      <div className="pp-float pointer-events-none absolute right-[9%] top-[14%] hidden w-[340px] rounded-2xl border border-violet-300/20 bg-[#11152B]/90 p-5 md:block">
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
          {tasks.map((task) => (
            <div
              key={task.title}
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
            </div>
          ))}
        </div>
      </div>

      <div className="pp-float-slow pointer-events-none absolute bottom-[13%] right-[34%] hidden w-56 rounded-2xl border border-blue-300/20 bg-[#101C32]/90 p-4 lg:block">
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
      </div>

      <div className="pp-float pointer-events-none absolute left-[12%] top-[35%] hidden w-52 rounded-xl border border-white/10 bg-[#11152B]/90 p-4 sm:block">
        <div className="flex items-center gap-2">
          <Activity size={15} className="text-cyan-300" />
          <span className="text-[10px] text-white/75">Project progress</span>
        </div>
        <p className="mt-4 text-3xl font-bold text-white">78%</p>
        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">
          <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-violet-500 to-cyan-300" />
        </div>
      </div>
    </div>
  );
};

/* MAIN PROJECT BACKGROUND */
const DESKTOP_QUERY = "(min-width: 640px)";

const ProjectPreview = ({ type }) => {
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window === "undefined"
      ? true
      : window.matchMedia(DESKTOP_QUERY).matches
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia(DESKTOP_QUERY);
    const update = () => setIsDesktop(mediaQuery.matches);
    update();
    mediaQuery.addEventListener("change", update);
    return () => mediaQuery.removeEventListener("change", update);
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
      <PreviewStyles />
      {isDesktop ? (
        <div className="absolute inset-0">
          {PreviewComponent ? (
            <PreviewComponent />
          ) : (
            <div className="absolute inset-0 bg-[#080808]" />
          )}
        </div>
      ) : (
        <div className="absolute inset-0">
          <MobileProjectPreview type={type} />
        </div>
      )}
    </div>
  );
};

export default ProjectPreview;