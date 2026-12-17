"use client";

import { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import { Moon, Sun, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
    const [mounted, setMounted] = useState(false);
    const { theme, setTheme } = useTheme();
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState("home");

    useEffect(() => {
        setMounted(true);
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 60);

            // Detect active section
            const sections = ["home", "experience", "skills", "projects", "journey", "about", "contact"];
            for (const id of sections.reverse()) {
                const el = document.getElementById(id);
                if (el && window.scrollY >= el.offsetTop - 120) {
                    setActiveSection(id);
                    break;
                }
            }
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Lock body scroll when menu open
    useEffect(() => {
        document.body.style.overflow = isMobileMenuOpen ? "hidden" : "";
        return () => { document.body.style.overflow = ""; };
    }, [isMobileMenuOpen]);

    const navLinks = [
        { name: "Home", href: "#home", id: "home" }, { name: "Experience", href: "#experience", id: "experience" }, { name: "Skills", href: "#skills", id: "skills" },
        { name: "About", href: "#about", id: "about" },
        { name: "Projects", href: "#projects", id: "projects" },
        { name: "Journey", href: "#journey", id: "journey" },
        { name: "Contact", href: "#contact", id: "contact" },
    ];

    return (
        <motion.nav
            initial={{ y: -80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            style={{
                position: "fixed",
                top: 0,
                left: 0,
                right: 0,
                zIndex: 50,
                backgroundColor: isScrolled ? "var(--nav-bg)" : "transparent",
                backdropFilter: isScrolled ? "blur(12px)" : "none",
                borderBottom: isScrolled ? "1px solid var(--nav-border)" : "1px solid transparent",
                transition: "background-color 0.4s ease, border-color 0.4s ease",
                padding: isScrolled ? "14px 0" : "22px 0",
            }}
        >
            <div className="container" style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                {/* Logo */}
                <a href="#home" style={{ display: "flex", alignItems: "center", gap: "3px", textDecoration: "none" }}>
                    <span style={{ fontSize: "1.15rem", fontWeight: 800, color: "var(--accent)", letterSpacing: "-0.02em", fontFamily: "monospace" }}>&lt;</span>
                    <span style={{ fontSize: "1.1rem", fontWeight: 700, color: "var(--foreground)", letterSpacing: "-0.01em" }}>SJ</span>
                    <span style={{ fontSize: "1.15rem", fontWeight: 800, color: "var(--accent)", letterSpacing: "-0.02em", fontFamily: "monospace" }}>&#47;&gt;</span>
                </a>

                {/* Desktop Links */}
                <div style={{ alignItems: "center", gap: "32px" }} className="hidden md:flex">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            style={{
                                fontSize: "0.88rem",
                                fontWeight: 500,
                                color: activeSection === link.id ? "var(--accent)" : "var(--link-color-dim)",
                                textDecoration: "none",
                                transition: "color 0.2s ease",
                                letterSpacing: "0.01em",
                            }}
                            onMouseEnter={e => (e.currentTarget.style.color = "var(--accent)")}
                            onMouseLeave={e => (e.currentTarget.style.color = activeSection === link.id ? "var(--accent)" : "var(--link-color-dim)")}
                        >
                            {link.name}
                        </a>
                    ))}

                    {mounted && (
                        <button
                            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                            style={{
                                color: "var(--muted-fg)",
                                width: "36px", height: "36px",
                                borderRadius: "50%",
                                background: "var(--theme-btn-bg)",
                                border: "1px solid var(--theme-btn-border)",
                                cursor: "pointer",
                                display: "flex", alignItems: "center", justifyContent: "center",
                                transition: "all 0.2s ease",
                            }}
                            aria-label="Toggle theme"
                        >
                            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
                        </button>
                    )}

                    <a
                        href="#contact"
                        className="btn-accent"
                        style={{ padding: "9px 22px", fontSize: "0.85rem" }}
                    >
                        Let&apos;s Talk
                    </a>
                </div>

                {/* Mobile controls */}
                <div className="flex md:hidden items-center gap-2">
                    {/* Theme toggle */}
                    {mounted && (
                        <button
                            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                            style={{
                                color: "var(--muted-fg)",
                                width: "38px", height: "38px",
                                borderRadius: "50%",
                                background: "var(--theme-btn-bg)",
                                border: "1px solid var(--theme-btn-border)",
                                cursor: "pointer",
                                display: "flex", alignItems: "center", justifyContent: "center",
                            }}
                            aria-label="Toggle theme"
                        >
                            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
                        </button>
                    )}

                    {/* Hamburger button — matches pratham.codes style */}
                    <button
                        onClick={() => setIsMobileMenuOpen(true)}
                        aria-label="Open menu"
                        style={{
                            width: "42px", height: "42px",
                            borderRadius: "12px",
                            background: "var(--hamburger-bg)",
                            border: "1px solid var(--hamburger-border)",
                            cursor: "pointer",
                            display: "flex", alignItems: "center", justifyContent: "center",
                            flexDirection: "column", gap: "5px",
                        }}
                    >
                        <span style={{ width: "18px", height: "2px", background: "var(--foreground)", borderRadius: "2px", display: "block" }} />
                        <span style={{ width: "18px", height: "2px", background: "var(--foreground)", borderRadius: "2px", display: "block" }} />
                        <span style={{ width: "18px", height: "2px", background: "var(--foreground)", borderRadius: "2px", display: "block" }} />
                    </button>
                </div>
            </div>

            {/* ── Mobile Menu Overlay ── */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <>
                        {/* Dark backdrop */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.25 }}
                            onClick={() => setIsMobileMenuOpen(false)}
                            style={{
                                position: "fixed",
                                inset: 0,
                                zIndex: 55,
                                background: "var(--menu-overlay-bg)",
                                backdropFilter: "blur(6px)",
                            }}
                        />

                        {/* Menu Panel */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: -12 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: -12 }}
                            transition={{ type: "spring", damping: 28, stiffness: 260 }}
                            style={{
                                position: "fixed",
                                top: "70px",
                                left: "12px",
                                right: "12px",
                                zIndex: 60,
                                background: "var(--menu-panel-bg)",
                                border: "1px solid var(--menu-panel-border)",
                                borderRadius: "20px",
                                padding: "28px 24px 24px",
                                boxShadow: "0 20px 60px rgba(0,0,0,0.6)",
                            }}
                        >
                            {/* Close button */}
                            <button
                                onClick={() => setIsMobileMenuOpen(false)}
                                aria-label="Close menu"
                                style={{
                                    position: "absolute",
                                    top: "16px",
                                    right: "16px",
                                    width: "36px", height: "36px",
                                    borderRadius: "50%",
                                    background: "var(--menu-close-bg)",
                                    border: "1px solid var(--menu-close-border)",
                                    cursor: "pointer",
                                    display: "flex", alignItems: "center", justifyContent: "center",
                                    color: "var(--foreground)",
                                }}
                            >
                                <X size={16} />
                            </button>

                            {/* Header */}
                            <p style={{ fontSize: "1.3rem", fontWeight: 700, color: "var(--foreground)", marginBottom: "4px" }}>Menu</p>
                            <p style={{ fontSize: "0.82rem", color: "var(--muted-fg)", marginBottom: "20px" }}>Navigate to different sections</p>

                            {/* Nav links */}
                            <div style={{ display: "flex", flexDirection: "column", gap: "4px", marginBottom: "20px" }}>
                                {navLinks.map((link, i) => {
                                    const isActive = activeSection === link.id;
                                    return (
                                        <motion.a
                                            key={link.name}
                                            href={link.href}
                                            onClick={() => setIsMobileMenuOpen(false)}
                                            initial={{ opacity: 0, y: 8 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: 0.05 + i * 0.04 }}
                                            style={{
                                                display: "block",
                                                padding: "14px 20px",
                                                borderRadius: "14px",
                                                textDecoration: "none",
                                                fontSize: "1rem",
                                                fontWeight: isActive ? 700 : 500,
                                                color: isActive ? "#0a0e17" : "var(--foreground)",
                                                background: isActive ? "#ffffff" : "transparent",
                                                transition: "background 0.2s, color 0.2s",
                                            }}
                                        >
                                            {link.name}
                                        </motion.a>
                                    );
                                })}
                            </div>

                            {/* CTA */}
                            <motion.a
                                href="#contact"
                                onClick={() => setIsMobileMenuOpen(false)}
                                initial={{ opacity: 0, y: 8 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.05 + navLinks.length * 0.04 }}
                                style={{
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    gap: "8px",
                                    padding: "16px",
                                    borderRadius: "14px",
                                    background: "var(--cta-pill-bg)",
                                    color: "var(--cta-pill-color)",
                                    textDecoration: "none",
                                    fontSize: "1rem",
                                    fontWeight: 700,
                                    width: "100%",
                                }}
                            >
                                Let&apos;s talk&nbsp;&rarr;
                            </motion.a>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </motion.nav>
    );
}
