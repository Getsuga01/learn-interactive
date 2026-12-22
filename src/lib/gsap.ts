"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, useCallback, RefObject } from "react";

gsap.registerPlugin(ScrollTrigger);

export function useStaggerReveal(
  itemCount: number,
  options: {
    duration?: number;
    stagger?: number;
    delay?: number;
    ease?: any;
    y?: number;
    opacity?: number;
    useScrollTrigger?: boolean;
    container?: RefObject<HTMLElement | null>;
  } = {}
) {
  const {
    duration = 0.5,
    stagger = 0.06,
    delay = 0,
    ease = "back.out(1.4)",
    y = 16,
    opacity = 0,
    useScrollTrigger = false,
    container,
  } = options;

  const refs = useRef<(HTMLElement | null)[]>([]);

  const reveal = useCallback(() => {
    gsap.from(refs.current.filter(Boolean) as HTMLElement[], {
      opacity,
      y,
      duration,
      stagger: { each: stagger, from: "start", grid: "auto" },
      delay,
      ease,
      ...(useScrollTrigger && container?.current
        ? { scrollTrigger: { trigger: container.current, start: "top 85%", once: true } }
        : {}),
    });
  }, [duration, stagger, delay, ease, y, opacity, useScrollTrigger, container]);

  useEffect(() => {
    if (!useScrollTrigger) {
      reveal();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { refs, reveal };
}

export function useRevealOnMount(
  ref: RefObject<HTMLElement | null>,
  options: {
    duration?: number;
    delay?: number;
    ease?: any;
    y?: number;
    opacity?: number;
  } = {}
) {
  const { duration = 0.6, delay = 0, ease = [0.16, 1, 0.3, 1], y = 20, opacity = 0 } = options;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    gsap.from(el, { opacity, y, duration, delay, ease });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}

export function useCleanupGSAP() {
  useEffect(() => {
    return () => {
      gsap.killTweensOf("*");
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);
}
