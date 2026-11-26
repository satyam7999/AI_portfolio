"use client";

import { motion } from "framer-motion";
import { Award, Trophy } from "lucide-react";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { portfolio } from "@/data/portfolio";
import {
  fadeUp,
  staggerContainer,
  VIEWPORT_ONCE,
} from "@/lib/motion";

export function CertificationsSection() {
  return (
    <section
      id="certifications"
      className="relative px-4 py-24 sm:py-32"
      aria-labelledby="certifications-heading"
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
            Credentials
          </motion.span>
          <motion.h2
            variants={fadeUp}
            id="certifications-heading"
            className="mt-3 font-display text-3xl font-bold sm:text-4xl md:text-5xl"
          >
            Certifications & Achievements
          </motion.h2>
        </motion.div>

        {/* Certifications */}
        <motion.div
          variants={staggerContainer(0.08)}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {portfolio.certifications.map((cert) => (
            <motion.div key={cert.id} variants={fadeUp}>
              <SpotlightCard className="flex h-full items-start gap-4 p-6">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
                  <Award className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-sm font-semibold leading-snug">
                    {cert.title}
                  </h3>
                  <p className="mt-1 text-xs text-muted">
                    {cert.issuer}
                    {cert.year && ` · ${cert.year}`}
                  </p>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </motion.div>

        {/* Achievements */}
        {portfolio.achievements.length > 0 && (
          <motion.div
            variants={staggerContainer(0.1)}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            {portfolio.achievements.map((ach) => (
              <motion.div key={ach.id} variants={fadeUp}>
                <SpotlightCard className="flex h-full items-start gap-4 border-amber/20 p-6">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber/10 text-amber">
                    <Trophy className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-sm font-semibold leading-snug">
                      {ach.title}
                    </h3>
                    <p className="mt-1 text-xs text-muted">
                      {ach.description}
                    </p>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
}
