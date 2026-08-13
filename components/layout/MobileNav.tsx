"use client";

import { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
  navItems: { id: string; label: string }[];
  activeSection: string;
  onNavigate: (id: string) => void;
}

export function MobileNav({
  isOpen,
  onClose,
  navItems,
  activeSection,
  onNavigate,
}: MobileNavProps) {
  const navRef = useRef<HTMLDivElement>(null);
  const firstFocusableRef = useRef<HTMLButtonElement>(null);

  // Lock body scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      // Focus first element
      setTimeout(() => firstFocusableRef.current?.focus(), 100);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Close on Escape
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[150] lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Drawer */}
          <motion.div
            ref={navRef}
            className="fixed top-0 right-0 bottom-0 w-[280px] max-w-[80vw] bg-card border-l border-border z-[200] lg:hidden flex flex-col"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
          >
            {/* Close button */}
            <div className="flex items-center justify-end p-4">
              <button
                ref={firstFocusableRef}
                onClick={onClose}
                className="flex items-center justify-center w-10 h-10 rounded-lg border border-border hover:border-accent-light hover:bg-accent-subtle transition-colors cursor-pointer"
                aria-label="Close navigation menu"
              >
                <X size={18} className="text-foreground" />
              </button>
            </div>

            {/* Nav items */}
            <nav className="flex flex-col gap-1 px-4 mt-4" aria-label="Mobile navigation">
              {navItems.map((item, index) => (
                <motion.button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  className={`text-left px-4 py-3 rounded-lg text-base font-medium transition-colors cursor-pointer ${
                    activeSection === item.id
                      ? "text-accent bg-accent-subtle"
                      : "text-secondary hover:text-foreground hover:bg-accent-subtle"
                  }`}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  aria-current={
                    activeSection === item.id ? "true" : undefined
                  }
                >
                  <span className="text-mono text-xs text-accent mr-3 opacity-60">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {item.label}
                </motion.button>
              ))}
            </nav>

            {/* Footer decoration */}
            <div className="mt-auto p-6 border-t border-border">
              <p className="text-xs text-muted font-mono">
                &copy; {new Date().getFullYear()} S.DHEVATAMIL
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
