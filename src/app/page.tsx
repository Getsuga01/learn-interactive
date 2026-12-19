import { Metadata } from "next";
import { Hero } from "@/components/hero";
import { CourseGrid } from "@/components/course-grid";
import { Features } from "@/components/features";
import { Stats } from "@/components/stats";
import { Testimonials } from "@/components/testimonials";
import { CTA } from "@/components/cta";
import { Footer } from "@/components/footer";

export const metadata: Metadata = {
  title: "Interactive Learning Platform",
  description: "Master new skills with interactive lessons, gamified progress tracking, and a vibrant community of learners.",
};

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Hero />
      <Stats />
      <CourseGrid />
      <Features />
      <Testimonials />
      <CTA />
      <Footer />
    </main>
  );
}