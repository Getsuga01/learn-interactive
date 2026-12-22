"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, Sparkles, Zap, Target, Users, Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useRevealOnMount } from "@/lib/gsap";

export function Hero() {
  const h1Ref = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useRevealOnMount(h1Ref, {
    duration: 0.8,
    delay: 0.2,
    ease: [0.16, 1, 0.3, 1],
    y: 30,
    opacity: 0,
  });

  useRevealOnMount(subRef, {
    duration: 0.8,
    delay: 0.4,
    ease: [0.16, 1, 0.3, 1],
    y: 20,
    opacity: 0,
  });

  useRevealOnMount(ctaRef, {
    duration: 0.8,
    delay: 0.6,
    ease: [0.16, 1, 0.3, 1],
    y: 20,
    opacity: 0,
  });

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
      <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />

      {/* Glow orbs for AI-native feel */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-float" style={{ animationDelay: "2s" }} />

      <motion.div
        className="relative container-custom px-4 md:px-8 lg:px-16 z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <div className="max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1, duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
            className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full mb-8 border border-border/50"
          >
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="text-body-sm font-medium text-foreground tracking-wider uppercase font-sans">
              New: AI-Powered Learning Paths
            </span>
          </motion.div>

          <motion.div ref={h1Ref} className="relative">
            <h1 className="text-display-xl font-sans font-bold tracking-tight mb-6 text-balance leading-[1.05]">
              Learn <span className="gradient-text">Interactively</span>, Not Passively
            </h1>
          </motion.div>

          <motion.p ref={subRef} className="text-body-lg text-muted-foreground max-w-2xl mx-auto mb-10 text-pretty leading-relaxed">
            Interactive lessons, real-time feedback, and gamified progress tracking.
            Join 50,000+ learners mastering skills that matter.
          </motion.p>

          <motion.div ref={ctaRef} className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <Button size="xl" className="group" asChild>
              <a href="/courses">
                <span>Start Learning Free</span>
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </a>
            </Button>
            <Button variant="ghost" size="xl" asChild>
              <a href="/how-it-works">How It Works</a>
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center justify-center gap-6 md:gap-8"
          >
            <TrustBadge icon={Users} label="50K+ Learners" />
            <TrustBadge icon={Target} label="94% Completion Rate" />
            <TrustBadge icon={Zap} label="Real-time Feedback" />
            <TrustBadge icon={Trophy} label="Gamified Progress" />
          </motion.div>
        </div>
      </motion.div>

      <ScrollIndicator />
    </section>
  );
}

function TrustBadge({ icon: Icon, label }: { icon: React.ComponentType<{ className?: string }>; label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 glass rounded-full border border-border/50">
      <Icon className="h-3.5 w-3.5 text-primary" />
      <span className="font-medium text-body-sm font-sans">{label}</span>
    </span>
  );
}

function ScrollIndicator() {
  return (
    <motion.div
      className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground/50"
      animate={{ y: [0, 10, 0] }}
      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
    >
      <span className="text-caption uppercase tracking-wider font-sans">Scroll</span>
      <div className="w-0.5 h-6 bg-border" />
    </motion.div>
  );
}
