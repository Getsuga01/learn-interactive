"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Github, Twitter, MessageCircle, Linkedin, Mail, Youtube, BookOpen, GraduationCap, Briefcase, Heart } from "lucide-react";
import { cn } from "@/lib/utils";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const navigation = {
    Learn: [
      { label: "Browse Courses", href: "/courses" },
      { label: "Learning Paths", href: "/paths" },
      { label: "Practice Labs", href: "/labs" },
      { label: "Certifications", href: "/certifications" },
      { label: "For Teams", href: "/teams" },
    ],
    Resources: [
      { label: "Documentation", href: "/docs" },
      { label: "API Reference", href: "/docs/api" },
      { label: "Blog", href: "/blog" },
      { label: "Community", href: "/community" },
      { label: "Help Center", href: "/help" },
    ],
    Company: [
      { label: "About Us", href: "/about" },
      { label: "Careers", href: "/careers" },
      { label: "Press", href: "/press" },
      { label: "Partners", href: "/partners" },
      { label: "Contact", href: "/contact" },
    ],
    Legal: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
      { label: "Cookie Policy", href: "/cookies" },
      { label: "Security", href: "/security" },
      { label: "Accessibility", href: "/accessibility" },
    ],
  };

  const socialLinks = [
    { icon: Github, href: "https://github.com/Getsuga01", label: "GitHub" },
    { icon: Twitter, href: "https://twitter.com/getsuga01", label: "Twitter" },
    { icon: MessageCircle, href: "https://discord.gg/example", label: "Discord" },
    { icon: Linkedin, href: "https://linkedin.com/in/getsuga01", label: "LinkedIn" },
    { icon: Youtube, href: "https://youtube.com/@getsuga01", label: "YouTube" },
    { icon: Mail, href: "mailto:hello@nexus-learn.dev", label: "Email" },
  ];

  return (
    <footer className="relative border-t border-border/50 bg-surface/30">
      <div className="container-custom py-16 lg:py-24">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 lg:gap-12 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-2"
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="h-8 w-8 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <BookOpen className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="font-display font-bold text-heading-md">Nexus Learn</span>
            </div>
            <p className="text-body-md text-muted-foreground max-w-xs mb-6">
              Interactive learning platform for developers. Master skills with hands-on practice, AI guidance, and a supportive community.
            </p>
            <div className="flex items-center gap-4">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  className="flex items-center justify-center h-10 w-10 rounded-lg glass text-muted-foreground hover:text-primary hover:scale-110 transition-all duration-fast"
                  aria-label={social.label}
                  whileTap={{ scale: 0.9 }}
                  whileHover={{ scale: 1.1 }}
                >
                  <social.icon className="h-5 w-5" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {Object.entries(navigation).map(([category, links], index) => (
            <motion.nav
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08, duration: 0.5 }}
            >
              <h4 className="font-semibold text-foreground mb-4">{category}</h4>
              <ul className="space-y-3" role="list">
                {links.map((link) => (
                  <li key={link.label}>
                    <motion.a
                      href={link.href}
                      className="text-body-sm text-muted-foreground hover:text-primary transition-colors flex items-center gap-1.5"
                      whileHover={{ x: 4 }}
                    >
                      {link.label}
                      <span className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </motion.a>
                  </li>
                ))}
              </ul>
            </motion.nav>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 border-t border-border/50"
        >
          <p className="text-body-sm text-muted-foreground">
            © {currentYear} Nexus Learn. Built by <a href="https://github.com/Getsuga01" className="text-primary hover:underline">Getsuga01</a>.
            Open source under MIT License.
          </p>
          <div className="flex items-center gap-6 text-body-sm text-muted-foreground">
            <span>Next.js 15</span>
            <span>React 19</span>
            <span>TypeScript</span>
            <span>Tailwind CSS</span>
            <span>Prisma</span>
            <span>PostgreSQL</span>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}