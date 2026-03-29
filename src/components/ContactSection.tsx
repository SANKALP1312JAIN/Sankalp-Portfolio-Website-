"use client";

import { motion } from "framer-motion";

export default function ContactSection() {
    return (
        <>
            <section id="contact" style={{ padding: "96px 0", borderTop: "1px solid var(--border-subtle)" }}>
                <div className="container">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <p className="section-label">Get in Touch</p>
                        <h2 style={{ fontSize: "clamp(1.8rem, 4vw, 2.8rem)", fontWeight: 800, letterSpacing: "-0.02em", marginBottom: "16px", color: "var(--foreground)" }}>
                            Let&apos;s work together
                        </h2>
                        <p style={{ color: "var(--muted-fg)", maxWidth: "520px", lineHeight: 1.75, fontSize: "1rem", margin: "0 0 48px" }}>
                            If you have an interesting challenge, a project in mind, or just want to connect — drop me a line.
                        </p>
                    </motion.div>

                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))", gap: "20px" }}>
                        {/* Email */}
                        <motion.a
                            href="mailto:sankalpjain13ofc@gmail.com"
                            className="card"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.1 }}
                            style={{ display: "flex", alignItems: "flex-start", gap: "16px", textDecoration: "none" }}
                        >
                            <div style={{ width: "44px", height: "44px", borderRadius: "10px", background: "var(--accent-dim)", border: "1px solid rgba(0,212,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                            </div>
                            <div>
                                <p style={{ fontSize: "0.7rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.12em", color: "var(--accent)", marginBottom: "4px" }}>Email</p>
                                <p style={{ fontSize: "0.95rem", color: "var(--foreground)", fontWeight: 500 }}>sankalpjain13ofc@gmail.com</p>
                            </div>
                        </motion.a>

                        {/* Phone */}
                        <motion.div
                            className="card"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.15 }}
                            style={{ display: "flex", alignItems: "flex-start", gap: "16px" }}
                        >
                            <div style={{ width: "44px", height: "44px", borderRadius: "10px", background: "var(--accent-dim)", border: "1px solid rgba(0,212,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                            </div>
                            <div>
                                <p style={{ fontSize: "0.7rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.12em", color: "var(--accent)", marginBottom: "4px" }}>Phone</p>
                                <p style={{ fontSize: "0.95rem", color: "var(--foreground)", fontWeight: 500 }}>+91 8708276178</p>
                            </div>
                        </motion.div>

                        {/* Location */}
                        <motion.div
                            className="card"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                            style={{ display: "flex", alignItems: "flex-start", gap: "16px" }}
                        >
                            <div style={{ width: "44px", height: "44px", borderRadius: "10px", background: "var(--accent-dim)", border: "1px solid rgba(0,212,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="10" r="3" /><path d="M12 21.7C17.3 17 20 13 20 10a8 8 0 1 0-16 0c0 3 2.7 7 8 11.7z" /></svg>
                            </div>
                            <div>
                                <p style={{ fontSize: "0.7rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.12em", color: "var(--accent)", marginBottom: "4px" }}>Location</p>
                                <p style={{ fontSize: "0.95rem", color: "var(--foreground)", fontWeight: 500 }}>New Delhi, India</p>
                            </div>
                        </motion.div>

                        {/* LinkedIn */}
                        <motion.a
                            href="https://www.linkedin.com/in/sankalp-jain-05a876281/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="card"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.25 }}
                            style={{ display: "flex", alignItems: "flex-start", gap: "16px", textDecoration: "none" }}
                        >
                            <div style={{ width: "44px", height: "44px", borderRadius: "10px", background: "var(--accent-dim)", border: "1px solid rgba(0,212,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
                            </div>
                            <div>
                                <p style={{ fontSize: "0.7rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.12em", color: "var(--accent)", marginBottom: "4px" }}>LinkedIn</p>
                                <p style={{ fontSize: "0.95rem", color: "var(--foreground)", fontWeight: 500 }}>Sankalp Jain</p>
                            </div>
                        </motion.a>
                    </div>

                    {/* CTA */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        style={{ textAlign: "center", marginTop: "48px", display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap" }}
                    >
                        <a href="mailto:sankalpjain13ofc@gmail.com" className="btn-accent">
                            Get in Touch →
                        </a>
                        <a
                            href="https://www.linkedin.com/in/sankalp-jain-05a876281/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-outline"
                        >
                            LinkedIn ↗
                        </a>
                        <a
                            href="https://github.com/SANKALP1312JAIN"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-outline"
                        >
                            GitHub ↗
                        </a>
                    </motion.div>
                </div>
            </section>

            {/* Footer */}
            <footer style={{ padding: "24px 0", borderTop: "1px solid var(--border-subtle)" }}>
                <div className="container" style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "space-between", gap: "16px" }}>
                    <p style={{ color: "var(--muted-fg)", fontSize: "0.85rem" }}>
                        © {new Date().getFullYear()} <span style={{ color: "var(--accent)" }}>Sankalp Jain</span>. All rights reserved.
                    </p>
                    <div style={{ display: "flex", gap: "16px" }}>
                        {[
                            { href: "https://www.linkedin.com/in/sankalp-jain-05a876281/", label: "LinkedIn", icon: <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg> },
                            { href: "https://github.com/SANKALP1312JAIN", label: "GitHub", icon: <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" /></svg> },
                            { href: "mailto:sankalpjain13ofc@gmail.com", label: "Email", icon: <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg> },
                        ].map(({ href, label, icon }) => (
                            <a
                                key={label}
                                href={href}
                                target={href.startsWith("http") ? "_blank" : undefined}
                                rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                                aria-label={label}
                                style={{ color: "var(--muted-fg)", transition: "color 0.2s", padding: "6px" }}
                                onMouseEnter={e => (e.currentTarget.style.color = "var(--accent)")}
                                onMouseLeave={e => (e.currentTarget.style.color = "var(--muted-fg)")}
                            >
                                {icon}
                            </a>
                        ))}
                    </div>
                </div>
            </footer>
        </>
    );
}
