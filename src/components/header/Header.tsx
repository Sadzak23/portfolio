"use client";

import { useState, useEffect, type FC } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Download } from "lucide-react";
import Image from "next/image";
import { cv } from "@/data/documents";

const navLinks = [
  { label: "Experience", href: "#experience" },
  { label: "Sentio", href: "#sentio" },
  { label: "Work", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export const Header: FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsMobileMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isMobileMenuOpen]);

  const closeMenu = () => setIsMobileMenuOpen(false);

  return (
    <>
      <header className={`nav ${isScrolled ? "nav--scrolled" : ""}`}>
        <nav className="nav__container" aria-label="Main">
          <a className="nav__logo" href="#hero" aria-label="Aleksandar Sadžak, back to top">
            <Image src="/logo.svg" alt="" width={60} height={40} priority />
            <span>ALEKSANDAR</span>
          </a>

          <ul className="nav__links">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="nav__link">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="nav__actions">
            <a href={cv} download className="button outlined s nav__cv-btn">
              CV <Download aria-hidden />
            </a>
            <button
              className="nav__mobile-toggle"
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={isMobileMenuOpen}
            >
              <Menu aria-hidden />
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="nav__mobile-menu"
          >
            <button
              className="nav__mobile-close"
              onClick={closeMenu}
              aria-label="Close menu"
              autoFocus
            >
              <X aria-hidden />
            </button>

            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className="nav__mobile-link"
              >
                {link.label}
              </a>
            ))}

            <a href={cv} download className="button solid m">
              Download CV <Download aria-hidden />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
