"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Users, Award, BookOpen, Clock, TrendingUp, Target } from "lucide-react";
import { cn } from "@/lib/utils";

const stats = [
  { icon: Users, value: "50,000+", label: "Active Learners", change: "+12% this month" },
  { icon: Award, value: "500+", label: "Courses Published", change: "20 new this week" },
  { icon: BookOpen, value: "94%", label: "Completion Rate", change: "Industry leading" },
  { icon: Clock, value: "2M+", label: "Hours Learned", change: "400K this month" },
  { icon: TrendingUp, value: "4.8/5", label: "Avg. Course Rating", change: "From 10K+ reviews" },
  { icon: Target, value: "3.2x", label: "Skill Retention", change: "vs passive learning" },
];

export function Stats() {
  return (
    <section className="py-16 lg:py-24 bg-surface/50 border-y border-border/50">
      <div className="container-custom">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 lg:gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.06, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="text-center"
            >
              <div className="inline-flex items-center justify-center h-14 w-14 rounded-2xl bg-primary/10 text-primary mb-4 mx-auto">
                <stat.icon className="h-7 w-7" />
              </div>
              <div className="text-display-md font-display font-bold text-foreground mb-1">{stat.value}</div>
              <div className="text-body-md text-muted-foreground mb-1">{stat.label}</div>
              <div className="text-caption text-success font-medium">{stat.change}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}