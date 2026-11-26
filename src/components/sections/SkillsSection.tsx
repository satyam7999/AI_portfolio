"use client";

import { motion } from "framer-motion";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { portfolio } from "@/data/portfolio";
import {
  fadeUp,
  staggerContainer,
  VIEWPORT_ONCE,
} from "@/lib/motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

function Marquee({
  items,
  direction = "left",
}: {
  items: string[];
  direction?: "left" | "right";
}) {
  const reduced = useReducedMotion();
  const doubled = [...items, ...items];
  const animClass =
    direction === "left" ? "animate-marquee-left" : "animate-marquee-right";

  return (
    <div className="group relative overflow-hidden py-3">
      <div
        className={`flex w-max gap-4 ${reduced ? "" : animClass}`}
        style={reduced ? {} : undefined}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLElement).style.animationPlayState = "paused";
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLElement).style.animationPlayState = "running";
        }}
      >
        {doubled.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="shrink-0 rounded-full border border-[var(--border-color)] bg-surface px-4 py-2 text-sm font-medium text-muted transition-colors hover:border-accent/30 hover:text-foreground"
          >
            {item}
          </span>
        ))}
      </div>
      {/* Fade edges */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-background to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-background to-transparent" />
    </div>
  );
}

export function SkillsSection() {
  const allSkills = portfolio.skills.flatMap((s) => s.items);
  const half = Math.ceil(allSkills.length / 2);
  const row1 = allSkills.slice(0, half);
  const row2 = allSkills.slice(half);

  return (
    <section
      id="skills"
      className="relative px-4 py-24 sm:py-32"
      aria-labelledby="skills-heading"
    >
      <div className="mx-auto max-w-7xl">
        <motion.div
          variants={staggerContainer()}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="mb-16 text-center"
        >
          <motion.span
            variants={fadeUp}
            className="font-mono text-xs uppercase tracking-widest text-accent"
          >
            Skills & Stack
          </motion.span>
          <motion.h2
            variants={fadeUp}
            id="skills-heading"
            className="mt-3 font-display text-3xl font-bold sm:text-4xl md:text-5xl"
          >
            What I work with
          </motion.h2>
        </motion.div>

        {/* Skill group cards */}
        <motion.div
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {portfolio.skills.map((group) => (
            <motion.div key={group.category} variants={fadeUp}>
              <SpotlightCard className="h-full p-6">
                <h3 className="mb-4 font-display text-sm font-semibold uppercase tracking-wider text-accent">
                  {group.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill, i) => (
                    <motion.span
                      key={skill}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={VIEWPORT_ONCE}
                      transition={{
                        delay: i * 0.05,
                        duration: 0.3,
                      }}
                      className="rounded-lg border border-[var(--border-color)] bg-background px-3 py-1.5 text-xs font-medium text-muted transition-colors hover:border-accent/30 hover:text-foreground"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </motion.div>

        {/* Marquees */}
        <div className="mt-12 space-y-2">
          <Marquee items={row1} direction="left" />
          <Marquee items={row2} direction="right" />
        </div>
      </div>
    </section>
  );
}
