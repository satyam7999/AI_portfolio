"use client";

import { useEffect, useState, useCallback } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function CustomCursor() {
  const reduced = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [isPointer, setIsPointer] = useState(false);
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const springX = useSpring(cursorX, { stiffness: 500, damping: 28 });
  const springY = useSpring(cursorY, { stiffness: 500, damping: 28 });

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!visible) setVisible(true);

      const target = e.target as HTMLElement;
      const isLink =
        target.closest("a") ||
        target.closest("button") ||
        target.closest("[role='button']") ||
        window.getComputedStyle(target).cursor === "pointer";
      setIsPointer(!!isLink);
    },
    [cursorX, cursorY, visible]
  );

  const handleMouseLeave = useCallback(() => setVisible(false), []);

  useEffect(() => {
    // Only show on fine pointer devices
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    if (reduced || !isFinePointer) return;

    document.documentElement.classList.add("custom-cursor-active");
    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      document.documentElement.classList.remove("custom-cursor-active");
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [reduced, handleMouseMove, handleMouseLeave]);

  if (reduced) return null;

  return (
    <motion.div
      className="pointer-events-none fixed top-0 left-0 z-[99999] mix-blend-difference"
      style={{
        x: springX,
        y: springY,
        translateX: "-50%",
        translateY: "-50%",
      }}
    >
      <motion.div
        animate={{
          width: isPointer ? 48 : 28,
          height: isPointer ? 48 : 28,
          opacity: visible ? 1 : 0,
        }}
        transition={{ duration: 0.2 }}
        className="rounded-full border-2 border-white"
      />
    </motion.div>
  );
}
