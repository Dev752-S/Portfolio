"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const SECTION_IDS = [
  "home",
  "about",
  "skills",
  "projects",
  "experience",
  "certifications",
];

export function useActiveSection(): string {
  const [activeSection, setActiveSection] = useState("home");
  const pathname = usePathname();

  useEffect(() => {
    // On subpages (e.g. /projects/[slug]), mark "projects" as active
    if (pathname && pathname.startsWith("/projects")) {
      setActiveSection("projects");
      return;
    }

    // Only run section observation on the home page
    if (pathname !== "/") {
      return;
    }

    const handleScroll = () => {
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;

      // Top of page
      if (scrollY < 80) {
        setActiveSection("home");
        return;
      }

      // Bottom of page — ensure Certifications section gets highlighted
      if (windowHeight + scrollY >= documentHeight - 80) {
        setActiveSection("certifications");
        return;
      }
    };

    const observers: IntersectionObserver[] = [];

    SECTION_IDS.forEach((id) => {
      const element = document.getElementById(id);
      if (!element) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const scrollY = window.scrollY;
              const windowHeight = window.innerHeight;
              const documentHeight = document.documentElement.scrollHeight;

              // Don't override bottom-of-page check if at the very end
              if (windowHeight + scrollY < documentHeight - 80) {
                setActiveSection(id);
              }
            }
          });
        },
        {
          rootMargin: "-20% 0px -35% 0px",
          threshold: 0.1,
        }
      );

      observer.observe(element);
      observers.push(observer);
    });

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      observers.forEach((observer) => observer.disconnect());
      window.removeEventListener("scroll", handleScroll);
    };
  }, [pathname]);

  return activeSection;
}
