"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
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
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: "15%",
          left: "0%",
          width: "600px",
          height: "600px",
          background:
            "radial-gradient(circle, var(--hero-glow1) 0%, transparent 70%)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          bottom: "10%",
          right: "0%",
          width: "400px",
          height: "400px",
          background:
            "radial-gradient(circle, var(--hero-glow2) 0%, transparent 70%)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      <div className="container hero-grid" style={{ position: "relative", zIndex: 1 }}>
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          style={{ display: "flex", flexDirection: "column", alignItems: "flex-start" }}
          className="hero-text"
        >
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              fontSize: "0.85rem",
              fontWeight: 600,
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              color: "var(--accent)",
              fontFamily: "monospace",
              marginBottom: "24px",
            }}
          >
            &lt;/&gt; Software Engineer · Backend &amp; Full-Stack
          </span>

          <h1
            id="hero-heading"
            style={{
              fontSize: "clamp(2.2rem, 6vw, 5rem)",
              fontWeight: 900,
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
              marginBottom: "16px",
              color: "var(--foreground)",
            }}
          >
            Hi, I&apos;m <span style={{ color: "var(--accent)" }}>Sankalp Jain</span>
          </h1>

          <p
            style={{
              fontSize: "0.82rem",
              color: "var(--accent)",
              fontWeight: 600,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              marginBottom: "20px",
              opacity: 0.85,
            }}
          >
            Delhi Technological University &nbsp;·&nbsp; CSE &nbsp;·&nbsp; 2027
          </p>

          <p
            style={{
              fontSize: "1rem",
              color: "var(--muted-fg)",
              lineHeight: 1.8,
              maxWidth: "560px",
              marginBottom: "40px",
            }}
          >
            I build scalable backend services, reliable full-stack products, and
            applied AI systems. Most recently, I worked as a{" "}
            <strong style={{ color: "var(--foreground)", fontWeight: 600 }}>
              Software Development Engineer Intern at Amazon
            </strong>{" "}
            on logistics platform experiences.
          </p>

          <div style={{ display: "flex", gap: "14px", flexWrap: "wrap" }}>
            <a href="#experience" className="btn-accent">
              View Amazon Work →
            </a>
            <a href="#projects" className="btn-outline">
              View Projects
            </a>
            <a
              href="https://drive.google.com/file/d/1ZCbjcrv5kuxuTprcBSq-GLQFf4Ba2D8s/view?usp=drive_link"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
              aria-label="Open Sankalp Jain's resume in a new tab"
            >
              📄 Resume
            </a>
            <a href="#contact" className="btn-outline">
              Get In Touch
            </a>
            <a
              href="https://www.linkedin.com/in/sankalp-jain-05a876281/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
              aria-label="Open Sankalp Jain's LinkedIn profile in a new tab"
            >
              LinkedIn ↗
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 32 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.85, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="hero-photo-wrapper"
        >
          <div className="hero-photo">
            <Image
              src="/sankalp jain 2026 formal photo.jpg"
              alt="Sankalp Jain, software engineer"
              fill
              className="object-cover object-top"
              priority
              sizes="(max-width: 768px) 240px, 360px"
            />
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                height: "40%",
                background: "linear-gradient(to top, var(--photo-gradient), transparent)",
                pointerEvents: "none",
              }}
            />
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                inset: 0,
                borderRadius: "20px",
                boxShadow: "inset 0 0 0 1px var(--photo-inner-border)",
                pointerEvents: "none",
              }}
            />
          </div>
        </motion.div>
      </div>

      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          bottom: "32px",
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "6px",
          opacity: 0.4,
        }}
      >
        <div
          style={{
            width: "1px",
            height: "48px",
            background: "linear-gradient(to bottom, var(--accent), transparent)",
          }}
        />
      </div>
    </section>
  );
}
