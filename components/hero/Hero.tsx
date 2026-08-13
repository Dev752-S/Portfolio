"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import {
  ArrowRight,
  Download,
  Mail,
  Shield,
  Lock,
  Fingerprint,
  FileText,
  FolderKanban,
  Send,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { personalInfo } from "@/data/personal";
import GlareHover from "@/components/ui/GlareHover";
import { CometCard } from "@/components/ui/comet-card";
import GradientText from "@/components/ui/GradientText";
import DepthText from "@/components/ui/DepthText";

import { useReducedMotion } from "@/lib/hooks/useReducedMotion";

export function Hero() {
  const prefersReducedMotion = useReducedMotion();

  const containerVariants: Variants = prefersReducedMotion
    ? { hidden: {}, visible: {} }
    : {
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: { staggerChildren: 0.12, delayChildren: 0.2 },
        },
      };

  const itemVariants: Variants = prefersReducedMotion
    ? { hidden: {}, visible: {} }
    : {
        hidden: { opacity: 0, y: 20 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] },
        },
      };

  const imageVariants: Variants = prefersReducedMotion
    ? { hidden: {}, visible: {} }
    : {
        hidden: { opacity: 0, scale: 0.95, rotate: -3 },
        visible: {
          opacity: 1,
          scale: 1,
          rotate: -3,
          transition: { duration: 0.8, ease: [0.25, 0.1, 0.25, 1] },
        },
      };

  return (
    <section
      id="home"
      className="relative pt-20 md:pt-22 pb-12 overflow-hidden"
      aria-label="Hero section"
    >
      {/* Decorative background elements */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        {/* Top-right shield outline */}
        <div className="absolute top-32 right-[8%] opacity-[0.05]">
          <Shield size={180} strokeWidth={0.5} />
        </div>
        {/* Bottom-left lock */}
        <div className="absolute bottom-24 left-[5%] opacity-[0.04]">
          <Lock size={100} strokeWidth={0.5} />
        </div>
        {/* Corner dots pattern — top right */}
        <svg
          className="absolute top-28 right-[25%] opacity-[0.12]"
          width="80"
          height="80"
          aria-hidden="true"
        >
          <pattern id="dots1" x="0" y="0" width="16" height="16" patternUnits="userSpaceOnUse">
            <circle cx="8" cy="8" r="1.5" fill="currentColor" />
          </pattern>
          <rect width="80" height="80" fill="url(#dots1)" className="text-foreground" />
        </svg>
        {/* Corner dots pattern — bottom left */}
        <svg
          className="absolute bottom-40 left-[12%] opacity-[0.1]"
          width="64"
          height="64"
          aria-hidden="true"
        >
          <pattern id="dots2" x="0" y="0" width="16" height="16" patternUnits="userSpaceOnUse">
            <circle cx="8" cy="8" r="1.5" fill="currentColor" />
          </pattern>
          <rect width="64" height="64" fill="url(#dots2)" className="text-foreground" />
        </svg>
      </div>

      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* LEFT — Polaroid Photo */}
          <div className="order-2 lg:order-1 flex justify-center lg:justify-start">
            <motion.div
              className="relative"
              variants={imageVariants}
              initial="hidden"
              animate="visible"
            >
              <CometCard rotateDepth={12} translateDepth={15}>
                {/* Polaroid frame with tilt */}
                <div className="relative bg-white p-4 rounded-sm shadow-2xl overflow-hidden">
                  {/* Tape effect — top right */}
                  <div
                    className="absolute -top-3 right-6 w-16 h-6 bg-blue-200/50 rotate-12 rounded-sm z-30 shadow-xs"
                    aria-hidden="true"
                  />
                  {/* Tape effect — top left */}
                  <div
                    className="absolute -top-2 left-8 w-14 h-5 bg-amber-100/60 -rotate-6 rounded-sm z-30 shadow-xs"
                    aria-hidden="true"
                  />

                  <div className="relative w-[280px] sm:w-[320px] md:w-[350px] h-[370px] sm:h-[430px] overflow-hidden bg-stone-100 rounded-xs">
                    <Image
                      src="/images/profile.png"
                      alt="S. Dhevatamil — Developer & Hacker"
                      fill
                      className="object-cover object-top"
                      priority
                      unoptimized
                    />
                  </div>
                </div>
              </CometCard>
            </motion.div>
          </div>

          {/* RIGHT — Content */}
          <motion.div
            className="order-1 lg:order-2"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.h5
              className="text-[32px] sm:text-[36px] md:text-[40px] font-mono text-muted uppercase tracking-wider mb-2 font-bold leading-tight"
              variants={itemVariants}
            >
              HELLO,I&apos;M
            </motion.h5>

            <motion.div className="mb-4" variants={itemVariants}>
              <DepthText
                text="Dheva Tamil S"
                layers={30}
                depth={2}
                faceColor="#2563eb"
                depthColor="#2563eb"
                tilt={7.5}
                pointerTracking
                smoothing={0.14}
                perspective={900}
                autoOrbit
                orbitSpeed={0.35}
                fontSize="clamp(2rem, 8vw, 4.5rem)"
                fontWeight={900}
                shadow
              />
            </motion.div>

            <motion.div
              className="flex flex-wrap items-center gap-1.5 sm:gap-2.5 mb-8"
              variants={itemVariants}
            >
              <span className="text-[11px] sm:text-xs md:text-sm font-semibold tracking-wide uppercase font-mono px-2.5 py-1 rounded-md bg-accent-subtle border border-accent/20 whitespace-nowrap">
                <GradientText
                  colors={["#40ffaa", "#4079ff", "#40ffaa", "#4079ff", "#40ffaa"]}
                  animationSpeed={3}
                  showBorder={false}
                >
                  FULL STACK DEVELOPER
                </GradientText>
              </span>
              <span className="text-muted font-mono text-xs">•</span>
              <span className="text-[11px] sm:text-xs md:text-sm font-semibold tracking-wide uppercase font-mono px-2.5 py-1 rounded-md bg-accent-subtle border border-accent/20 whitespace-nowrap">
                <GradientText
                  colors={["#00ff87", "#60efff", "#00ff87", "#60efff", "#00ff87"]}
                  animationSpeed={3}
                  showBorder={false}
                >
                  ETHICAL HACKER
                </GradientText>
              </span>
              <span className="text-muted font-mono text-xs">•</span>
              <span className="text-[11px] sm:text-xs md:text-sm font-semibold tracking-wide uppercase font-mono px-2.5 py-1 rounded-md bg-accent-subtle border border-accent/20 whitespace-nowrap">
                <GradientText
                  colors={["#b721ff", "#21d4fd", "#b721ff", "#21d4fd", "#b721ff"]}
                  animationSpeed={3}
                  showBorder={false}
                >
                  SECURITY ANALYST
                </GradientText>
              </span>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-wrap items-center gap-4"
              variants={itemVariants}
            >
              <a href="#projects" className="btn-primary">
                VIEW PROJECTS
                <FolderKanban size={16} className="shrink-0" />
              </a>
              <button
                className="btn-primary"
                onClick={() => {
                  const contactElem = document.getElementById("contact");
                  if (contactElem) {
                    contactElem.scrollIntoView({ behavior: "smooth" });
                  } else {
                    window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
                  }
                }}
              >
                CONNECT
                <Send size={16} className="shrink-0" />
              </button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
