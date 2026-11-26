"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { portfolio } from "@/data/portfolio";
import {
  fadeUp,
  staggerContainer,
  VIEWPORT_ONCE,
} from "@/lib/motion";

export function ProjectsSection() {
  const [activeCategory] = useState("All");

  // Projects array is empty per PDF — section renders nothing
  if (portfolio.projects.length === 0) return null;

  const categories = [
    "All",
    ...Array.from(new Set(portfolio.projects.map((p) => p.category))),
  ];

  const filtered =
    activeCategory === "All"
      ? portfolio.projects
      : portfolio.projects.filter((p) => p.category === activeCategory);

  return (
    <section
      id="projects"
      className="relative px-4 py-24 sm:py-32"
      aria-labelledby="projects-heading"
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
            Work
          </motion.span>
          <motion.h2
            variants={fadeUp}
            id="projects-heading"
            className="mt-3 font-display text-3xl font-bold sm:text-4xl md:text-5xl"
          >
            Featured Projects
          </motion.h2>
        </motion.div>

        {/* Category tabs */}
        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                activeCategory === cat
                  ? "bg-accent text-white"
                  : "border border-[var(--border-color)] text-muted hover:text-foreground"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Bento grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            variants={staggerContainer(0.1)}
            initial="hidden"
            animate="visible"
            exit="hidden"
            className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            {filtered.map((project) => (
              <motion.div key={project.id} variants={fadeUp}>
                <SpotlightCard className="h-full p-6">
                  <h3 className="font-display text-lg font-semibold">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted">
                    {project.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-accent/10 px-2 py-0.5 text-xs font-medium text-accent"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
