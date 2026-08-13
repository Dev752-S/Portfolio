"use client";

import { useState, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Shield } from "lucide-react";
import { MobileNav } from "@/components/layout/MobileNav";
import { useActiveSection } from "@/lib/hooks/useActiveSection";

const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "certifications", label: "Certifications" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const activeSection = useActiveSection();
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);

    if (pathname === "/") {
      if (id === "home") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }
    } else {
      router.push(`/#${id}`);
    }
  };

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-[100] transition-all duration-300 bg-transparent"
        role="banner"
      >
        <nav
          className="container flex items-center justify-between h-16 md:h-[72px]"
          role="navigation"
          aria-label="Main navigation"
        >
          {/* Logo */}
          <button
            onClick={() => scrollToSection("home")}
            className="flex items-center gap-2 group cursor-pointer"
            aria-label="Go to top"
          >
            <Shield
              size={24}
              className="text-accent transition-transform duration-300 group-hover:scale-110"
            />
            <span className="text-lg font-bold tracking-tight text-foreground">
              DHEVA TAMIL S
            </span>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`px-3 py-2 text-sm font-medium transition-all duration-200 rounded-md cursor-pointer ${
                  activeSection === item.id
                    ? "text-accent font-semibold bg-accent-subtle"
                    : "text-tertiary hover:text-foreground hover:bg-accent-subtle/50"
                }`}
                aria-current={
                  activeSection === item.id ? "true" : undefined
                }
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden flex flex-col justify-center items-center w-10 h-10 gap-[5px] rounded-lg border border-border transition-colors hover:border-accent-light hover:bg-accent-subtle cursor-pointer"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
          >
            <span
              className={`block w-4 h-[1.5px] bg-foreground transition-all duration-300 ${
                mobileMenuOpen
                  ? "rotate-45 translate-y-[6.5px]"
                  : ""
              }`}
            />
            <span
              className={`block w-4 h-[1.5px] bg-foreground transition-all duration-300 ${
                mobileMenuOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`block w-4 h-[1.5px] bg-foreground transition-all duration-300 ${
                mobileMenuOpen
                  ? "-rotate-45 -translate-y-[6.5px]"
                  : ""
              }`}
            />
          </button>
        </nav>
      </header>

      <MobileNav
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        navItems={navItems}
        activeSection={activeSection}
        onNavigate={scrollToSection}
      />
    </>
  );
}
