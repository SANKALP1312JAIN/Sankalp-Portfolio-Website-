"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState, useCallback } from "react";

export interface ProjectDetails {
    overview: string;
    features: string[];
    technical: string[];
    metrics: { label: string; value: string }[];
}

export interface ProjectModalData {
    title: string;
    description: string;
    tech: string[];
    liveLink?: string;
    githubLink?: string;
    details: ProjectDetails;
}

interface ProjectModalProps {
    project: ProjectModalData | null;
    onClose: () => void;
}

const tabs = ["Overview", "Technical", "Metrics"] as const;
type Tab = (typeof tabs)[number];

/* ── gradient art per project (deterministic from title hash) ── */
function projectGradient(title: string) {
    let h = 0;
    for (let i = 0; i < title.length; i++) h = title.charCodeAt(i) + ((h << 5) - h);
    const hue1 = ((h % 360) + 360) % 360;
    const hue2 = (hue1 + 40) % 360;
    return `linear-gradient(135deg, hsl(${hue1}, 65%, 18%) 0%, hsl(${hue2}, 70%, 12%) 100%)`;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
    const [activeTab, setActiveTab] = useState<Tab>("Overview");

    const handleKeyDown = useCallback(
        (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
        },
        [onClose]
    );

    useEffect(() => {
        if (project) {
            document.addEventListener("keydown", handleKeyDown);
            document.body.style.overflow = "hidden";
        }
        return () => {
            document.removeEventListener("keydown", handleKeyDown);
            document.body.style.overflow = "";
        };
    }, [project, handleKeyDown]);

    // Reset tab when project changes
    useEffect(() => {
        setActiveTab("Overview");
    }, [project]);

    return (
        <AnimatePresence>
            {project && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    onClick={onClose}
                    style={{
                        position: "fixed",
                        inset: 0,
                        zIndex: 9999,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        background: "rgba(0,0,0,0.72)",
                        backdropFilter: "blur(12px)",
                        WebkitBackdropFilter: "blur(12px)",
                        padding: "24px",
                    }}
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.92, y: 24 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.92, y: 24 }}
                        transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                        onClick={(e) => e.stopPropagation()}
                        style={{
                            width: "100%",
                            maxWidth: "780px",
                            maxHeight: "88vh",
                            borderRadius: "20px",
                            background: "var(--card-bg, #0d1117)",
                            border: "1px solid var(--border, rgba(255,255,255,0.08))",
                            boxShadow:
                                "0 0 0 1px rgba(0,212,255,0.06), 0 32px 80px rgba(0,0,0,0.6), 0 0 120px rgba(0,212,255,0.06)",
                            overflow: "hidden",
                            display: "flex",
                            flexDirection: "column",
                        }}
                    >
                        {/* ── Banner ── */}
                        <div
                            style={{
                                position: "relative",
                                height: "200px",
                                background: projectGradient(project.title),
                                display: "flex",
                                alignItems: "flex-end",
                                padding: "28px 32px",
                                flexShrink: 0,
                            }}
                        >
                            {/* Decorative grid pattern */}
                            <div
                                style={{
                                    position: "absolute",
                                    inset: 0,
                                    backgroundImage:
                                        "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
                                    backgroundSize: "32px 32px",
                                    pointerEvents: "none",
                                }}
                            />
                            {/* Gradient overlay at bottom */}
                            <div
                                style={{
                                    position: "absolute",
                                    bottom: 0,
                                    left: 0,
                                    right: 0,
                                    height: "100px",
                                    background:
                                        "linear-gradient(to top, var(--card-bg, #0d1117), transparent)",
                                    pointerEvents: "none",
                                }}
                            />

                            {/* Close button */}
                            <button
                                onClick={onClose}
                                aria-label="Close modal"
                                style={{
                                    position: "absolute",
                                    top: "16px",
                                    right: "16px",
                                    width: "36px",
                                    height: "36px",
                                    borderRadius: "50%",
                                    border: "1px solid rgba(255,255,255,0.15)",
                                    background: "rgba(0,0,0,0.45)",
                                    backdropFilter: "blur(8px)",
                                    color: "#fff",
                                    fontSize: "1.1rem",
                                    cursor: "pointer",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    transition: "all 0.2s",
                                    zIndex: 2,
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.background = "rgba(255,60,60,0.5)";
                                    e.currentTarget.style.borderColor = "rgba(255,60,60,0.6)";
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.background = "rgba(0,0,0,0.45)";
                                    e.currentTarget.style.borderColor = "rgba(255,255,255,0.15)";
                                }}
                            >
                                ✕
                            </button>

                            {/* Title & links on banner */}
                            <div style={{ position: "relative", zIndex: 1, width: "100%" }}>
                                <h2
                                    style={{
                                        fontSize: "1.65rem",
                                        fontWeight: 800,
                                        color: "#fff",
                                        letterSpacing: "-0.02em",
                                        marginBottom: "12px",
                                        lineHeight: 1.25,
                                    }}
                                >
                                    {project.title}
                                </h2>
                                <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                                    {project.githubLink &&
                                        project.githubLink !== "#" &&
                                        project.githubLink !== "" && (
                                            <a
                                                href={project.githubLink}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                style={{
                                                    display: "inline-flex",
                                                    alignItems: "center",
                                                    gap: "6px",
                                                    padding: "7px 16px",
                                                    borderRadius: "8px",
                                                    background: "rgba(255,255,255,0.1)",
                                                    border: "1px solid rgba(255,255,255,0.15)",
                                                    color: "#fff",
                                                    fontSize: "0.82rem",
                                                    fontWeight: 600,
                                                    textDecoration: "none",
                                                    transition: "all 0.2s",
                                                    backdropFilter: "blur(4px)",
                                                }}
                                                onMouseEnter={(e) => {
                                                    e.currentTarget.style.background =
                                                        "rgba(255,255,255,0.18)";
                                                }}
                                                onMouseLeave={(e) => {
                                                    e.currentTarget.style.background =
                                                        "rgba(255,255,255,0.1)";
                                                }}
                                            >
                                                <svg
                                                    width="16"
                                                    height="16"
                                                    viewBox="0 0 24 24"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    strokeWidth="2"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                >
                                                    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                                                </svg>
                                                GitHub
                                            </a>
                                        )}
                                    {project.liveLink &&
                                        project.liveLink !== "#" &&
                                        project.liveLink !== "" && (
                                            <a
                                                href={project.liveLink}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                style={{
                                                    display: "inline-flex",
                                                    alignItems: "center",
                                                    gap: "6px",
                                                    padding: "7px 16px",
                                                    borderRadius: "8px",
                                                    background: "rgba(0,212,255,0.15)",
                                                    border: "1px solid rgba(0,212,255,0.3)",
                                                    color: "#00d4ff",
                                                    fontSize: "0.82rem",
                                                    fontWeight: 600,
                                                    textDecoration: "none",
                                                    transition: "all 0.2s",
                                                    backdropFilter: "blur(4px)",
                                                }}
                                                onMouseEnter={(e) => {
                                                    e.currentTarget.style.background =
                                                        "rgba(0,212,255,0.25)";
                                                }}
                                                onMouseLeave={(e) => {
                                                    e.currentTarget.style.background =
                                                        "rgba(0,212,255,0.15)";
                                                }}
                                            >
                                                <svg
                                                    width="14"
                                                    height="14"
                                                    viewBox="0 0 24 24"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    strokeWidth="2"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                >
                                                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                                                    <polyline points="15 3 21 3 21 9" />
                                                    <line x1="10" y1="14" x2="21" y2="3" />
                                                </svg>
                                                Live Demo
                                            </a>
                                        )}
                                </div>
                            </div>
                        </div>

                        {/* ── Tech tags ── */}
                        <div
                            style={{
                                padding: "16px 32px 0",
                                display: "flex",
                                flexWrap: "wrap",
                                gap: "8px",
                            }}
                        >
                            {project.tech.map((t) => (
                                <span
                                    key={t}
                                    style={{
                                        padding: "4px 12px",
                                        borderRadius: "6px",
                                        fontSize: "0.73rem",
                                        fontWeight: 600,
                                        letterSpacing: "0.03em",
                                        background: "rgba(0,212,255,0.08)",
                                        color: "var(--accent, #00d4ff)",
                                        border: "1px solid rgba(0,212,255,0.15)",
                                    }}
                                >
                                    {t}
                                </span>
                            ))}
                        </div>

                        {/* ── Tabs ── */}
                        <div
                            style={{
                                padding: "20px 32px 0",
                                display: "flex",
                                gap: "4px",
                                borderBottom: "1px solid var(--border, rgba(255,255,255,0.08))",
                            }}
                        >
                            {tabs.map((tab) => (
                                <button
                                    key={tab}
                                    onClick={() => setActiveTab(tab)}
                                    style={{
                                        padding: "10px 20px",
                                        borderRadius: "8px 8px 0 0",
                                        border: "none",
                                        background:
                                            activeTab === tab
                                                ? "rgba(0,212,255,0.08)"
                                                : "transparent",
                                        color:
                                            activeTab === tab
                                                ? "var(--accent, #00d4ff)"
                                                : "var(--muted-fg, #8b949e)",
                                        fontSize: "0.85rem",
                                        fontWeight: 600,
                                        cursor: "pointer",
                                        transition: "all 0.2s",
                                        borderBottom:
                                            activeTab === tab
                                                ? "2px solid var(--accent, #00d4ff)"
                                                : "2px solid transparent",
                                        letterSpacing: "0.01em",
                                    }}
                                    onMouseEnter={(e) => {
                                        if (activeTab !== tab)
                                            e.currentTarget.style.color = "var(--foreground, #e6edf3)";
                                    }}
                                    onMouseLeave={(e) => {
                                        if (activeTab !== tab)
                                            e.currentTarget.style.color =
                                                "var(--muted-fg, #8b949e)";
                                    }}
                                >
                                    {tab}
                                </button>
                            ))}
                        </div>

                        {/* ── Tab content ── */}
                        <div
                            style={{
                                padding: "28px 32px 32px",
                                overflowY: "auto",
                                flex: 1,
                            }}
                        >
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={activeTab}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    transition={{ duration: 0.2 }}
                                >
                                    {activeTab === "Overview" && (
                                        <div>
                                            <h3
                                                style={{
                                                    fontSize: "1.1rem",
                                                    fontWeight: 700,
                                                    color: "var(--foreground, #e6edf3)",
                                                    marginBottom: "14px",
                                                }}
                                            >
                                                Project Overview
                                            </h3>
                                            <p
                                                style={{
                                                    color: "var(--muted-fg, #8b949e)",
                                                    lineHeight: 1.8,
                                                    fontSize: "0.92rem",
                                                    marginBottom: "28px",
                                                }}
                                            >
                                                {project.details.overview}
                                            </p>
                                            <h4
                                                style={{
                                                    fontSize: "0.95rem",
                                                    fontWeight: 700,
                                                    color: "var(--foreground, #e6edf3)",
                                                    marginBottom: "14px",
                                                }}
                                            >
                                                Key Features
                                            </h4>
                                            <div
                                                style={{
                                                    display: "grid",
                                                    gridTemplateColumns:
                                                        "repeat(auto-fill, minmax(min(100%, 280px), 1fr))",
                                                    gap: "10px",
                                                }}
                                            >
                                                {project.details.features.map((f, i) => (
                                                    <div
                                                        key={i}
                                                        style={{
                                                            display: "flex",
                                                            gap: "10px",
                                                            padding: "12px 16px",
                                                            borderRadius: "10px",
                                                            background: "rgba(255,255,255,0.02)",
                                                            border:
                                                                "1px solid var(--border, rgba(255,255,255,0.06))",
                                                        }}
                                                    >
                                                        <span
                                                            style={{
                                                                color: "var(--accent, #00d4ff)",
                                                                flexShrink: 0,
                                                                fontWeight: 600,
                                                            }}
                                                        >
                                                            →
                                                        </span>
                                                        <span
                                                            style={{
                                                                color: "var(--muted-fg, #8b949e)",
                                                                fontSize: "0.85rem",
                                                                lineHeight: 1.6,
                                                            }}
                                                        >
                                                            {f}
                                                        </span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}

                                    {activeTab === "Technical" && (
                                        <div>
                                            <h3
                                                style={{
                                                    fontSize: "1.1rem",
                                                    fontWeight: 700,
                                                    color: "var(--foreground, #e6edf3)",
                                                    marginBottom: "14px",
                                                }}
                                            >
                                                Technical Details
                                            </h3>
                                            <div
                                                style={{
                                                    display: "flex",
                                                    flexDirection: "column",
                                                    gap: "12px",
                                                }}
                                            >
                                                {project.details.technical.map((t, i) => (
                                                    <div
                                                        key={i}
                                                        style={{
                                                            padding: "14px 18px",
                                                            borderRadius: "10px",
                                                            background: "rgba(255,255,255,0.02)",
                                                            border:
                                                                "1px solid var(--border, rgba(255,255,255,0.06))",
                                                            borderLeft: "3px solid var(--accent, #00d4ff)",
                                                        }}
                                                    >
                                                        <p
                                                            style={{
                                                                color: "var(--muted-fg, #8b949e)",
                                                                fontSize: "0.88rem",
                                                                lineHeight: 1.7,
                                                            }}
                                                        >
                                                            {t}
                                                        </p>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}

                                    {activeTab === "Metrics" && (
                                        <div>
                                            <h3
                                                style={{
                                                    fontSize: "1.1rem",
                                                    fontWeight: 700,
                                                    color: "var(--foreground, #e6edf3)",
                                                    marginBottom: "20px",
                                                }}
                                            >
                                                Performance Metrics
                                            </h3>
                                            <div
                                                style={{
                                                    display: "grid",
                                                    gridTemplateColumns:
                                                        "repeat(auto-fill, minmax(min(100%, 200px), 1fr))",
                                                    gap: "14px",
                                                }}
                                            >
                                                {project.details.metrics.map((m, i) => (
                                                    <div
                                                        key={i}
                                                        style={{
                                                            padding: "20px",
                                                            borderRadius: "12px",
                                                            background: "rgba(0,212,255,0.04)",
                                                            border: "1px solid rgba(0,212,255,0.1)",
                                                            textAlign: "center",
                                                        }}
                                                    >
                                                        <div
                                                            style={{
                                                                fontSize: "1.6rem",
                                                                fontWeight: 800,
                                                                color: "var(--accent, #00d4ff)",
                                                                marginBottom: "6px",
                                                                letterSpacing: "-0.02em",
                                                            }}
                                                        >
                                                            {m.value}
                                                        </div>
                                                        <div
                                                            style={{
                                                                fontSize: "0.78rem",
                                                                fontWeight: 600,
                                                                color: "var(--muted-fg, #8b949e)",
                                                                textTransform: "uppercase",
                                                                letterSpacing: "0.08em",
                                                            }}
                                                        >
                                                            {m.label}
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </motion.div>
                            </AnimatePresence>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
