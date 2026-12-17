"use client";

const techStack = [
    // Languages
    "C++", "Python", "TypeScript", "JavaScript", "Java", "SQL", "Bash",
    // Backend
    "Spring Boot", "Node.js", "Express.js", "FastAPI", "Flask", "REST APIs",
    // Frontend
    "React.js", "Next.js", "Tailwind CSS",
    // ML & AI
    "PyTorch", "TensorFlow", "scikit-learn", "LangGraph", "NLP", "Computer Vision",
    // Databases & Tools
    "MongoDB", "MySQL", "Firebase", "Docker", "Git", "Linux",
];


export default function TechTicker() {
    // Duplicate for seamless loop — CSS keyframe translates -50% which lands
    // exactly back at the start of the second copy, so there's no visible jump.
    const items = [...techStack, ...techStack];

    return (
        <div style={{ width: "100%", overflow: "hidden", position: "relative", padding: "24px 0" }}>
            {/* Left fade */}
            <div style={{
                position: "absolute", top: 0, left: 0, bottom: 0,
                width: "120px",
                background: "linear-gradient(to right, var(--background), transparent)",
                zIndex: 10, pointerEvents: "none",
            }} />
            {/* Right fade */}
            <div style={{
                position: "absolute", top: 0, right: 0, bottom: 0,
                width: "120px",
                background: "linear-gradient(to left, var(--background), transparent)",
                zIndex: 10, pointerEvents: "none",
            }} />

            <div className="tech-ticker-track" style={{ display: "flex", gap: "72px", width: "max-content", animation: "ticker 70s linear infinite" }}>
                {items.map((tech, i) => (
                    <span
                        key={i}
                        style={{
                            fontSize: "1rem",
                            fontWeight: 500,
                            color: "var(--muted-fg)",
                            opacity: 0.7,
                            whiteSpace: "nowrap",
                            display: "inline-flex",
                            alignItems: "center",
                            cursor: "default",
                            transition: "opacity 0.2s, color 0.2s",
                        }}
                        onMouseEnter={e => { e.currentTarget.style.opacity = "1"; e.currentTarget.style.color = "var(--foreground)"; }}
                        onMouseLeave={e => { e.currentTarget.style.opacity = "0.7"; e.currentTarget.style.color = "var(--muted-fg)"; }}
                    >
                        {tech}
                    </span>
                ))}
            </div>

            <style>{`
                @keyframes ticker {
                    0%   { transform: translateX(0); }
                    100% { transform: translateX(-50%); }
                }
            `}</style>
        </div>
    );
}
