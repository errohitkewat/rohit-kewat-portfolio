import { createContext, useContext, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { cn } from "../lib/utils";

const Ctx = createContext(null);
const SPRING = { mass: 0.1, stiffness: 150, damping: 12 };

// base / icon: resting sizes in px. magnification: hovered size in px (equal to base = no magnify, used on touch).
export function Dock({ className, children, base = 40, icon = 20, magnification = 60, distance = 100 }) {
  const mouseX = useMotionValue(Infinity);
  const reset = () => mouseX.set(Infinity);
  return (
    <Ctx.Provider value={{ mouseX, base, icon, magnification, distance }}>
      <motion.div
        // only a real mouse magnifies; touch/pen never leave an icon stuck in the scaled state
        onPointerMove={(e) => (e.pointerType === "mouse" ? mouseX.set(e.clientX) : reset())}
        onPointerLeave={reset}
        onPointerCancel={reset}
        onPointerUp={(e) => e.pointerType !== "mouse" && reset()}
        className={cn("mx-auto flex h-full w-max items-end justify-center overflow-visible rounded-full border", className)}
      >
        {children}
      </motion.div>
    </Ctx.Provider>
  );
}

export function DockIcon({ className, children }) {
  const ref = useRef(null);
  const { mouseX, base, icon, magnification, distance } = useContext(Ctx);
  const d = useTransform(mouseX, (v) => {
    const b = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return v - b.x - b.width / 2;
  });
  const size = useSpring(useTransform(d, [-distance, 0, distance], [base, magnification, base]), SPRING);
  const iconSize = useSpring(useTransform(d, [-distance, 0, distance], [icon, icon * (magnification / base), icon]), SPRING);
  return (
    <motion.div ref={ref} style={{ width: size, height: size }} className={cn("relative flex aspect-square shrink-0 items-center justify-center rounded-full", className)}>
      <motion.div style={{ width: iconSize, height: iconSize }} className="flex items-center justify-center">{children}</motion.div>
    </motion.div>
  );
}
