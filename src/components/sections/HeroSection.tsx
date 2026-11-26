"use client";

import { useEffect, useRef, useState, useMemo } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useMotionTemplate,
  useScroll,
  AnimatePresence,
} from "framer-motion";
import Image from "next/image";
import {
  Linkedin,
  Globe,
  Mail,
  ArrowDown,
  MapPin,
  Award,
  Code2,
} from "lucide-react";
import { Magnetic } from "@/components/ui/Magnetic";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { portfolio } from "@/data/portfolio";
import { EASE_OUT_EXPO } from "@/lib/motion";

const ROTATING_PHRASES = [
  "AI-powered experiences",
  "modern web applications",
  "intelligent interfaces",
  "data-driven solutions",
  "creative digital products",
];

function RotatingText() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % ROTATING_PHRASES.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <span className="relative inline-block h-[1.25em] overflow-hidden align-bottom">
      <AnimatePresence mode="wait">
        <motion.span
          key={index}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
          className="inline-block text-accent font-semibold"
        >
          {ROTATING_PHRASES[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

function KineticName({ text }: { text: string }) {
  return (
    <span className="inline-block overflow-hidden" aria-label={text}>
      {text.split("").map((char, i) => (
        <motion.span
          key={i}
          initial={{ y: "120%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{
            duration: 0.6,
            delay: 0.3 + i * 0.04,
            ease: EASE_OUT_EXPO,
          }}
          className="inline-block"
          style={{ display: char === " " ? "inline" : "inline-block" }}
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </span>
  );
}

function FloatingChip({
  children,
  className = "",
  delay = 0,
  depth = 30,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  depth?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1.6 + delay, duration: 0.6, ease: EASE_OUT_EXPO }}
      className={`absolute glass rounded-full px-3.5 py-1.5 text-xs font-medium text-muted flex items-center gap-1.5 shadow-xl backdrop-blur-md border border-[var(--border-color)] ${className}`}
      style={{
        transform: `translateZ(${depth}px)`,
        willChange: "transform",
      }}
    >
      {children}
    </motion.div>
  );
}

export function HeroSection() {
  const reduced = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);

  // 3D tilt
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), {
    stiffness: 150,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), {
    stiffness: 150,
    damping: 20,
  });

  // Scroll parallax
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });
  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const parallaxOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  // Dynamic cursor-tracking spotlight coordinates
  const spotlightX = useMotionValue(50);
  const spotlightY = useMotionValue(50);
  const spotlightBg = useMotionTemplate`radial-gradient(400px circle at ${spotlightX}% ${spotlightY}%, var(--accent), transparent 70%)`;

  const handleMouseMove = (e: React.MouseEvent) => {
    if (reduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
    spotlightX.set(((e.clientX - rect.left) / rect.width) * 100);
    spotlightY.set(((e.clientY - rect.top) / rect.height) * 100);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    spotlightX.set(50);
    spotlightY.set(50);
  };

  const socialLinks = useMemo(
    () => [
      {
        icon: Linkedin,
        href: portfolio.linkedin,
        label: "LinkedIn Profile",
      },
      {
        icon: Globe,
        href: portfolio.website,
        label: "Personal Website",
      },
      {
        icon: Mail,
        href: `mailto:${portfolio.email}`,
        label: "Direct Email",
      },
    ],
    []
  );

  return (
    <section
      ref={containerRef}
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 pt-28 pb-16"
      aria-label="Hero Section"
    >
      <motion.div
        style={reduced ? {} : { y: parallaxY, opacity: parallaxOpacity }}
        className="mx-auto flex w-full max-w-7xl flex-col-reverse items-center gap-12 lg:flex-row lg:items-center lg:gap-16"
      >
        {/* Left: Headline & Bio */}
        <div className="flex-1 text-center lg:text-left">
          {/* Availability badge */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6, ease: EASE_OUT_EXPO }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--border-color)] bg-surface px-4 py-1.5 shadow-sm"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping-slow rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
            </span>
            <span className="text-xs font-medium text-muted">
              Available for freelance & consulting
            </span>
          </motion.div>

          {/* Name */}
          <h1 className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
            <KineticName text={portfolio.name} />
          </h1>

          {/* Rotating subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.6, ease: EASE_OUT_EXPO }}
            className="mt-4 text-xl text-muted sm:text-2xl md:text-3xl font-medium"
          >
            I build <RotatingText />
          </motion.p>

          {/* Headline verbatim & summary */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.3, duration: 0.6, ease: EASE_OUT_EXPO }}
            className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground lg:max-w-lg"
          >
            {portfolio.headline}
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5, duration: 0.6, ease: EASE_OUT_EXPO }}
            className="mt-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start"
          >
            <Magnetic>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .querySelector("#contact")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                className="inline-flex items-center gap-2 rounded-full bg-accent px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-accent/20 transition-all hover:shadow-xl hover:shadow-accent/30 hover:scale-[1.02] active:scale-[0.98]"
              >
                Get in touch
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href="#about"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .querySelector("#about")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-color)] bg-surface px-8 py-3.5 text-sm font-semibold transition-all hover:bg-[var(--surface-hover)] hover:scale-[1.02] active:scale-[0.98]"
              >
                Explore journey
              </a>
            </Magnetic>
          </motion.div>

          {/* Social icons */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.7, duration: 0.6 }}
            className="mt-8 flex items-center justify-center gap-3 lg:justify-start"
          >
            {socialLinks.map((social) => (
              <Magnetic key={social.label} strength={0.25}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-color)] bg-surface text-muted transition-all hover:border-accent/40 hover:text-accent hover:shadow-lg"
                  aria-label={social.label}
                >
                  <social.icon className="h-4 w-4" />
                </a>
              </Magnetic>
            ))}
          </motion.div>
        </div>

        {/* Right: 3D Editorial Portrait */}
        <motion.div
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3, ease: EASE_OUT_EXPO }}
          className="relative flex-shrink-0"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          ref={portraitRef}
          style={{ perspective: 1000 }}
        >
          <motion.div
            style={
              reduced
                ? {}
                : {
                    rotateX,
                    rotateY,
                    transformStyle: "preserve-3d",
                  }
            }
            animate={
              reduced
                ? {}
                : {
                    y: [0, -10, 0],
                  }
            }
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="relative"
          >
            {/* Cursor-tracking dynamic spotlight behind portrait */}
            <motion.div
              className="absolute -inset-10 z-0 rounded-3xl opacity-50 blur-3xl pointer-events-none"
              style={{
                background: spotlightBg,
              }}
            />

            {/* Orbit ring */}
            <motion.div
              className="absolute -inset-8 z-0 rounded-full border border-dashed border-accent/20 pointer-events-none"
              animate={reduced ? {} : { rotate: 360 }}
              transition={{
                duration: 25,
                repeat: Infinity,
                ease: "linear",
              }}
            />

            {/* Editorial Portrait image frame with clip-path reveal */}
            <motion.div
              initial={{ clipPath: "inset(100% 0 0 0)" }}
              animate={{ clipPath: "inset(0% 0 0 0)" }}
              transition={{ duration: 1.2, delay: 0.4, ease: EASE_OUT_EXPO }}
              className="relative z-10 aspect-[4/5] w-[280px] sm:w-[330px] lg:w-[380px] overflow-hidden rounded-3xl border border-[var(--border-color)] bg-surface shadow-2xl"
              style={{ transform: "translateZ(20px)" }}
            >
              <Image
                src="/images/portrait.jpeg"
                alt={`Portrait of ${portfolio.name}`}
                fill
                priority
                className="object-cover object-[35%_18%]"
                sizes="(max-width: 640px) 280px, (max-width: 1024px) 330px, 380px"
              />

              {/* Moving light glare overlay */}
              <motion.div
                className="absolute inset-0 z-20 pointer-events-none"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(255,255,255,0.12) 0%, transparent 45%, transparent 100%)",
                }}
                animate={
                  reduced
                    ? {}
                    : {
                        opacity: [0.15, 0.45, 0.15],
                      }
                }
                transition={{
                  duration: 4.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />

              {/* Bottom depth gradient */}
              <div className="absolute bottom-0 left-0 right-0 z-20 h-20 bg-gradient-to-t from-background/60 via-background/10 to-transparent pointer-events-none" />
            </motion.div>

            {/* Floating glass chips with distinct translateZ depths */}
            <FloatingChip
              className="-left-8 top-10 sm:-left-12 sm:top-14"
              delay={0}
              depth={45}
            >
              <MapPin className="h-3.5 w-3.5 text-accent" />
              <span>Gwalior, India</span>
            </FloatingChip>

            <FloatingChip
              className="-right-6 top-1/3 sm:-right-12"
              delay={0.15}
              depth={65}
            >
              <Award className="h-3.5 w-3.5 text-amber" />
              <span>4x Oracle Certified</span>
            </FloatingChip>

            <FloatingChip
              className="-left-6 bottom-16 sm:-left-10"
              delay={0.3}
              depth={55}
            >
              <Code2 className="h-3.5 w-3.5 text-accent" />
              <span>React · Next.js · AI</span>
            </FloatingChip>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2, duration: 0.8 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 pointer-events-none"
      >
        <motion.div
          animate={reduced ? {} : { y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-1.5 text-muted-foreground"
        >
          <span className="text-[11px] font-mono uppercase tracking-widest">
            Scroll
          </span>
          <ArrowDown className="h-4 w-4" />
        </motion.div>
      </motion.div>
    </section>
  );
}
