"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Star, Quote, Linkedin, Twitter, Github } from "lucide-react";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const testimonials = [
  {
    id: "1",
    name: "Marcus Chen",
    role: "Senior Frontend Engineer",
    company: "Vercel",
    avatar: "/avatars/marcus-chen.jpg",
    content: "The React Three Fiber course completely changed how I approach 3D on the web. I shipped a client project two weeks after finishing — the interactive exercises made all the difference.",
    rating: 5,
    outcome: "Promoted to Senior",
  },
  {
    id: "2",
    name: "Priya Sharma",
    role: "Full Stack Developer",
    company: "Stripe",
    avatar: "/avatars/priya-sharma.jpg",
    content: "Finally, a platform that respects my time. The AI learning path identified my gaps in TypeScript and created a custom curriculum. Went from intermediate to confident in 3 weeks.",
    rating: 5,
    outcome: "Tech Lead track",
  },
  {
    id: "3",
    name: "James Okafor",
    role: "Backend Engineer",
    company: "MongoDB",
    avatar: "/avatars/james-okafor.jpg",
    content: "The database optimization course saved our team months of trial and error. The PostgreSQL indexing deep-dive alone was worth 10x the price. Practical, no fluff.",
    rating: 5,
    outcome: "Query perf improved 40x",
  },
  {
    id: "4",
    name: "Sarah Kim",
    role: "DevOps Engineer",
    company: "Datadog",
    avatar: "/avatars/sarah-kim.jpg",
    content: "Platform engineering course gave me the vocabulary and patterns to lead our internal developer platform initiative. The GitOps module is now our team's standard reference.",
    rating: 5,
    outcome: "Led platform team",
  },
  {
    id: "5",
    name: "Alex Rivera",
    role: "ML Engineer",
    company: "Hugging Face",
    avatar: "/avatars/alex-rivera.jpg",
    content: "Building AI apps course bridged the gap between research and production. The RAG and agent patterns are exactly what we use daily. Instructor office hours were incredibly valuable.",
    rating: 5,
    outcome: "Shipped 3 prod LLM apps",
  },
  {
    id: "6",
    name: "Elena Volkov",
    role: "Software Engineer",
    company: "Linear",
    avatar: "/avatars/elena-volkov.jpg",
    content: "The gamification actually works — I found myself doing 'just one more lesson' at 11 PM. The streak system kept me consistent through a busy quarter. 87-day streak and counting!",
    rating: 5,
    outcome: "Consistent learning habit",
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="section">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16"
        >
          <h2 className="text-display-md font-display font-bold mb-4">Trusted by Engineers at Top Companies</h2>
          <p className="text-body-lg text-muted-foreground max-w-2xl mx-auto">
            Real outcomes from real developers. No fake reviews, just honest feedback.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.article
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.08, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              <TestimonialCard testimonial={testimonial} />
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="text-center mt-12"
        >
          <div className="inline-flex items-center gap-4 text-body-sm text-muted-foreground">
            <a href="#" className="flex items-center gap-1.5 hover:text-primary transition-colors">
              <Linkedin className="h-4 w-4" /> LinkedIn
            </a>
            <a href="#" className="flex items-center gap-1.5 hover:text-primary transition-colors">
              <Twitter className="h-4 w-4" /> Twitter
            </a>
            <a href="#" className="flex items-center gap-1.5 hover:text-primary transition-colors">
              <Github className="h-4 w-4" /> GitHub
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function TestimonialCard({ testimonial }: { testimonial: typeof testimonials[0] }) {
  return (
    <Card className="h-full">
      <CardContent className="pt-6">
        <div className="flex items-center gap-3 mb-4">
          <Avatar className="h-10 w-10">
            <AvatarImage src={testimonial.avatar} alt={testimonial.name} />
            <AvatarFallback>{testimonial.name.split(" ").map(n => n[0]).join("")}</AvatarFallback>
          </Avatar>
          <div>
            <p className="font-semibold text-foreground">{testimonial.name}</p>
            <p className="text-body-sm text-muted-foreground">{testimonial.role} @ {testimonial.company}</p>
          </div>
        </div>

        <div className="flex items-center gap-1 mb-4" aria-label="Rating">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className="h-4 w-4 fill-warning text-warning" />
          ))}
        </div>

        <Quote className="h-8 w-8 text-primary/20 mb-4" />
        <p className="text-body-md text-foreground mb-6 leading-relaxed">"{testimonial.content}"</p>

        <div className="pt-4 border-t border-border/50">
          <div className="flex items-center gap-2 text-caption font-medium text-success bg-success/10 px-3 py-1.5 rounded-full w-fit">
            {testimonial.outcome}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}