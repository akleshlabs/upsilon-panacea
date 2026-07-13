"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { siteConfig, navLinks } from "@/data/content";
import Link from "next/link";

/**
 * Sticky header with glassmorphism effect.
 *
 * Behavior:
 * - Starts fully transparent at the top of the page.
 * - On scroll (past 50px), a glass background fades in.
 * - Mobile: Hamburger menu reveals a full-screen overlay with nav links.
 *
 * Uses motion's AnimatePresence for smooth mount/unmount transitions
 * on the mobile menu.
 */
export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Toggle glass effect after scrolling 50px
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu when a nav link is clicked
  const handleNavClick = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      {/* ─── Top Banner ─── */}
      {/* <div className="relative z-50 w-full bg-primary/10 border-b border-primary/20 py-1.5 text-center">
        <span className="text-xs font-semibold tracking-[0.2em] uppercase text-primary">
          {siteConfig.Slogan}
        </span>
      </div> */}

      {/* ─── Main Navigation ─── */}
      <header
        className={cn(
          "fixed top-2 left-0 right-0 z-40 transition-all duration-500",
          isScrolled ? "glass shadow-lg shadow-black/20" : "bg-transparent",
        )}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          {/* Brand Logo */}
          <a href="#" className="flex items-center gap-2">
            {/* Abstract logo mark using CSS */}
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <span className="text-sm font-bold text-primary-foreground">
                U
              </span>
            </div>
            <span className="hidden text-sm font-semibold tracking-wide text-foreground sm:block">
              {siteConfig.shortName}
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-lg px-4 py-2 text-sm font-medium text-foreground/70 transition-colors duration-200 hover:bg-foreground/5 hover:text-foreground"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Desktop CTA */}
          <Link href="/get-started" onClick={handleNavClick}>
            <Button variant="default" size="sm">
              Get Started
            </Button>
          </Link>

          {/* Mobile Menu Toggle */}
          <button
            className="rounded-lg p-2 text-foreground md:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>
      </header>

      {/* ─── Mobile Menu Overlay ─── */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className="fixed inset-0 z-30 flex flex-col items-center justify-center gap-6 bg-background/95 backdrop-blur-xl md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {navLinks.map((link, index) => (
              <motion.a
                key={link.href}
                href={link.href}
                className="text-2xl font-semibold text-foreground"
                onClick={handleNavClick}
                // Stagger the entrance animation for each link
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ delay: index * 0.08, duration: 0.3 }}
              >
                {link.label}
              </motion.a>
            ))}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: navLinks.length * 0.08, duration: 0.3 }}
            >
              <Button variant="default" size="lg" onClick={handleNavClick}>
                Get Started
              </Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
