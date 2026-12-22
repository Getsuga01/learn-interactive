"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Clock, Users, Star, BookOpen, Play, Lock } from "lucide-react";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { cn, formatDuration } from "@/lib/utils";

export interface Course {
  id: string;
  title: string;
  shortDesc: string;
  instructor: { name: string; avatar?: string };
  thumbnail?: string;
  level: "BEGINNER" | "INTERMEDIATE" | "ADVANCED";
  duration: number;
  lessons: number;
  students: number;
  rating: number;
  price?: number;
  category: string;
  tags: string[];
  progress: number;
}

interface CourseCardProps {
  course: Course;
}

const levelStyles = {
  BEGINNER: { label: "Beginner", className: "badge-success" },
  INTERMEDIATE: { label: "Intermediate", className: "badge-warning" },
  ADVANCED: { label: "Advanced", className: "badge-accent" },
};

export function CourseCard({ course }: CourseCardProps) {
  const levelInfo = levelStyles[course.level];

  return (
    <Card
      className={cn(
        "group relative overflow-hidden h-full flex flex-col",
        "border-2 border-border hover:border-primary/50 transition-colors duration-300 focus-ring"
      )}
    >
      <div className="relative aspect-video overflow-hidden rounded-xl mb-4">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10" />
        {course.thumbnail ? (
          <motion.img
            src={course.thumbnail}
            alt={course.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <BookOpen className="h-16 w-16 text-muted-foreground/30" />
          </div>
        )}
        <div className="absolute top-3 left-3 flex gap-1.5">
          <span className={cn("badge", levelInfo.className, "border border-white/50")}>{levelInfo.label}</span>
        </div>
        <div className="absolute top-3 right-3">
          {course.price && course.price > 0 ? (
            <span className="badge badge-primary border border-white/50">${course.price}</span>
          ) : (
            <span className="badge badge-success border border-white/50">Free</span>
          )}
        </div>
        <motion.div
          className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          initial={{ scale: 0.9 }}
          animate={{ scale: 1 }}
        >
          <motion.button
            className={cn("btn btn-primary btn-lg glass focus-ring", "border-2 border-white/20 hover:border-white")}
            whileTap={{ scale: 0.95 }}
            whileHover={{ scale: 1.05 }}
          >
            <Play className="h-5 w-5 mr-2" />
            Preview Course
          </motion.button>
        </motion.div>
      </div>

      <div className="flex-1 flex flex-col">
        <div className="flex items-center gap-2 mb-3">
          <span className={cn("badge badge-primary", "border border-primary/30")}>{course.category}</span>
          <div className="flex items-center gap-1 text-body-sm text-muted-foreground">
            <Star className="h-3.5 w-3.5 text-warning fill-current" />
            <span>{course.rating}</span>
            <span className="text-muted-foreground/50">({course.students.toLocaleString()})</span>
          </div>
        </div>

        <h3 className="text-heading-sm font-semibold mb-2 group-hover:text-primary transition-colors duration-200 line-clamp-1">
          {course.title}
        </h3>

        <p className="text-body-sm text-muted-foreground mb-4 line-clamp-2 flex-1">
          {course.shortDesc}
        </p>

        <div className="flex flex-wrap gap-1.5 mb-4">
          {course.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className={cn(
                "px-2 py-0.5 text-caption bg-secondary text-secondary-foreground rounded border border-border/50",
                "hover:bg-primary/10 hover:text-primary transition-colors duration-200"
              )}
            >
              {tag}
            </span>
          ))}
          {course.tags.length > 3 && (
            <span className="px-2 py-0.5 text-caption bg-secondary text-secondary-foreground rounded border border-border/50">
              +{course.tags.length - 3}
            </span>
          )}
        </div>

        <div className="flex items-center gap-4 text-body-sm text-muted-foreground mb-4">
          <span className="flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5" />
            {formatDuration(course.duration * 3600)}
          </span>
          <span className="flex items-center gap-1.5">
            <BookOpen className="h-3.5 w-3.5" />
            {course.lessons} lessons
          </span>
        </div>

        {course.progress > 0 && (
          <div className="mb-4">
            <div className="flex items-center justify-between text-body-sm mb-1.5">
              <span className="text-muted-foreground">Your Progress</span>
              <span className="font-medium text-primary">{Math.round(course.progress)}%</span>
            </div>
            <Progress value={course.progress} className="h-1.5" />
          </div>
        )}

        <div className="flex items-center gap-3 pt-4 border-t border-border/50 mt-auto">
          <Avatar className="h-8 w-8 border-2 border-border">
            <AvatarImage src={course.instructor.avatar} alt={course.instructor.name} />
            <AvatarFallback>{course.instructor.name.split(" ").map(n => n[0]).join("")}</AvatarFallback>
          </Avatar>
          <span className="text-body-sm font-medium text-foreground">{course.instructor.name}</span>
        </div>
      </div>

      <CardFooter className="pt-0 border-t border-border/50">
        <Button
          className={cn("w-full focus-ring", "border-2 border-primary hover:bg-primary hover:text-primary-foreground")}
          variant={course.price && course.price > 0 ? "default" : "success"}
          asChild
        >
          <a href={`/courses/${course.id}`}>
            {course.progress > 0 ? "Continue Learning" : "Start Course"}
          </a>
        </Button>
      </CardFooter>
    </Card>
  );
}
