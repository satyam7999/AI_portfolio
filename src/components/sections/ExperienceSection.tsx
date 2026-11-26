"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  GraduationCap,
  Code2,
  Video,
  Briefcase,
  MapPin,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { portfolio, type Experience, type Education } from "@/data/portfolio";
import {
  fadeUp,
  slideInLeft,
  slideInRight,
  staggerContainer,
} from "@/lib/motion";

interface HighlightItem {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  description: string;
  icon: LucideIcon;
}

const HIGHLIGHT_ITEMS: HighlightItem[] = [
  {
    id: "education",
    title: "Bachelor in Computer Science",
    subtitle: "Education",
    date: "Nov 2020 – Jun 2026",
    description:
      "Pursuing a degree in Computer Science with a focus on modern web development, software architecture, data analytics, and AI fundamentals.",
    icon: GraduationCap,
  },
  {
    id: "industry-experience",
    title: "Web Development",
    subtitle: "PNInfosys",
    date: "Nov 2023 – Mar 2024",
    description:
      "Built and maintained responsive web interfaces, worked on frontend and full-stack features, and collaborated on real-world web development workflows.",
    icon: Code2,
  },
  {
    id: "freelance-content",
    title: "Freelance Web Developer & Content Creator",
    subtitle: "YouTube & Instagram",
    date: "Jul 2024 – Dec 2025",
    description:
      "Delivered freelance web design and frontend projects for clients while producing AI, tech, and high-retention video content across YouTube and Instagram.",
    icon: Video,
  },
];

type TimelineItem =
  | { type: "experience"; data: Experience }
  | { type: "education"; data: Education };

function buildTimeline(): TimelineItem[] {
  const items: TimelineItem[] = [
    ...portfolio.experience.map(
      (e) => ({ type: "experience" as const, data: e })
    ),
    ...portfolio.education.map(
      (e) => ({ type: "education" as const, data: e })
    ),
  ];

  // Sort chronologically by start date (most recent first)
  items.sort((a, b) => {
    const getDate = (item: TimelineItem) => {
      const dateStr = item.data.startDate;
      const parts = dateStr.split(" ");
      const months: Record<string, number> = {
        Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4, Jun: 5,
        Jul: 6, Aug: 7, Sep: 8, Oct: 9, Nov: 10, Dec: 11,
      };
      return new Date(parseInt(parts[1]), months[parts[0]] || 0);
    };
    return getDate(b).getTime() - getDate(a).getTime();
  });

  return items;
}

function TimelineNode() {
  return (
    <div className="relative z-10 flex h-10 w-10 items-center justify-center">
      <motion.div
        initial={{
          scale: 0.8,
          backgroundColor: "var(--surface)",
          borderColor: "var(--border-color)",
        }}
        whileInView={{
          scale: 1.2,
          backgroundColor: "var(--accent)",
          borderColor: "var(--accent)",
          boxShadow: "0 0 16px rgba(143, 191, 134, 0.5)",
        }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.4 }}
        className="h-3.5 w-3.5 rounded-full border-2 transition-all"
      />
    </div>
  );
}

