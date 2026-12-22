"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { useRef } from "react";
import {
  Zap,
  Brain,
  Gamepad2,
  Users,
  Smartphone,
  Award,
  BookOpen,
  MessageCircle,
  ArrowUpRight,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useStaggerReveal, useRevealOnMount } from "@/lib/gsap";

const features = [
  {
    icon: Zap,
    title: "Interactive Lessons",
    description: "Code in-browser, manipulate 3D models, and solve real problems. Not just videos — hands-on practice.",
    highlight: "In-browser IDE",
  },
  {
    icon: Brain,
    title: "AI Learning Paths",
    description: "Personalized curriculum based on your goals, background, and pace. Adapts as you progress.",
    highlight: "GPT-4 powered",
  },
  {
    icon: Gamepad2,
    title: "Gamified Progress",
    description: "XP, levels, streaks, achievements, and leaderboards. Learning that feels like your favorite game.",
    highlight: "50+ achievements",
  },
  {
    icon: Users,
    title: "Learning Communities",
    description: "Study groups, peer code reviews, mentor matching, and collaborative projects. Never learn alone.",
    highlight: "Discord + Forums",
  },
  {
    icon: Smartphone,
    title: "Learn Anywhere",
    description: "Fully responsive with offline sync. Download lessons, practice on mobile, progress syncs instantly.",
    highlight: "PWA + Offline",
  },
  {
    icon: Award,
    title: "Verified Certificates",
    description: "Blockchain-verified completion certificates. Share on LinkedIn, add to resume, prove your skills.",
    highlight: "Tamper-proof",
  },
  {
    icon: BookOpen,
    title: "Expert-Crafted Content",
    description: "Courses by senior engineers from top companies. Real-world patterns, not academic theory.",
    highlight: "Industry vetted",
  },
  {
    icon: MessageCircle,
    title: "Real-time Help",
    description: "AI tutor for instant hints, community Q&A with voting, and weekly instructor office hours.",
    highlight: "24/7 support",
  },
];

export function Features() {
  const gridRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLHeadingElement>(null);

  const { refs: cardRefs } = useStaggerReveal(features.length, {
    duration: 0.5,
    stagger: 0.06,
    ease: "back.out(1.4)",
    y: 16,
    opacity: 0,
    useScrollTrigger: true,
    container: gridRef,
  });

  useRevealOnMount(headerRef, {
    duration: 0.6,
    delay: 0.1,
    ease: "back.out(1.4)",
    y: 20,
    opacity: 0,
  });

  return (
    <section id="features" className="section bg-surface/30">
      <div className="container-custom">
        <div ref={headerRef} className="text-center mb-16">
          <h2 className="text-display-md font-display font-bold mb-4">Why Learners Choose Nexus</h2>
          <p className="text-body-lg text-muted-foreground max-w-2xl mx-auto">
            Built by developers, for developers. Every feature designed to accelerate your growth.
          </p>
        </div>

        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.article
              ref={(el) => {
                cardRefs.current[index] = el as HTMLElement | null;
              }}
              key={feature.title}
              className="group opacity-0"
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
            >
              <FeatureCard feature={feature} />
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeatureCard({ feature }: { feature: typeof features[0] }) {
  const Icon = feature.icon;
  return (
    <div className="card h-full group relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="relative z-10">
        <div className="inline-flex items-center justify-center h-12 w-12 rounded-xl bg-primary/10 text-primary mb-4 group-hover:scale-110 transition-transform duration-300">
          <Icon className="h-6 w-6" />
        </div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-heading-sm font-semibold group-hover:text-primary transition-colors">
            {feature.title}
          </h3>
          <ArrowUpRight className="h-4 w-4 text-muted-foreground/50 group-hover:text-primary group-hover:translate-x-1 transition-all" />
        </div>
        <p className="text-body-sm text-muted-foreground mb-4">{feature.description}</p>
        <span className="inline-flex items-center gap-1 px-2 py-1 text-caption bg-secondary text-secondary-foreground rounded">
          {feature.highlight}
        </span>
      </div>
    </div>
  );
}