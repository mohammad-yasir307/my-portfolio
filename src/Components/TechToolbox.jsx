
import { useEffect, useRef, useState } from "react";
import Matter from "matter-js";
import { RotateCcw, MousePointer2 } from "lucide-react";

const palette = [
  "#E32636",
  "#A91D2B",
  "#292929",
  "#3B2024",
  "#5A252B",
  "#242424",
];

const makeItems = (entries) =>
  entries.map((entry, index) => ({
    ...entry,
    id: `${entry.name}-${index}`,
    color: entry.color || palette[index % palette.length],
    type: entry.type || "pill",
  }));

const techStacks = makeItems([
  { name: "HTML5", icon: "🌐" },
  { name: "CSS3", icon: "🎨" },
  { name: "JavaScript", icon: "🟨" },
  { name: "TypeScript", icon: "🔷" },
  { name: "React", icon: "⚛️" },
  { name: "Next.js", icon: "▲" },
  { name: "Tailwind CSS", icon: "🌊" },
  { name: "Redux", icon: "🟣" },
  { name: "Node.js", icon: "🟢" },
  { name: "Express.js", icon: "🚂" },
  { name: "Python", icon: "🐍" },
  { name: "FastAPI", icon: "⚡" },
  { name: "PHP", icon: "🐘" },
  { name: "REST API", icon: "🔌" },
  { name: "MongoDB", icon: "🍃" },
  { name: "MySQL", icon: "🐬" },
  { name: "Mongoose", icon: "🐦" },
  { name: "Git", icon: "🔀" },
  { name: "GitHub", icon: "🐙" },
  { name: "GSAP", icon: "🟢" },
  { name: "Motion", icon: "✨" },
  { name: "Three.js", icon: "💠" },
  { name: "Lenis", icon: "〰️" },
  { name: "Figma", icon: "🎯" },
]);

const capabilities = makeItems([
  { name: "Creative Development", icon: "🎨" },
  { name: "Frontend Development", icon: "💻" },
  { name: "Backend Development", icon: "⚙️" },
  { name: "Responsive Design", icon: "📱" },
  { name: "UI / UX", icon: "🧩" },
  { name: "Interactive Websites", icon: "✨" },
  { name: "3D Experiences", icon: "💠" },
  { name: "Animation", icon: "🎬" },
  { name: "API Integration", icon: "🔌" },
  { name: "Database Design", icon: "🗄️" },
  { name: "Problem Solving", icon: "🧠" },
  { name: "Creative Thinking", icon: "💡" },
  { name: "Web Performance", icon: "🚀" },
  { name: "Continuous Learning", icon: "📚" },
]);

const services = makeItems([
  { name: "Portfolio Sites", icon: "🖥️" },
  { name: "Business Sites", icon: "🏢" },
  { name: "Corporate Sites", icon: "🏬" },
  { name: "Booking Platforms", icon: "📅" },
  { name: "Appointment Platforms", icon: "🗓️" },
  { name: "Blogs", icon: "📝" },
  { name: "Landing Pages", icon: "🚀" },
  { name: "Dashboard UI", icon: "📊" },
  { name: "E-commerce UI", icon: "🛍️" },
  { name: "Web Applications", icon: "🌐" },
  { name: "Interactive Experiences", icon: "🎮" },
  { name: "Creative Websites", icon: "✨" },
  { name: "Product Websites", icon: "📦" },
  { name: "Agency Websites", icon: "🎯" },
]);

const tabs = [
  { id: "capabilities", label: "CORE CAPABILITIES", items: capabilities },
  { id: "tech", label: "TECH STACKS", items: techStacks },
  { id: "services", label: "SERVICES", items: services },
];

const getItemWidth = (item) => {
  if (item.type === "circle") return 54;
  return Math.min(Math.max(item.name.length * 7.4 + 48, 112), 190);
};

