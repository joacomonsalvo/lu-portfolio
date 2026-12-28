"use client";

import { useEffect } from "react";

/**
 * Gives the page the colors of the section on screen.
 *
 * Every <ColorSection> holds an invisible mark, shifted up by half a screen, so
 * the first mark still in view belongs to the current section. An observer
 * watches the marks, so nothing runs on each scroll frame.
 *
 * The page, the navbar and the browser's own bars are painted in the same step
 * to keep them in sync on iOS.
 */
export function useGroundColor() {
  useEffect(() => {
    const root = document.documentElement;
    const navbar = document.querySelector<HTMLElement>("[data-navbar]");
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("[data-ground]"),
    );
    const inView = new Set<HTMLElement>();
    let current: HTMLElement | undefined = sections[0];

    const paint = ({ dataset: { ground = "", ink = "" } }: HTMLElement) => {
      root.style.setProperty("--ground", ground);
      root.style.setProperty("--ink", ink);
      root.style.backgroundColor = ground;
      document.body.style.backgroundColor = ground;
      if (navbar) navbar.style.backgroundColor = ground;
      document
        .querySelector('meta[name="theme-color"]')
        ?.setAttribute("content", ground);
    };

    const observer = new IntersectionObserver((entries) => {
      for (const { isIntersecting, target } of entries) {
        const section = target.closest<HTMLElement>("[data-ground]");
        if (!section) continue;
        if (isIntersecting) inView.add(section);
        else inView.delete(section);
      }
      const next = sections.find((section) => inView.has(section));
      if (next && next !== current) {
        current = next;
        paint(next);
      }
    });

    document
      .querySelectorAll("[data-ground-mark]")
      .forEach((mark) => observer.observe(mark));

    return () => observer.disconnect();
  }, []);
}
