import { useRef } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

const SPRING = { stiffness: 220, damping: 16, mass: 0.45 };

const MagneticButton = ({
  children,
  href,
  onClick,
  variant = "primary",
  icon,
  className = "",
}) => {
  const ref = useRef(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const innerX = useMotionValue(0);
  const innerY = useMotionValue(0);

  const springX = useSpring(x, SPRING);
  const springY = useSpring(y, SPRING);
  const springInnerX = useSpring(innerX, SPRING);
  const springInnerY = useSpring(innerY, SPRING);

  const handlePointerMove = (event) => {
    if (event.pointerType === "touch" || !ref.current) return;

    const rect = ref.current.getBoundingClientRect();
    const relX = event.clientX - rect.left;
    const relY = event.clientY - rect.top;

    const offsetX = relX - rect.width / 2;
    const offsetY = relY - rect.height / 2;

    // Outer button pulls toward cursor, inner text pulls a bit more for 3D depth
    x.set(offsetX * 0.28);
    y.set(offsetY * 0.34);
    innerX.set(offsetX * 0.14);
    innerY.set(offsetY * 0.16);

    // Cursor spotlight inside button (zero React re-renders)
    ref.current.style.setProperty("--btn-x", `${relX}px`);
    ref.current.style.setProperty("--btn-y", `${relY}px`);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
    innerX.set(0);
    innerY.set(0);
  };

  const isPrimary = variant === "primary";
  const Component = href ? motion.a : motion.button;

  return (
    <Component
      ref={ref}
      href={href}
      type={href ? undefined : "button"}
      onClick={onClick}
      onPointerMove={handlePointerMove}
      onPointerLeave={reset}
      onBlur={reset}
      style={{
        x: springX,
        y: springY,
        "--btn-x": "50%",
        "--btn-y": "50%",
      }}
      whileTap={{ scale: 0.93 }}
      data-cursor="hover"
      className={`
        group relative inline-flex min-h-[52px] items-center justify-center
        overflow-hidden rounded-full px-7 py-3.5
        text-xs font-bold tracking-[0.16em] text-white
        transition-shadow duration-300 select-none
        ${
          isPrimary
            ? "bg-[#E32636] shadow-[0_8px_30px_rgba(227,38,54,0.35)] hover:shadow-[0_14px_40px_rgba(227,38,54,0.58)]"
            : "border border-white/20 bg-white/[0.04] backdrop-blur-md hover:border-[#E32636]/80 hover:shadow-[0_12px_35px_rgba(227,38,54,0.22)]"
        }
        ${className}
      `}
    >
      {/* Liquid fill sweep from bottom on hover */}
      <span
        aria-hidden="true"
        className={`
          pointer-events-none absolute inset-0 translate-y-[102%] rounded-full
          transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]
          group-hover:translate-y-0
          ${isPrimary ? "bg-[#ff3b4b]" : "bg-[#E32636]"}
        `}
      />

      {/* Mouse-following inner spotlight */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(120px circle at var(--btn-x) var(--btn-y), rgba(255,255,255,0.28), transparent 70%)",
        }}
      />

      {/* Inner content with parallax + rolling text */}
      <motion.span
        style={{ x: springInnerX, y: springInnerY }}
        className="relative z-10 inline-flex items-center gap-3"
      >
        <span className="relative block h-[1.25em] overflow-hidden leading-[1.25em]">
          <span className="block transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full">
            {children}
          </span>
          <span
            aria-hidden="true"
            className="absolute inset-0 block translate-y-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0"
          >
            {children}
          </span>
        </span>

        {icon}
      </motion.span>
    </Component>
  );
};

export default MagneticButton;