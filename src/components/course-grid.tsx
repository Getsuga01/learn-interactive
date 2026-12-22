"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { useRef } from "react";
import { CourseCard, type Course } from "./course-card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useStaggerReveal, useRevealOnMount } from "@/lib/gsap";

const sampleCourses: Course[] = [
  {
    id: "1",
    title: "React Three Fiber Masterclass",
    shortDesc: "Build stunning 3D web experiences with React Three Fiber, Drei, and GSAP",
    instructor: { name: "Sarah Chen", avatar: "/avatars/sarah.jpg" },
    thumbnail: "/thumbnails/r3f.jpg",
    level: "INTERMEDIATE",
    duration: 12.5,
    lessons: 48,
    students: 3240,
    rating: 4.9,
    price: 89,
    category: "Web Development",
    tags: ["React", "Three.js", "GSAP", "WebGL"],
    progress: 0,
  },
  {
    id: "2",
    title: "TypeScript for JavaScript Developers",
    shortDesc: "Master TypeScript from basics to advanced patterns with real-world projects",
    instructor: { name: "Marcus Johnson", avatar: "/avatars/marcus.jpg" },
    thumbnail: "/thumbnails/ts.jpg",
    level: "BEGINNER",
    duration: 8,
    lessons: 36,
    students: 12800,
    rating: 4.8,
    price: 59,
    category: "Programming",
    tags: ["TypeScript", "JavaScript", "Node.js", "React"],
    progress: 0,
  },
  {
    id: "3",
    title: "Advanced Next.js 15 Patterns",
    shortDesc: "Server Components, Server Actions, Streaming, and modern data fetching",
    instructor: { name: "Emily Rodriguez", avatar: "/avatars/emily.jpg" },
    thumbnail: "/thumbnails/nextjs.jpg",
    level: "ADVANCED",
    duration: 15,
    lessons: 52,
    students: 5600,
    rating: 4.9,
    price: 129,
    category: "Web Development",
    tags: ["Next.js", "React", "TypeScript", "PostgreSQL"],
    progress: 0,
  },
  {
    id: "4",
    title: "Database Design & Optimization",
    shortDesc: "PostgreSQL, indexing strategies, query optimization, and scaling patterns",
    instructor: { name: "David Park", avatar: "/avatars/david.jpg" },
    thumbnail: "/thumbnails/db.jpg",
    level: "INTERMEDIATE",
    duration: 10,
    lessons: 32,
    students: 4100,
    rating: 4.7,
    price: 79,
    category: "Backend",
    tags: ["PostgreSQL", "SQL", "Performance", "Architecture"],
    progress: 0,
  },
  {
    id: "5",
    title: "Building AI-Powered Applications",
    shortDesc: "RAG, agents, vector databases, and production LLM integration patterns",
    instructor: { name: "Lisa Wang", avatar: "/avatars/lisa.jpg" },
    thumbnail: "/thumbnails/ai.jpg",
    level: "ADVANCED",
    duration: 18,
    lessons: 60,
    students: 2800,
    rating: 4.9,
    price: 149,
    category: "AI/ML",
    tags: ["Python", "LangChain", "Vector DB", "OpenAI"],
    progress: 0,
  },
  {
    id: "6",
    title: "DevOps & Platform Engineering",
    shortDesc: "Kubernetes, GitOps, observability, and developer platform design",
    instructor: { name: "Alex Turner", avatar: "/avatars/alex.jpg" },
    thumbnail: "/thumbnails/devops.jpg",
    level: "INTERMEDIATE",
    duration: 14,
    lessons: 44,
    students: 3900,
    rating: 4.8,
    price: 119,
    category: "DevOps",
    tags: ["Kubernetes", "Terraform", "Prometheus", "ArgoCD"],
    progress: 0,
  },
];

export function CourseGrid() {
  const gridRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLHeadingElement>(null);

  const { refs: cardRefs } = useStaggerReveal(sampleCourses.length, {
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
    <section id="courses" className="section">
      <div className="container-custom">
        <div ref={headerRef} className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div>
            <h2 className="text-display-md font-display font-bold mb-2">Explore Courses</h2>
            <p className="text-body-lg text-muted-foreground">Hand-crafted by industry experts. Updated for 2024.</p>
          </div>
          <div className="flex items-center gap-4">
            <select className="input w-auto px-4 py-2 text-body-sm" aria-label="Filter by category">
              <option value="all">All Categories</option>
              <option value="web">Web Development</option>
              <option value="backend">Backend</option>
              <option value="ai">AI/ML</option>
              <option value="devops">DevOps</option>
              <option value="programming">Programming</option>
            </select>
            <Button variant="outline" size="sm" asChild>
              <a href="/courses">View All →</a>
            </Button>
          </div>
        </div>

        <div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          role="list"
          aria-label="Course catalog"
        >
          {sampleCourses.map((course, index) => (
            <motion.article
              ref={(el) => {
                cardRefs.current[index] = el as HTMLElement | null;
              }}
              key={course.id}
              className="opacity-0"
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
            >
              <CourseCard course={course} />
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
          <Button variant="outline" size="lg" asChild>
            <a href="/courses">Browse All 500+ Courses →</a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}