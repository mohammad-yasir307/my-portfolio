import { useEffect, useState } from "react";
import {
  X,
  ExternalLink,
  Plus,
  Check,
  Play,
  Copy,
  Zap,
  Flame,
  Compass,
  Code2,
  Dumbbell,
  MapPin,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";

const FinanceDemo = ({ accent }) => {
  const [balance, setBalance] = useState(24850);
  const [items, setItems] = useState([
    { id: 1, label: "Design Client Retainer", amount: 1200 },
    { id: 2, label: "Cloud & Domain Renewal", amount: -140 },
    { id: 3, label: "UI Kit Sale", amount: 320 },
  ]);
  const [note, setNote] = useState("");
  const [amt, setAmt] = useState("");

  const addEntry = (e) => {
    e.preventDefault();
    const num = Number(amt);
    if (!note.trim() || !num) return;
    setItems((prev) => [{ id: Date.now(), label: note.trim(), amount: num }, ...prev]);
    setBalance((b) => b + num);
    setNote("");
    setAmt("");
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4">
        <div>
          <p className="text-[10px] tracking-[0.2em] text-white/45">LIVE BALANCE</p>
          <p className="mt-1 text-2xl font-black text-white">
            ${balance.toLocaleString("en-US", { minimumFractionDigits: 2 })}
          </p>
        </div>
        <span
          className="rounded-full px-3 py-1 text-[10px] font-bold text-black"
          style={{ backgroundColor: accent }}
        >
          SPENDLY ENGINE
        </span>
      </div>

      <form onSubmit={addEntry} className="flex flex-wrap gap-2">
        <input
          type="text"
          placeholder="Entry note (e.g. Client Deposit)"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          className="min-w-[170px] flex-1 rounded-lg border border-white/15 bg-black/50 px-3 py-2 text-xs text-white outline-none focus:border-white/40"
        />
        <input
          type="number"
          placeholder="+500 / -50"
          value={amt}
          onChange={(e) => setAmt(e.target.value)}
          className="w-28 rounded-lg border border-white/15 bg-black/50 px-3 py-2 text-xs text-white outline-none focus:border-white/40"
        />
        <button
          type="submit"
          className="inline-flex items-center gap-1 rounded-lg px-3.5 py-2 text-xs font-bold text-black"
          style={{ backgroundColor: accent }}
        >
          <Plus size={14} /> Add
        </button>
      </form>

      <div className="max-h-40 space-y-2 overflow-y-auto pr-1">
        {items.map((it) => (
          <div
            key={it.id}
            className="flex items-center justify-between rounded-lg border border-white/10 bg-black/35 px-3.5 py-2.5 text-xs"
          >
            <span className="text-white/85">{it.label}</span>
            <span className={`font-bold ${it.amount >= 0 ? "text-emerald-400" : "text-red-400"}`}>
              {it.amount >= 0 ? `+$${it.amount}` : `-$${Math.abs(it.amount)}`}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

const BoutiqueDemo = ({ accent }) => {
  const looks = [
    { id: 1, name: "Obsidian Oversized Jacket", price: "$189", tag: "AUTUMN DROP" },
    { id: 2, name: "Sand Linen Relaxed Shirt", price: "$94", tag: "ATELIER" },
    { id: 3, name: "Structured Pleated Trouser", price: "$128", tag: "LIMITED" },
  ];
  const [bag, setBag] = useState([1]);

  const toggleBag = (id) => {
    setBag((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-xs text-white/60">
        <span>CURATED LOOKBOOK</span>
        <span className="font-bold text-white">Bag: {bag.length} item(s)</span>
      </div>
      <div className="grid gap-2.5 sm:grid-cols-3">
        {looks.map((item) => {
          const added = bag.includes(item.id);
          return (
            <div
              key={item.id}
              className="flex flex-col justify-between rounded-xl border border-white/10 bg-white/[0.03] p-3.5"
            >
              <div>
                <span className="text-[9px] tracking-[0.2em] text-white/45">{item.tag}</span>
                <p className="mt-1 text-xs font-bold text-white">{item.name}</p>
                <p className="mt-1 text-sm font-black" style={{ color: accent }}>
                  {item.price}
                </p>
              </div>
              <button
                type="button"
                onClick={() => toggleBag(item.id)}
                className="mt-3 w-full rounded-lg border border-white/15 py-1.5 text-[11px] font-semibold text-white transition hover:border-white/40"
              >
                {added ? "In Bag ✓" : "Add to Bag"}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const MovieDemo = ({ accent }) => {
  const movies = [
    { title: "Midnight Signal", genre: "Sci-Fi Thriller", rating: "8.9" },
    { title: "Paper Lanterns", genre: "Drama", rating: "8.4" },
    { title: "Velvet Horizon", genre: "Neo-Noir", rating: "9.1" },
  ];
  const [selected, setSelected] = useState(0);

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-[10px] tracking-[0.2em] text-white/45">FEATURED PICK</span>
            <p className="mt-1 text-lg font-black text-white">{movies[selected].title}</p>
            <p className="text-xs text-white/60">
              {movies[selected].genre} · ★ {movies[selected].rating}
            </p>
          </div>
          <span
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-black"
            style={{ backgroundColor: accent }}
          >
            <Play size={16} fill="currentColor" />
          </span>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {movies.map((m, i) => (
          <button
            key={m.title}
            type="button"
            onClick={() => setSelected(i)}
            className={`rounded-lg border p-2.5 text-left text-xs transition ${
              selected === i
                ? "border-white/50 bg-white/10 text-white"
                : "border-white/10 bg-black/30 text-white/60"
            }`}
          >
            <p className="truncate font-bold">{m.title}</p>
            <p className="mt-0.5 text-[10px] opacity-75">★ {m.rating}</p>
          </button>
        ))}
      </div>
    </div>
  );
};

const RunnerDemo = ({ accent }) => {
  const [score, setScore] = useState(1240);
  const [mode, setMode] = useState("Hyper");

  return (
    <div className="space-y-4 rounded-xl border border-white/10 bg-white/[0.03] p-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[10px] tracking-[0.2em] text-white/45">RUN SCORE</p>
          <p className="mt-1 text-2xl font-black text-white">{score.toLocaleString()} PTS</p>
        </div>
        <span className="rounded-full border border-white/15 px-3 py-1 text-[10px] font-bold text-white/80">
          MODE: {mode.toUpperCase()}
        </span>
      </div>
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setScore((s) => s + (mode === "Hyper" ? 250 : 120))}
          className="inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-bold text-black"
          style={{ backgroundColor: accent }}
        >
          <Zap size={14} /> Boost Score
        </button>
        {["Cruise", "Hyper"].map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => setMode(m)}
            className={`rounded-lg border px-3 py-2 text-xs font-semibold ${
              mode === m ? "border-white/50 bg-white/15 text-white" : "border-white/10 text-white/60"
            }`}
          >
            {m}
          </button>
        ))}
      </div>
    </div>
  );
};

const TeamFlowDemo = ({ accent }) => {
  const [tasks, setTasks] = useState([
    { id: 1, title: "Auth & Session Flow", status: "Done" },
    { id: 2, title: "Realtime Board Sync", status: "In Progress" },
    { id: 3, title: "Performance Audit", status: "Todo" },
  ]);

  const cycleStatus = (id) => {
    const order = ["Todo", "In Progress", "Done"];
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id
          ? { ...t, status: order[(order.indexOf(t.status) + 1) % order.length] }
          : t
      )
    );
  };

  return (
    <div className="space-y-2.5">
      <p className="text-[10px] tracking-[0.2em] text-white/45">CLICK A TASK TO CYCLE STATUS</p>
      {tasks.map((task) => (
        <button
          key={task.id}
          type="button"
          onClick={() => cycleStatus(task.id)}
          className="flex w-full items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-left text-xs hover:border-white/25"
        >
          <span className="font-semibold text-white">{task.title}</span>
          <span
            className="rounded-full px-2.5 py-0.5 text-[10px] font-bold text-black"
            style={{ backgroundColor: task.status === "Done" ? "#34D399" : accent }}
          >
            {task.status}
          </span>
        </button>
      ))}
    </div>
  );
};

/* FITPULSE INTERACTIVE DEMO */
const FitPulseDemo = ({ accent }) => {
  const [steps, setSteps] = useState(8420);
  const [kcal, setKcal] = useState(540);
  const [workouts, setWorkouts] = useState([
    { id: 1, name: "Morning Mobility & Core", meta: "25 min · Done", done: true },
    { id: 2, name: "HIIT Tempo Run", meta: "30 min · 320 kcal", done: false },
  ]);

  const logSession = () => {
    setSteps((s) => s + 1250);
    setKcal((c) => c + 140);
  };

  const toggleWorkout = (id) => {
    setWorkouts((prev) =>
      prev.map((w) => (w.id === id ? { ...w, done: !w.done } : w))
    );
  };

  return (
    <div className="space-y-3.5">
      <div className="grid grid-cols-2 gap-2.5">
        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5">
          <p className="text-[10px] tracking-[0.2em] text-white/45">STEPS TODAY</p>
          <p className="mt-1 text-xl font-black text-white">{steps.toLocaleString()}</p>
        </div>
        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5">
          <p className="text-[10px] tracking-[0.2em] text-white/45">ACTIVE BURN</p>
          <p className="mt-1 text-xl font-black" style={{ color: accent }}>
            {kcal} KCAL
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between rounded-xl border border-white/10 bg-black/35 px-3.5 py-2.5">
        <div className="flex items-center gap-2 text-xs text-white/80">
          <Flame size={15} style={{ color: accent }} />
          <span>12-Day Streak Active</span>
        </div>
        <button
          type="button"
          onClick={logSession}
          className="inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-[11px] font-bold text-black"
          style={{ backgroundColor: accent }}
        >
          <Dumbbell size={13} /> Log Workout
        </button>
      </div>

      <div className="space-y-2">
        {workouts.map((w) => (
          <button
            key={w.id}
            type="button"
            onClick={() => toggleWorkout(w.id)}
            className="flex w-full items-center justify-between rounded-xl border border-white/10 bg-white/[0.025] px-3.5 py-2.5 text-left text-xs hover:border-white/25"
          >
            <div>
              <p className="font-semibold text-white">{w.name}</p>
              <p className="text-[10px] text-white/45">{w.meta}</p>
            </div>
            <span
              className="rounded-full px-2.5 py-0.5 text-[10px] font-bold"
              style={{
                backgroundColor: w.done ? "rgba(52,211,153,0.2)" : "rgba(255,255,255,0.08)",
                color: w.done ? "#34D399" : "#ffffff99",
              }}
            >
              {w.done ? "Completed ✓" : "Mark Done"}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};

/* TRAVELNEST INTERACTIVE DEMO */
const TravelNestDemo = ({ accent }) => {
  const days = [
    {
      day: "DAY 01",
      place: "North Goa — Vagator & Chapora",
      budget: "$110",
      note: "Sunset cliff walk, seafood dinner & coastal drive.",
    },
    {
      day: "DAY 02",
      place: "Old Goa & Fontainhas Latin Quarter",
      budget: "$85",
      note: "Heritage lanes, espresso stops & afternoon photography.",
    },
    {
      day: "DAY 03",
      place: "South Goa — Palolem & Cabo de Rama",
      budget: "$135",
      note: "Kayaking morning, quiet beach stay & stargazing.",
    },
  ];
  const [selectedDay, setSelectedDay] = useState(0);
  const [booked, setBooked] = useState(false);

  const current = days[selectedDay];

  return (
    <div className="space-y-3.5">
      <div className="flex flex-wrap gap-2">
        {days.map((d, idx) => (
          <button
            key={d.day}
            type="button"
            onClick={() => {
              setSelectedDay(idx);
              setBooked(false);
            }}
            className={`rounded-lg border px-3 py-1.5 text-xs font-bold transition ${
              selectedDay === idx
                ? "border-white/50 bg-white/15 text-white"
                : "border-white/10 bg-black/30 text-white/60"
            }`}
          >
            {d.day}
          </button>
        ))}
      </div>

      <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-1.5 text-xs font-bold text-white">
              <MapPin size={14} style={{ color: accent }} />
              <span>{current.place}</span>
            </div>
            <p className="mt-1.5 text-xs leading-5 text-white/65">{current.note}</p>
          </div>
          <span className="shrink-0 rounded-full border border-white/15 px-2.5 py-1 text-[11px] font-bold text-white">
            Est. {current.budget}
          </span>
        </div>

        <div className="mt-3.5 flex items-center justify-between border-t border-white/10 pt-3">
          <span className="inline-flex items-center gap-1.5 text-[11px] text-white/50">
            <Compass size={13} style={{ color: accent }} />
            4-Day Trip Planner · Goa Route
          </span>
          <button
            type="button"
            onClick={() => setBooked((b) => !b)}
            className="rounded-lg px-3 py-1.5 text-[11px] font-bold text-black"
            style={{ backgroundColor: accent }}
          >
            {booked ? "Saved to Trip ✓" : "Save Stop"}
          </button>
        </div>
      </div>
    </div>
  );
};

/* CODEVAULT INTERACTIVE DEMO */
const CodeVaultDemo = ({ accent }) => {
  const snippets = [
    {
      id: "debounce",
      title: "useDebounce.js",
      tag: "#react #hooks",
      code: `export function useDebounce(value, delay = 300) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(id);
  }, [value, delay]);
  return debounced;
}`,
    },
    {
      id: "scroll-progress",
      title: "useScrollProgress.js",
      tag: "#gsap #scroll",
      code: `export function getScrollFraction() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  return max > 0 ? Math.min(Math.max(window.scrollY / max, 0), 1) : 0;
}`,
    },
    {
      id: "fetcher",
      title: "safeJsonFetch.js",
      tag: "#api #utils",
      code: `export async function safeJsonFetch(url, options = {}) {
  const res = await fetch(url, options);
  const data = await res.json().catch(() => null);
  if (!res.ok || !data) throw new Error("Request failed");
  return data;
}`,
    },
  ];

  const [activeIdx, setActiveIdx] = useState(0);
  const [copied, setCopied] = useState(false);

  const activeSnippet = snippets[activeIdx];

  const handleCopy = () => {
    navigator.clipboard?.writeText(activeSnippet.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {snippets.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => {
                setActiveIdx(idx);
                setCopied(false);
              }}
              className={`rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition ${
                activeIdx === idx
                  ? "border-white/50 bg-white/15 text-white"
                  : "border-white/10 bg-black/30 text-white/60"
              }`}
            >
              {s.title}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1 text-[11px] font-bold text-black"
          style={{ backgroundColor: accent }}
        >
          {copied ? <Check size={13} /> : <Copy size={13} />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>

      <div className="flex items-center justify-between text-[10px] text-white/45">
        <span className="inline-flex items-center gap-1">
          <Code2 size={12} style={{ color: accent }} />
          {activeSnippet.title}
        </span>
        <span>{activeSnippet.tag}</span>
      </div>

      <pre className="max-h-44 overflow-auto rounded-xl border border-white/10 bg-black/65 p-3.5 text-[11px] leading-5 text-white/85">
        <code>{activeSnippet.code}</code>
      </pre>
    </div>
  );
};

const ProjectModal = ({ project, onClose }) => {
  useEffect(() => {
    if (!project) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [project, onClose]);

  if (!project) return null;

  const accent = project.accent || "#E32636";
  const titleKey = (project.title || "").toLowerCase();
  const key = project.visualType || project.motif || "";

  const renderInteractiveDemo = () => {
    if (key === "rings" || titleKey.includes("fitpulse") || titleKey.includes("fitness")) {
      return <FitPulseDemo accent={accent} />;
    }
    if (key === "route" || titleKey.includes("travelnest") || titleKey.includes("travel")) {
      return <TravelNestDemo accent={accent} />;
    }
    if (key === "code" || titleKey.includes("codevault") || titleKey.includes("code")) {
      return <CodeVaultDemo accent={accent} />;
    }
    if (key === "finance" || titleKey.includes("spendly")) {
      return <FinanceDemo accent={accent} />;
    }
    if (key === "boutique" || titleKey.includes("boutique")) {
      return <BoutiqueDemo accent={accent} />;
    }
    if (key === "movie" || titleKey.includes("movie")) {
      return <MovieDemo accent={accent} />;
    }
    if (key === "runner" || titleKey.includes("runner")) {
      return <RunnerDemo accent={accent} />;
    }
    if (key === "teamflow" || titleKey.includes("teamflow")) {
      return <TeamFlowDemo accent={accent} />;
    }

    return (
      <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4 text-xs leading-6 text-white/75">
        {project.description}
      </div>
    );
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-[9998] flex items-center justify-center bg-black/80 p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl rounded-2xl border border-white/15 bg-[#0d0d10] p-5 text-white shadow-2xl sm:p-6"
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <span
              className="text-[10px] font-bold tracking-[0.25em]"
              style={{ color: accent }}
            >
              {project.type || "PROJECT PREVIEW"}
            </span>
            <h3 className="mt-1 text-2xl font-black tracking-tight">{project.title}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close preview"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/80 hover:bg-white/15"
          >
            <X size={18} />
          </button>
        </div>

        <p className="mt-3 text-xs leading-6 text-white/70">{project.description}</p>

        <div className="mt-4">{renderInteractiveDemo()}</div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
          <div className="flex flex-wrap gap-2.5">
            {project.liveUrl && project.liveUrl !== "#" && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold text-black"
                style={{ backgroundColor: accent }}
              >
                <ExternalLink size={13} /> Open Live Site
              </a>
            )}
            {project.githubUrl && project.githubUrl !== "#" && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-xs font-bold text-white hover:border-white/50"
              >
                <FaGithub size={13} /> GitHub Repo
              </a>
            )}
          </div>
          <span className="text-[11px] text-white/45">{project.status}</span>
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;