export function ExperienceSection() {
  const reduced = useReducedMotion();
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 80%", "end 20%"],
  });
  const beamHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  const timeline = buildTimeline();

  return (
    <section
      id="experience"
      className="relative px-4 sm:px-6 lg:px-8 pt-28 pb-20 scroll-mt-24"
      aria-labelledby="experience-heading"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <motion.div
          variants={staggerContainer()}
          initial={reduced ? false : "hidden"}
          whileInView={reduced ? undefined : "visible"}
          viewport={{ once: true, amount: 0.1 }}
          className="mb-14 text-center sm:mb-16"
        >
          <motion.span
            variants={fadeUp}
            className="font-mono text-xs uppercase tracking-widest text-accent"
          >
            Journey & Background
          </motion.span>
          <motion.h2
            variants={fadeUp}
            id="experience-heading"
            className="mt-3 font-display text-3xl font-bold sm:text-4xl md:text-5xl"
          >
            Experience & Education
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="mx-auto mt-4 max-w-2xl text-sm sm:text-base text-neutral-400"
          >
            A blend of academic foundations, real-world industry engineering, and creative AI-driven development.
          </motion.p>
        </motion.div>

        {/* 1. Three Highlight Experience Cards */}
        <motion.div
          variants={staggerContainer(0.1)}
          initial={reduced ? false : "hidden"}
          whileInView={reduced ? undefined : "visible"}
          viewport={{ once: true, amount: 0.05 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch mb-20"
        >
          {HIGHLIGHT_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.id}
                variants={fadeUp}
                className="h-full flex"
              >
                <SpotlightCard className="group w-full h-full flex flex-col justify-between rounded-2xl border border-white/10 !bg-neutral-900/60 p-6 transition-all duration-300 hover:border-emerald-400/40">
                  <div className="flex h-full flex-col justify-between gap-6">
                    {/* Top Content: Icon, Date Badge, Titles & Description */}
                    <div>
                      {/* Top Header Row with Icon and Date Pill Badge */}
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-accent/20 bg-accent/10 text-accent transition-colors duration-300 group-hover:border-emerald-400/40 group-hover:bg-emerald-400/10 group-hover:text-emerald-400">
                          <Icon className="h-5 w-5" />
                        </div>
                        <span className="inline-flex items-center rounded-full border border-accent/20 bg-accent/10 px-3 py-1 font-mono text-xs font-medium text-accent transition-colors duration-300 group-hover:border-emerald-400/30 group-hover:bg-emerald-400/10 group-hover:text-emerald-400">
                          {item.date}
                        </span>
                      </div>

                      {/* Subtitle / Category Tag */}
                      <div className="mt-5">
                        <span className="font-mono text-xs font-semibold uppercase tracking-wider text-accent/90">
                          {item.subtitle}
                        </span>
                        <h3 className="mt-1 font-display text-xl font-semibold leading-snug tracking-tight text-white">
                          {item.title}
                        </h3>
                      </div>

                      {/* Description */}
                      <p className="mt-3 text-sm leading-relaxed text-neutral-300">
                        {item.description}
                      </p>
                    </div>

                    {/* Subtle Bottom Accent Line */}
                    <div className="pt-2">
                      <div className="h-px w-full bg-white/5 transition-colors duration-300 group-hover:bg-emerald-400/20" />
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </motion.div>

        {/* 2. Detailed Timeline Section Divider */}
        <motion.div
          variants={fadeUp}
          initial={reduced ? false : "hidden"}
          whileInView={reduced ? undefined : "visible"}
          viewport={{ once: true, amount: 0.1 }}
          className="mb-14 text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-surface/50 px-4 py-1.5 backdrop-blur-sm">
            <Sparkles className="h-4 w-4 text-accent" />
            <span className="font-mono text-xs uppercase tracking-wider text-neutral-300">
              Full Chronological Career & Academic History
            </span>
          </div>
        </motion.div>

        {/* 3. Interactive Chronological Timeline */}
        <div ref={timelineRef} className="relative mx-auto max-w-5xl">
          {/* Animated gradient beam line */}
          <div className="absolute left-5 top-0 bottom-0 w-px bg-[var(--border-color)] md:left-1/2 md:-translate-x-px">
            <motion.div
              className="w-full bg-gradient-to-b from-accent via-accent/50 to-transparent"
              style={{ height: beamHeight }}
            />
          </div>

          {/* Timeline Nodes & Cards */}
          <div className="space-y-12">
            {timeline.map((item, index) => {
              const isLeft = index % 2 === 0;
              const isExperience = item.type === "experience";
              const data = item.data;

              return (
                <motion.div
                  key={data.id}
                  variants={isLeft ? slideInLeft : slideInRight}
                  initial={reduced ? false : "hidden"}
                  whileInView={reduced ? undefined : "visible"}
                  viewport={{ once: true, amount: 0.1 }}
                  className={`relative flex items-start gap-4 md:gap-8 ${
                    isLeft ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Mobile timeline node */}
                  <div className="md:hidden">
                    <TimelineNode />
                  </div>

                  {/* Timeline Card */}
                  <div className="flex-1 md:w-[calc(50%-40px)]">
                    <SpotlightCard className="p-5 sm:p-6 border border-white/10 hover:border-emerald-400/30 transition-colors rounded-2xl bg-surface/80">
                      <div className="flex items-start gap-3.5">
                        <div
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                            isExperience
                              ? "bg-accent/10 text-accent border border-accent/20"
                              : "bg-amber/10 text-amber border border-amber/20"
                          }`}
                        >
                          {isExperience ? (
                            <Briefcase className="h-5 w-5" />
                          ) : (
                            <GraduationCap className="h-5 w-5" />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-display text-base font-semibold leading-snug text-white">
                            {isExperience
                              ? (data as Experience).role
                              : (data as Education).degree}
                          </h3>
                          <p className="mt-0.5 text-sm font-medium text-accent">
                            {isExperience
                              ? (data as Experience).company
                              : (data as Education).institution}
                          </p>
                          <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-neutral-400">
                            <span className="font-mono text-neutral-300">
                              {data.startDate} — {data.endDate}
                            </span>
                            {isExperience && (
                              <span className="flex items-center gap-1 rounded-full border border-white/5 bg-white/5 px-2.5 py-0.5">
                                <MapPin className="h-3 w-3 text-accent" />
                                {(data as Experience).location} ·{" "}
                                <span className="capitalize">{(data as Experience).type}</span>
                              </span>
                            )}
                          </div>
                          {isExperience &&
                            (data as Experience).bullets.length > 0 && (
                              <ul className="mt-3.5 space-y-1.5">
                                {(data as Experience).bullets.map(
                                  (bullet, bi) => (
                                    <li
                                      key={bi}
                                      className="flex items-start gap-2 text-xs sm:text-sm text-neutral-300 leading-relaxed"
                                    >
                                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent/60" />
                                      <span>{bullet}</span>
                                    </li>
                                  )
                                )}
                              </ul>
                            )}
                        </div>
                      </div>
                    </SpotlightCard>
                  </div>

                  {/* Desktop center node */}
                  <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 top-4">
                    <TimelineNode />
                  </div>

                  {/* Spacer for opposite side */}
                  <div className="hidden md:block flex-1 md:w-[calc(50%-40px)]" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