export default function TechToolbox() {
  const stageRef = useRef(null);
  const nodesRef = useRef([]);
  const engineRef = useRef(null);
  const bodiesRef = useRef([]);
  const dragRef = useRef(null);

  const [activeTab, setActiveTab] = useState("tech");
  const [dragging, setDragging] = useState(false);
  const [ready, setReady] = useState(false);

  const selectedTab = tabs.find((tab) => tab.id === activeTab);
  const items = selectedTab.items;

  const selectTab = (id) => {
    setDragging(false);
    setReady(false);
    setActiveTab(id);
  };

  const resetPlayground = () => {
    const engine = engineRef.current;
    const stage = stageRef.current;

    if (!engine || !stage) return;

    const { Body, Sleeping } = Matter;

    dragRef.current = null;
    setDragging(false);

    bodiesRef.current.forEach((body, index) => {
      const width = body.plugin.itemWidth;
      const safeWidth = Math.max(stage.clientWidth - width - 20, 20);

      Body.setPosition(body, {
        x: width / 2 + 10 + Math.random() * safeWidth,
        y: -100 - index * 48 - Math.random() * 250,
      });

      Body.setVelocity(body, { x: 0, y: 0 });
      Body.setAngularVelocity(body, 0);
      Body.setAngle(body, 0);
      Sleeping.set(body, false);
    });
  };

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const {
      Engine,
      Bodies,
      Composite,
      Body,
      Query,
      Sleeping,
    } = Matter;

    const engine = Engine.create();
    engine.gravity.x = 0;
    engine.gravity.y = 1;
    engine.positionIterations = 8;
    engine.velocityIterations = 6;

    engineRef.current = engine;

    const wallSize = 100;

    const getWalls = (width, height) => [
      Bodies.rectangle(
        width / 2,
        height + wallSize / 2 - 3,
        width + wallSize * 2,
        wallSize,
        { isStatic: true }
      ),
      Bodies.rectangle(
        -wallSize / 2 + 3,
        height / 2,
        wallSize,
        height * 3,
        { isStatic: true }
      ),
      Bodies.rectangle(
        width + wallSize / 2 - 3,
        height / 2,
        wallSize,
        height * 3,
        { isStatic: true }
      ),
    ];

    let walls = getWalls(stage.clientWidth, stage.clientHeight);
    Composite.add(engine.world, walls);

    const bodies = items.map((item, index) => {
      const width = getItemWidth(item);
      const height = item.type === "circle" ? 54 : 42;

      const maxX = Math.max(
        stage.clientWidth - width / 2 - 8,
        width / 2
      );

      const x =
        width / 2 +
        8 +
        Math.random() * Math.max(maxX - width / 2 - 8, 1);

      const y = -80 - index * 55 - Math.random() * 160;

      const body =
        item.type === "circle"
          ? Bodies.circle(x, y, height / 2, {
              restitution: 0.48,
              friction: 0.12,
              frictionAir: 0.012,
              density: 0.0014,
            })
          : Bodies.rectangle(x, y, width, height, {
              chamfer: { radius: height / 2 },
              restitution: 0.43,
              friction: 0.14,
              frictionAir: 0.012,
              density: 0.0015,
            });

      body.plugin = { itemWidth: width, item };
      body.label = item.name;

      Body.setAngularVelocity(
        body,
        (Math.random() - 0.5) * 0.045
      );

      return body;
    });

    bodiesRef.current = bodies;
    Composite.add(engine.world, bodies);

    let animationFrame = 0;
    let previousTime = 0;
    let accumulator = 0;
    const FIXED_STEP = 1000 / 60;
    const MAX_STEPS_PER_FRAME = 3;
    let isVisible = false;

    const tick = (time) => {
      if (!isVisible) return;

      if (!previousTime) previousTime = time;
      const elapsed = Math.min(time - previousTime, 50);
      previousTime = time;
      accumulator = Math.min(
        accumulator + elapsed,
        FIXED_STEP * MAX_STEPS_PER_FRAME
      );

      // Matter.js receives a stable <= 16.667ms delta instead of a large
      // variable frame delta after a slow frame or tab switch.
      let steps = 0;
      while (accumulator >= FIXED_STEP && steps < MAX_STEPS_PER_FRAME) {
        const drag = dragRef.current;

        if (drag) {
          const { body, target, previous } = drag;
          const dx = target.x - previous.x;
          const dy = target.y - previous.y;

          Body.setPosition(body, target);
          Body.setVelocity(body, {
            x: Math.max(-18, Math.min(18, dx * 0.7)),
            y: Math.max(-18, Math.min(18, dy * 0.7)),
          });

          drag.previous = { ...target };
          Sleeping.set(body, false);
        }

        Engine.update(engine, FIXED_STEP);
        accumulator -= FIXED_STEP;
        steps += 1;
      }

      bodies.forEach((body, index) => {
        const node = nodesRef.current[index];
        if (!node) return;

        const { x, y } = body.position;
        node.style.transform =
          `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) rotate(${body.angle}rad)`;
      });

      animationFrame = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (isVisible) return;
      isVisible = true;
      previousTime = 0;
      accumulator = 0;
      animationFrame = requestAnimationFrame(tick);
    };

    const stopLoop = () => {
      if (!isVisible) return;
      isVisible = false;
      cancelAnimationFrame(animationFrame);
      animationFrame = 0;
      previousTime = 0;
      accumulator = 0;
    };

    const visibilityObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) startLoop();
        else stopLoop();
      },
      { rootMargin: "250px 0px" }
    );
    visibilityObserver.observe(stage);

    const getPointerPosition = (event) => {
      const rect = stage.getBoundingClientRect();

      return {
        x: event.clientX - rect.left,
        y: event.clientY - rect.top,
      };
    };

    const onPointerDown = (event) => {
      if (event.button !== 0) return;
      if (event.target.closest("button")) return;

      const point = getPointerPosition(event);
      const hits = Query.point(bodies, point);

      if (!hits.length) return;

      // Select the top-most capsule under the pointer.
      const body = hits[hits.length - 1];

      const offset = {
        x: body.position.x - point.x,
        y: body.position.y - point.y,
      };

      dragRef.current = {
        body,
        offset,
        target: { ...body.position },
        previous: { ...body.position },
      };

      Body.setVelocity(body, { x: 0, y: 0 });
      Sleeping.set(body, false);

      setDragging(true);

      try {
        stage.setPointerCapture(event.pointerId);
      } catch {
        // Continue without pointer capture if unavailable.
      }

      event.preventDefault();
    };

    const onPointerMove = (event) => {
      const drag = dragRef.current;
      if (!drag) return;

      const point = getPointerPosition(event);

      drag.target = {
        x: point.x + drag.offset.x,
        y: point.y + drag.offset.y,
      };
    };

    const onPointerUp = (event) => {
      if (!dragRef.current) return;

      dragRef.current = null;
      setDragging(false);

      try {
        if (stage.hasPointerCapture(event.pointerId)) {
          stage.releasePointerCapture(event.pointerId);
        }
      } catch {
        // Ignore unsupported pointer capture.
      }
    };

    stage.addEventListener("pointerdown", onPointerDown);
    stage.addEventListener("pointermove", onPointerMove);
    stage.addEventListener("pointerup", onPointerUp);
    stage.addEventListener("pointercancel", onPointerUp);
    stage.addEventListener("lostpointercapture", onPointerUp);

    const observer = new ResizeObserver(() => {
      const width = stage.clientWidth;
      const height = stage.clientHeight;

      Composite.remove(engine.world, walls);
      walls = getWalls(width, height);
      Composite.add(engine.world, walls);

      bodies.forEach((body) => {
        const half = body.plugin.itemWidth / 2;
        const x = Math.min(
          Math.max(body.position.x, half + 5),
          width - half - 5
        );

        Body.setPosition(body, { x, y: body.position.y });
      });
    });

    observer.observe(stage);

    const readyTimer = window.setTimeout(() => setReady(true), 250);

    return () => {
      stopLoop();
      visibilityObserver.disconnect();
      clearTimeout(readyTimer);
      observer.disconnect();

      stage.removeEventListener("pointerdown", onPointerDown);
      stage.removeEventListener("pointermove", onPointerMove);
      stage.removeEventListener("pointerup", onPointerUp);
      stage.removeEventListener("pointercancel", onPointerUp);
      stage.removeEventListener("lostpointercapture", onPointerUp);

      dragRef.current = null;

      Composite.clear(engine.world, false);
      Engine.clear(engine);

      bodiesRef.current = [];
      nodesRef.current = [];
      engineRef.current = null;
    };
  }, [activeTab]);

  return (
    <section className="relative mt-32 w-full">
      <div className="mb-9">
        <p className="mb-4 flex items-center gap-3 text-[10px] font-bold tracking-[0.35em] text-[#E32636] sm:text-xs">
          <span className="h-2 w-2 rounded-full bg-[#E32636] shadow-[0_0_12px_#E32636]" />
          EXPLORE MY DIGITAL WORLD
        </p>

        <h3 className="text-4xl font-black uppercase leading-[0.95] text-white sm:text-6xl lg:text-7xl">
          MY DIGITAL
          <br />
          <span className="text-[#E32636]">TOOLBOX.</span>
        </h3>

        <p className="mt-5 max-w-xl text-sm leading-7 text-white/45 sm:text-base">
          A little chaos, a lot of creativity. Explore the
          technologies, capabilities and digital experiences
          that shape my world.
        </p>
      </div>

      <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#111111] shadow-[0_20px_80px_rgba(227,38,54,0.09)]">
        {/* Tabs */}
        <div className="relative z-20 flex min-h-[62px] items-center justify-center gap-4 border-b border-white/10 bg-[#151515] px-3 sm:gap-10 sm:px-6">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => selectTab(tab.id)}
              className={`relative py-5 text-[8px] font-bold tracking-[0.13em] transition-colors sm:text-[10px] sm:tracking-[0.2em] ${
                activeTab === tab.id
                  ? "text-white"
                  : "text-white/35 hover:text-white/75"
              }`}
            >
              {tab.label}

              {activeTab === tab.id && (
                <span className="absolute bottom-0 left-0 h-[2px] w-full bg-[#E32636] shadow-[0_0_10px_#E32636]" />
              )}
            </button>
          ))}
        </div>

        {/* Playground controls */}
        <div className="relative z-20 flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.07] bg-[#101010] px-4 py-3 sm:px-6">
          <span className="text-[9px] font-bold tracking-[0.16em] text-white/35">
            {selectedTab.label} / {items.length} OBJECTS
          </span>

          <button
            type="button"
            onClick={resetPlayground}
            title="Make it rain again"
            aria-label="Reset playground"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/55 transition hover:border-[#E32636] hover:text-[#E32636]"
          >
            <RotateCcw size={13} />
          </button>
        </div>

        {/* Smaller physics playground */}
        <div
          ref={stageRef}
          className={`relative h-[390px] overflow-hidden bg-[#080808] sm:h-[440px] lg:h-[480px] ${
            dragging ? "cursor-grabbing" : "cursor-grab"
          }`}
          style={{ touchAction: "none" }}
        >
          {/* Background atmosphere */}
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute left-1/2 top-1/2 h-[320px] w-[320px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E32636]/[0.09] blur-[100px]" />

            <div className="absolute inset-0 opacity-[0.045] [background-image:linear-gradient(rgba(255,255,255,0.3)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.3)_1px,transparent_1px)] [background-size:38px_38px]" />

            <div className="absolute bottom-0 left-0 h-28 w-full bg-gradient-to-t from-[#E32636]/[0.08] to-transparent" />

            <span className="absolute left-4 top-4 text-[8px] font-semibold tracking-[0.2em] text-white/20">
              YASIR / INTERACTIVE PLAYGROUND
            </span>

            <span className="absolute right-4 top-4 text-[8px] font-semibold tracking-[0.2em] text-white/20">
              PHYSICS ACTIVE
            </span>
          </div>

          {/* Capsules */}
          {items.map((item, index) => {
            const circle = item.type === "circle";
            const width = getItemWidth(item);

            return (
              <div
                key={`${activeTab}-${item.id}`}
                ref={(node) => {
                  nodesRef.current[index] = node;
                }}
                title={item.name}
                className={`absolute left-0 top-0 flex select-none items-center justify-center gap-2 overflow-hidden font-semibold text-white shadow-[0_5px_18px_rgba(0,0,0,0.4)] will-change-transform ${
                  circle ? "rounded-full" : "rounded-full px-4"
                }`}
                style={{
                  width: circle ? 54 : width,
                  height: circle ? 54 : 42,
                  backgroundColor: item.color,
                  border: "1px solid rgba(255,255,255,0.16)",
                  opacity: ready ? 1 : 0,
                  zIndex: dragging ? 30 : 2,
                  fontSize: 11,
                  pointerEvents: "none",
                }}
              >
                <span className={circle ? "text-xl" : "text-sm"}>
                  {item.icon}
                </span>

                {!circle && (
                  <span className="whitespace-nowrap">{item.name}</span>
                )}
              </div>
            );
          })}

          <div className="pointer-events-none absolute bottom-4 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap text-center">
            <p className="text-[8px] font-bold tracking-[0.22em] text-white/20 sm:text-[9px]">
              {dragging
                ? "MOVE · THROW · RELEASE"
                : "GRAB ANY CAPSULE AND PLAY"}
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#111111] px-4 py-3 sm:px-6">
          <p className="text-[8px] font-semibold tracking-[0.18em] text-white/30 sm:text-[9px]">
            MADE TO MOVE · BUILT TO PLAY
          </p>

          <div className="flex items-center gap-2 text-[8px] font-bold tracking-[0.14em] text-white/40 sm:text-[9px]">
            <MousePointer2 size={12} className="text-[#E32636]" />
            LEFT-CLICK & DRAG
          </div>
        </div>
      </div>
    </section>
  );
}
