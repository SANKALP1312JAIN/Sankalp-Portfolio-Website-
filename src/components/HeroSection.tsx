"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function HeroSection() {
    return (
        <section
            id="home"
            style={{
                minHeight: "100vh",
                display: "flex",
                alignItems: "center",
                paddingTop: "96px",
                paddingBottom: "80px",
                position: "relative",
                overflow: "hidden",
            }}
        >
            {/* Background cyan glow blobs */}
            <div style={{
                position: "absolute", top: "15%", left: "0%",
                width: "600px", height: "600px",
                background: "radial-gradient(circle, rgba(0,212,255,0.06) 0%, transparent 70%)",
                pointerEvents: "none", zIndex: 0,
            }} />
            <div style={{
                position: "absolute", bottom: "10%", right: "0%",
                width: "400px", height: "400px",
                background: "radial-gradient(circle, rgba(0,212,255,0.04) 0%, transparent 70%)",
                pointerEvents: "none", zIndex: 0,
            }} />

            <div
                className="container"
                style={{
                    position: "relative",
                    zIndex: 1,
                    display: "grid",
                    gridTemplateColumns: "1fr auto",
                    gap: "64px",
                    alignItems: "center",
                }}
            >
                {/* ── Left: Text Content ── */}
                <motion.div
                    initial={{ opacity: 0, y: 28 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                    style={{ display: "flex", flexDirection: "column", alignItems: "flex-start" }}
                >
                    {/* Badge */}
                    <span style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "8px",
                        fontSize: "1rem",
                        fontWeight: 600,
                        letterSpacing: "0.2em",
                        textTransform: "uppercase",
                        color: "var(--accent)",
                        fontFamily: "monospace",
                        marginBottom: "24px",
                    }}>
                        &lt;/&gt; Software Developer &amp; AI Engineer
                    </span>

                    {/* Name */}
                    <h1 style={{
                        fontSize: "clamp(2.8rem, 6vw, 5rem)",
                        fontWeight: 900,
                        lineHeight: 1.05,
                        letterSpacing: "-0.03em",
                        marginBottom: "16px",
                        color: "#ffffff",
                    }}>
                        Hi, I&apos;m{" "}
                        <span style={{ color: "var(--accent)" }}>
                            Sankalp Jain
                        </span>
                    </h1>

                    {/* College */}
                    <p style={{
                        fontSize: "0.95rem",
                        color: "var(--accent)",
                        fontWeight: 600,
                        letterSpacing: "0.15em",
                        textTransform: "uppercase",
                        marginBottom: "20px",
                        opacity: 0.85,
                    }}>
                        Delhi Technological University &nbsp;·&nbsp; CSE &nbsp;·&nbsp; 2027
                    </p>

                    {/* Tagline */}
                    <p style={{
                        fontSize: "1rem",
                        color: "var(--muted-fg)",
                        lineHeight: 1.8,
                        maxWidth: "520px",
                        marginBottom: "40px",
                    }}>
                        Building scalable backend systems, production-grade ML pipelines, and
                        full-stack applications. Previously interned at{" "}
                        <strong style={{ color: "var(--foreground)", fontWeight: 600 }}>
                            Indian Oil Corporation Limited
                        </strong>{" "}
                        as an ML Engineer.
                    </p>

                    {/* CTA Buttons */}
                    <div style={{ display: "flex", gap: "14px", flexWrap: "wrap" }}>
                        <a href="#projects" className="btn-accent">
                            View My Work →
                        </a>
                        <a
                            href="https://drive.google.com/file/d/1ZCbjcrv5kuxuTprcBSq-GLQFf4Ba2D8s/view?usp=drive_link"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-outline"
                        >
                            📄 Resume
                        </a>
                        <a href="#contact" className="btn-outline">
                            Get In Touch
                        </a>
                    </div>
                </motion.div>

                {/* ── Right: Profile Photo ── */}
                <motion.div
                    initial={{ opacity: 0, x: 32 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.85, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                    style={{ flexShrink: 0 }}
                >
                    <div style={{
                        width: "360px",
                        height: "440px",
                        borderRadius: "20px",
                        overflow: "hidden",
                        border: "1.5px solid var(--border)",
                        boxShadow: "0 0 0 6px rgba(0,212,255,0.05), 0 0 60px rgba(0,212,255,0.12), 0 24px 48px rgba(0,0,0,0.5)",
                        position: "relative",
                    }}>
                        <Image
                            src="/sankalp jain professional photo.png"
                            alt="Sankalp Jain"
                            fill
                            className="object-cover object-top"
                            priority
                            sizes="360px"
                        />
                        {/* Subtle bottom gradient */}
                        <div style={{
                            position: "absolute",
                            bottom: 0, left: 0, right: 0,
                            height: "40%",
                            background: "linear-gradient(to top, rgba(10,14,23,0.5), transparent)",
                            pointerEvents: "none",
                        }} />
                        {/* Cyan accent overlay border */}
                        <div style={{
                            position: "absolute",
                            inset: 0,
                            borderRadius: "20px",
                            boxShadow: "inset 0 0 0 1px rgba(0,212,255,0.15)",
                            pointerEvents: "none",
                        }} />
                    </div>
                </motion.div>
            </div>

            {/* Scroll indicator */}
            <div style={{
                position: "absolute",
                bottom: "32px",
                left: "50%",
                transform: "translateX(-50%)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "6px",
                opacity: 0.4,
            }}>
                <div style={{
                    width: "1px",
                    height: "48px",
                    background: "linear-gradient(to bottom, var(--accent), transparent)",
                }} />
            </div>
        </section>
    );
}
