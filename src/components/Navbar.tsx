"use client";

import { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
    const [mounted, setMounted] = useState(false);
    const { theme, setTheme } = useTheme();
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        setMounted(true);
        const handleScroll = () => setIsScrolled(window.scrollY > 60);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navLinks = [
        { name: "Home", href: "#home" },
        { name: "About", href: "#about" },
        { name: "Projects", href: "#projects" },
        { name: "Journey", href: "#journey" },
        { name: "Contact", href: "#contact" },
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
                backgroundColor: isScrolled ? "rgba(10,14,23,0.95)" : "transparent",
                backdropFilter: isScrolled ? "blur(12px)" : "none",
                borderBottom: isScrolled ? "1px solid rgba(0,212,255,0.1)" : "1px solid transparent",
                transition: "background-color 0.4s ease, border-color 0.4s ease, backdrop-filter 0.4s ease",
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
                <div style={{ display: "flex", alignItems: "center", gap: "32px" }} className="hidden md:flex">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            style={{
                                fontSize: "0.88rem",
                                fontWeight: 500,
                                color: "rgba(240,246,255,0.7)",
                                textDecoration: "none",
                                transition: "color 0.2s ease",
                                letterSpacing: "0.01em",
                            }}
                            onMouseEnter={e => (e.currentTarget.style.color = "var(--accent)")}
                            onMouseLeave={e => (e.currentTarget.style.color = "rgba(240,246,255,0.7)")}
                        >
                            {link.name}
                        </a>
                    ))}

                    <a
                        href="#contact"
                        className="btn-accent"
                        style={{ padding: "9px 22px", fontSize: "0.85rem" }}
                    >
                        Let&apos;s Talk
                    </a>
                </div>

                {/* Mobile toggle */}
                <div className="flex md:hidden items-center gap-3">
                    {mounted && (
                        <button
                            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                            style={{ color: "var(--muted-fg)", padding: "6px", background: "none", border: "none", cursor: "pointer" }}
                        >
                            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
                        </button>
                    )}
                    <button
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        style={{ color: "var(--foreground)", background: "none", border: "none", cursor: "pointer", padding: "6px" }}
                    >
                        <div style={{ width: "22px", display: "flex", flexDirection: "column", gap: "5px" }}>
                            <span style={{ width: "100%", height: "2px", background: "var(--foreground)", borderRadius: "2px", transition: "transform 0.3s", transform: isMobileMenuOpen ? "rotate(-45deg) translateY(3.5px)" : "none", display: "block" }} />
                            <span style={{ width: "100%", height: "2px", background: "var(--foreground)", borderRadius: "2px", transition: "transform 0.3s", transform: isMobileMenuOpen ? "rotate(45deg) translateY(-3.5px)" : "none", display: "block" }} />
                        </div>
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        style={{
                            position: "absolute",
                            top: "100%",
                            left: "12px",
                            right: "12px",
                            background: "var(--card)",
                            border: "1px solid var(--border)",
                            borderRadius: "var(--radius-lg)",
                            padding: "16px",
                            display: "flex",
                            flexDirection: "column",
                            gap: "4px",
                        }}
                    >
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                onClick={() => setIsMobileMenuOpen(false)}
                                style={{
                                    padding: "12px 14px",
                                    borderRadius: "var(--radius-sm)",
                                    color: "var(--muted-fg)",
                                    textDecoration: "none",
                                    fontSize: "0.95rem",
                                    fontWeight: 500,
                                    transition: "all 0.2s",
                                }}
                            >
                                {link.name}
                            </a>
                        ))}
                        <a
                            href="#contact"
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="btn-accent"
                            style={{ marginTop: "8px", justifyContent: "center" }}
                        >
                            Let&apos;s Talk
                        </a>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav>
    );
}
