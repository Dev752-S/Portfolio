"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import { useActiveSection } from "@/lib/hooks/useActiveSection";

interface TextGlareProps {
  text: string;
  className?: string;
}

export function TextGlare({ text, className = "" }: TextGlareProps) {
  const [glareKey, setGlareKey] = useState(0);
  const activeSection = useActiveSection();
  const prevActiveSectionRef = useRef<string | null>(null);

  const triggerGlare = useCallback(() => {
    setGlareKey((prev) => prev + 1);
  }, []);

  // Trigger glare on initial page load / mount
  useEffect(() => {
    const timer = setTimeout(() => {
      triggerGlare();
    }, 400);

    return () => clearTimeout(timer);
  }, [triggerGlare]);

  // Trigger glare whenever user navigates back to "home" section
  useEffect(() => {
    if (activeSection === "home" && prevActiveSectionRef.current !== "home" && prevActiveSectionRef.current !== null) {
      triggerGlare();
    }
    prevActiveSectionRef.current = activeSection;
  }, [activeSection, triggerGlare]);

  // Also trigger when clicking home navigation links or hash changes
  useEffect(() => {
    const handleNavigation = () => {
      if (window.location.hash === "#home" || window.location.hash === "" || window.scrollY < 60) {
        triggerGlare();
      }
    };

    window.addEventListener("hashchange", handleNavigation);
    return () => window.removeEventListener("hashchange", handleNavigation);
  }, [triggerGlare]);

  return (
    <span
      className={`glare-text-wrapper inline-block relative select-none cursor-pointer ${className}`}
      onMouseEnter={triggerGlare}
      onClick={triggerGlare}
      title={text}
    >
      <span
        key={`text-${glareKey}`}
        className="glare-text-content animate-glare inline-block text-accent font-extrabold whitespace-nowrap"
      >
        {text}
      </span>
    </span>
  );
}
