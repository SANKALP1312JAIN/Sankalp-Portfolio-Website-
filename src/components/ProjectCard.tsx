"use client";

import { motion } from "framer-motion";

interface ProjectCardProps {
    title: string;
    description: string;
    tech: string[];
    liveLink?: string;
    githubLink?: string;
    index: number;
    onViewProject?: () => void;
}

export default function ProjectCard({
    title,
    description,
    tech,
    liveLink,
    githubLink,
    index,
    onViewProject,
}: ProjectCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="card"
            style={{ height: "100%", display: "flex", flexDirection: "column" }}
        >
            {/* Header */}
            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "flex-end", marginBottom: "20px" }}>
                <div style={{ display: "flex", gap: "12px" }}>
                    {githubLink && githubLink !== "#" && (
                        <a href={githubLink} target="_blank" rel="noopener noreferrer" aria-label={`View ${title} source code on GitHub in a new tab`}
                            style={{ color: "var(--muted-fg)", transition: "color 0.2s" }}
                            onMouseEnter={e => (e.currentTarget.style.color = "var(--accent)")}
                            onMouseLeave={e => (e.currentTarget.style.color = "var(--muted-fg)")}
                        >
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                            </svg>
                        </a>
                    )}
                    {liveLink && liveLink !== "#" && liveLink !== "" && (
                        <a href={liveLink} target="_blank" rel="noopener noreferrer" aria-label={`Open the ${title} live project in a new tab`}
                            style={{ color: "var(--muted-fg)", transition: "color 0.2s" }}
                            onMouseEnter={e => (e.currentTarget.style.color = "var(--accent)")}
                            onMouseLeave={e => (e.currentTarget.style.color = "var(--muted-fg)")}
                        >
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                                <polyline points="15 3 21 3 21 9" />
                                <line x1="10" y1="14" x2="21" y2="3" />
                            </svg>
                        </a>
                    )}
                    {(!githubLink || githubLink === "#") && (
                        <span style={{ fontSize: "0.7rem", color: "var(--muted-fg)", opacity: 0.5, display: "flex", alignItems: "center", gap: "4px" }}>
                            🔒 Private
                        </span>
                    )}
                </div>
            </div>

            {/* Title */}
            <h3 style={{
                fontSize: "1.2rem",
                fontWeight: 700,
                color: "var(--foreground)",
                marginBottom: "12px",
                letterSpacing: "-0.01em",
                lineHeight: 1.3,
            }}>
                {title}
            </h3>

            {/* Description */}
            <p style={{
                fontSize: "0.9rem",
                color: "var(--muted-fg)",
                lineHeight: 1.75,
                marginBottom: "24px",
                flex: 1,
            }}>
                {description}
            </p>

            {/* Tech tags */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginTop: "auto" }}>
                {tech.map((t) => (
                    <span key={t} className="tag">{t}</span>
                ))}
            </div>

            {/* View Project button */}
            {onViewProject && (
                <button
                    onClick={onViewProject}
                    style={{
                        marginTop: "20px",
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "6px",
                        padding: "0",
                        background: "none",
                        border: "none",
                        color: "var(--accent)",
                        fontSize: "0.88rem",
                        fontWeight: 600,
                        cursor: "pointer",
                        transition: "all 0.2s",
                        letterSpacing: "0.01em",
                    }}
                    onMouseEnter={e => {
                        e.currentTarget.style.gap = "10px";
                    }}
                    onMouseLeave={e => {
                        e.currentTarget.style.gap = "6px";
                    }}
                >
                    View Project
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                        <polyline points="15 3 21 3 21 9" />
                        <line x1="10" y1="14" x2="21" y2="3" />
                    </svg>
                </button>
            )}
        </motion.div>
    );
}
