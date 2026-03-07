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
                            style={{ color: "var(--muted-fg)", padding: "6px", background: "none", border: "none", cursor: "pointer", zIndex: 60, position: "relative" }}
                        >
                            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
                        </button>
                    )}
                    <button
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        style={{ color: "var(--foreground)", background: "none", border: "none", cursor: "pointer", padding: "6px", zIndex: 60, position: "relative" }}
                    >
                        <div style={{ width: "22px", height: "16px", display: "flex", flexDirection: "column", justifyContent: "space-between", position: "relative" }}>
                            <span style={{ width: "100%", height: "2px", background: "var(--foreground)", borderRadius: "2px", transition: "all 0.3s", position: "absolute", top: isMobileMenuOpen ? "7px" : "0", transform: isMobileMenuOpen ? "rotate(45deg)" : "none" }} />
                            <span style={{ width: "100%", height: "2px", background: "var(--foreground)", borderRadius: "2px", transition: "all 0.3s", position: "absolute", top: "7px", opacity: isMobileMenuOpen ? 0 : 1 }} />
                            <span style={{ width: "100%", height: "2px", background: "var(--foreground)", borderRadius: "2px", transition: "all 0.3s", position: "absolute", top: isMobileMenuOpen ? "7px" : "14px", transform: isMobileMenuOpen ? "rotate(-45deg)" : "none" }} />
                        </div>
                    </button>
                </div>
            </div>

            {/* Mobile Menu Drawer */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <>
                        {/* Backdrop overlay */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            onClick={() => setIsMobileMenuOpen(false)}
                            style={{
                                position: "fixed",
                                inset: 0,
                                zIndex: 55,
                                background: "rgba(8, 12, 24, 0.6)",
                                backdropFilter: "blur(4px)",
                                height: "100vh",
                            }}
                        />

                        {/* Sliding Panel */}
                        <motion.div
                            initial={{ x: "100%" }}
                            animate={{ x: 0 }}
                            exit={{ x: "100%" }}
                            transition={{ type: "spring", damping: 25, stiffness: 200 }}
                            style={{
                                position: "fixed",
                                top: 0,
                                right: 0,
                                bottom: 0,
                                width: "280px",
                                maxWidth: "80vw",
                                zIndex: 58,
                                background: "var(--card)",
                                borderLeft: "1px solid var(--border)",
                                padding: "100px 32px 32px",
                                display: "flex",
                                flexDirection: "column",
                                gap: "10px",
                                height: "100vh",
                                boxShadow: "-10px 0 30px rgba(0,0,0,0.5)",
                            }}
                        >
                            {navLinks.map((link, i) => (
                                <motion.a
                                    key={link.name}
                                    href={link.href}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.1 + i * 0.05 }}
                                    style={{
                                        padding: "16px 0",
                                        borderBottom: "1px solid var(--border-subtle)",
                                        color: "var(--foreground)",
                                        textDecoration: "none",
                                        fontSize: "1.1rem",
                                        fontWeight: 600,
                                        letterSpacing: "0.02em",
                                    }}
                                >
                                    {link.name}
                                </motion.a>
                            ))}

                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 + navLinks.length * 0.05 }}
                                style={{ marginTop: "32px", display: "flex", flexDirection: "column" }}
                            >
                                <a
                                    href="#contact"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className="btn-accent"
                                    style={{ justifyContent: "center", width: "100%" }}
                                >
                                    Let&apos;s Talk
                                </a>
                            </motion.div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </motion.nav>
    );
}
