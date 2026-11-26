"use client";

import { useState, useCallback, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  Send,
  Copy,
  Check,
  Linkedin,
  Globe,
  Mail as MailIcon,
  Phone,
  ArrowUpRight,
} from "lucide-react";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { showToast } from "@/components/ui/Toast";
import { Magnetic } from "@/components/ui/Magnetic";
import { portfolio } from "@/data/portfolio";
import {
  fadeUp,
  staggerContainer,
  VIEWPORT_ONCE,
} from "@/lib/motion";

interface FormData {
  name: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

function validateForm(data: FormData): FormErrors {
  const errors: FormErrors = {};
  if (!data.name.trim()) errors.name = "Name is required";
  if (!data.email.trim()) {
    errors.email = "Email is required";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = "Enter a valid email address";
  }
  if (!data.message.trim()) errors.message = "Message is required";
  else if (data.message.trim().length < 10)
    errors.message = "Message must be at least 10 characters";
  return errors;
}

export function ContactSection() {
  const [form, setForm] = useState<FormData>({
    name: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [copied, setCopied] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    // Clear error on change
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validateForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      showToast("Please fix the form errors", "error");
      return;
    }

    // Open mailto with prefilled data
    const subject = encodeURIComponent(
      `Portfolio Contact from ${form.name}`
    );
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    );
    window.open(
      `mailto:${portfolio.email}?subject=${subject}&body=${body}`,
      "_blank"
    );
    showToast("Opening your email client…", "success");
    setForm({ name: "", email: "", message: "" });
    setErrors({});
  };

  const copyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(portfolio.email);
      setCopied(true);
      showToast("Email copied to clipboard!", "success");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      showToast("Failed to copy email", "error");
    }
  }, []);

  const contactLinks = [
    {
      icon: MailIcon,
      label: "Email",
      value: portfolio.email,
      href: `mailto:${portfolio.email}`,
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: portfolio.linkedinSlug,
      href: portfolio.linkedin,
    },
    {
      icon: Globe,
      label: "Website",
      value: "satyamsaxena.vercel.app",
      href: portfolio.website,
    },
    {
      icon: Phone,
      label: "Contact Direct",
      value: "Connect via LinkedIn / Email",
      href: portfolio.linkedin,
    },
  ];

  return (
    <section
      id="contact"
      className="relative px-4 py-24 sm:py-32"
      aria-labelledby="contact-heading"
    >
      <div className="mx-auto max-w-5xl">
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
            Get in touch
          </motion.span>
          <motion.h2
            variants={fadeUp}
            id="contact-heading"
            className="mt-3 font-display text-3xl font-bold sm:text-4xl md:text-5xl"
          >
            Let&apos;s work together
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="mt-4 text-muted max-w-lg mx-auto"
          >
            Have a project in mind or want to collaborate? Drop me a message!
          </motion.p>
        </motion.div>

        <motion.div
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="grid gap-6 lg:grid-cols-5"
        >
          {/* Contact form */}
          <motion.div variants={fadeUp} className="lg:col-span-3">
            <SpotlightCard className="p-6 sm:p-8">
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-1.5 block text-sm font-medium"
                  >
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? "name-error" : undefined}
                    className="w-full rounded-xl border border-[var(--border-color)] bg-background px-4 py-3 text-sm transition-colors focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                    placeholder="Your name"
                  />
                  {errors.name && (
                    <p
                      id="name-error"
                      role="alert"
                      className="mt-1 text-xs text-red-500"
                    >
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-1.5 block text-sm font-medium"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? "email-error" : undefined}
                    className="w-full rounded-xl border border-[var(--border-color)] bg-background px-4 py-3 text-sm transition-colors focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                    placeholder="your@email.com"
                  />
                  {errors.email && (
                    <p
                      id="email-error"
                      role="alert"
                      className="mt-1 text-xs text-red-500"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="mb-1.5 block text-sm font-medium"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={form.message}
                    onChange={handleChange}
                    aria-invalid={!!errors.message}
                    aria-describedby={
                      errors.message ? "message-error" : undefined
                    }
                    className="w-full resize-none rounded-xl border border-[var(--border-color)] bg-background px-4 py-3 text-sm transition-colors focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                    placeholder="Tell me about your project…"
                  />
                  {errors.message && (
                    <p
                      id="message-error"
                      role="alert"
                      className="mt-1 text-xs text-red-500"
                    >
                      {errors.message}
                    </p>
                  )}
                </div>

                <Magnetic>
                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-8 py-3 text-sm font-semibold text-white transition-all hover:shadow-xl hover:shadow-accent/25 hover:scale-[1.02] active:scale-[0.98] sm:w-auto"
                  >
                    <Send className="h-4 w-4" />
                    Send message
                  </button>
                </Magnetic>
              </form>
            </SpotlightCard>
          </motion.div>

          {/* Contact info */}
          <motion.div
            variants={fadeUp}
            className="space-y-4 lg:col-span-2"
          >
            {/* Copy email */}
            <SpotlightCard className="p-6">
              <p className="mb-3 text-sm font-medium">Quick copy</p>
              <button
                onClick={copyEmail}
                className="flex w-full items-center justify-between rounded-xl border border-[var(--border-color)] bg-background px-4 py-3 text-sm text-muted transition-colors hover:border-accent/30 hover:text-foreground"
                aria-label="Copy email address"
              >
                <span className="truncate">{portfolio.email}</span>
                {copied ? (
                  <Check className="h-4 w-4 shrink-0 text-accent" />
                ) : (
                  <Copy className="h-4 w-4 shrink-0" />
                )}
              </button>
            </SpotlightCard>

            {/* Links */}
            {contactLinks.map((link) => (
              <SpotlightCard key={link.label} className="p-4">
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-sm text-muted transition-colors hover:text-foreground group"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent">
                    <link.icon className="h-4 w-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-muted-foreground">
                      {link.label}
                    </p>
                    <p className="truncate font-medium text-foreground">
                      {link.value}
                    </p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </SpotlightCard>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
