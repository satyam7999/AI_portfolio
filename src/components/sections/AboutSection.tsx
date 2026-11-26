"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Sparkles } from "lucide-react";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { CountUp } from "@/components/ui/CountUp";
import { portfolio } from "@/data/portfolio";
import {
  fadeUp,
  staggerContainer,
  VIEWPORT_ONCE,
} from "@/lib/motion";

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative px-4 sm:px-6 lg:px-8 pt-28 pb-20 scroll-mt-24"
      aria-labelledby="about-heading"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section header */}
        <motion.div
          variants={staggerContainer()}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="mb-12 text-center sm:mb-16"
        >
          <motion.span
            variants={fadeUp}
            className="font-mono text-xs uppercase tracking-widest text-accent"
          >
            About me
          </motion.span>
          <motion.h2
            variants={fadeUp}
            id="about-heading"
            className="mt-3 font-display text-3xl font-bold sm:text-4xl md:text-5xl"
          >
            Who I am
          </motion.h2>
        </motion.div>

        {/* Bento Grid — Story & Photo */}
        <motion.div
          variants={staggerContainer(0.08)}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12"
        >
          {/* Story Card — 7 cols on lg */}
          <motion.div variants={fadeUp} className="h-full lg:col-span-7">
            <SpotlightCard className="flex h-full flex-col justify-between border border-white/10 p-6 transition-colors hover:border-emerald-400/30 sm:p-8">
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-accent" />
                  <h3 className="font-display text-lg font-semibold text-white">
                    My Story
                  </h3>
                </div>
                <div className="space-y-4 text-sm leading-relaxed text-neutral-300 sm:text-base">
                  <p>
                    I&apos;m a passionate and versatile AI & Web Technology enthusiast driven by a deep curiosity about how intelligent systems work and how they can be built from the ground up. My journey began with self-learning foundational machine learning and deep learning techniques—including neural networks, natural language processing, and generative AI. Through consistent practice and research, I&apos;ve developed strong theoretical understanding and hands-on experience that allow me to contribute meaningfully to AI-driven projects.
                  </p>
                  <p>
                    As a{" "}
                    <span className="font-medium text-white">
                      React.js and Next.js
                    </span>{" "}
                    developer, I specialize in building responsive, modern web applications with clean architecture and efficient performance. I enjoy turning complex ideas into sleek, interactive digital experiences, whether for personal projects, freelance clients, or collaborative efforts.
                  </p>
                  <p>
                    My commitment to continuous learning is reflected in my certifications—I hold{" "}
                    <span className="font-medium text-white">
                      four Oracle certifications in AI and Cloud
                    </span>{" "}
                    (earned in 2025), including Oracle Generative AI Professional, along with AWS Cloud Foundations and Celonis Process Mining certifications. These credentials demonstrate my cross-domain expertise across AI, cloud infrastructure, and enterprise technology.
                  </p>
                  <p>
                    Beyond certifications, I actively create{" "}
                    <span className="font-medium text-white">
                      AI-focused content on YouTube
                    </span>
                    , breaking down complex topics for a broader audience. I believe in learning by teaching, and my channel serves as both a creative outlet and a way to give back to the tech community. Whether it&apos;s building real-world AI tools, crafting modern UIs, or sharing knowledge online—I&apos;m always building, always learning.
                  </p>
                </div>
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Profile Photo Card — 5 cols on lg */}
          <motion.div variants={fadeUp} className="h-full lg:col-span-5">
            <div className="group relative min-h-[380px] h-full overflow-hidden rounded-2xl border border-white/10 bg-surface">
              <Image
                src="/profile.jpg"
                alt="Satyam Saxena"
                fill
                className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 1024px) 100vw, 42vw"
                priority
              />
              {/* Subtle bottom dark gradient overlay */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

              {/* Glassmorphic status badge */}
              <div className="absolute bottom-4 left-4 z-10 flex items-center gap-2 rounded-full border border-white/10 bg-black/50 px-3.5 py-1.5 backdrop-blur-md">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping-slow rounded-full bg-accent opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                </span>
                <span className="text-xs font-medium text-white/90">
                  Open to Freelance & Collaborations
                </span>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* 3-column Stat Row below */}
        <motion.div
          variants={staggerContainer(0.08)}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="mt-6 sm:mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3"
        >
          {portfolio.stats.map((stat) => (
            <motion.div key={stat.label} variants={fadeUp}>
              <SpotlightCard className="flex flex-col items-center justify-center p-6 text-center border border-white/10 hover:border-emerald-400/30 transition-colors sm:p-8">
                <div className="font-display text-4xl font-bold text-accent sm:text-5xl">
                  <CountUp end={stat.value} suffix={stat.suffix} />
                </div>
                <p className="mt-2 text-sm font-medium text-neutral-300">
                  {stat.label}
                </p>
              </SpotlightCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
