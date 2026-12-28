"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import TechTicker from "@/components/TechTicker"; import AmazonExperience from "@/components/AmazonExperience"; import SkillsSection from "@/components/SkillsSection";
import ProjectCard from "@/components/ProjectCard";
import JourneyStats from "@/components/JourneyStats";
import ContactSection from "@/components/ContactSection";
import AchievementStats from "@/components/AchievementStats";
import ProjectModal, { type ProjectModalData } from "@/components/ProjectModal";

const projectsData: ProjectModalData[] = [
  {
    title: "Signature Verification System",
    description: "Achieved 88% accuracy, 96.1% recall, 88.5% F1, and 95.7% ROC AUC by designing a Siamese Neural Network with contrastive loss. Built a Flask app with OpenCV PDF extraction and web UI for real-time verification.",
    tech: ["PyTorch", "Flask", "OpenCV", "Python", "Siamese Networks", "Deep Learning", "REST API"],
    liveLink: "",
    githubLink: "https://github.com/SANKALP1312JAIN/Sign-verification-project",
    details: {
      overview: "A deep learning-based signature verification system designed for real-time authentication in enterprise environments. The system uses a Siamese Neural Network architecture with contrastive loss to compare signature pairs and determine authenticity, achieving production-grade accuracy for document verification workflows.",
      features: [
        "Siamese Neural Network with contrastive loss for one-shot learning",
        "Flask web application with an intuitive drag-and-drop UI",
        "OpenCV-based PDF extraction for automated signature cropping",
        "Real-time verification with sub-second inference latency",
        "Scalable architecture designed for 1,000+ daily verifications",
        "Support for multiple document formats (PDF, PNG, JPEG)",
      ],
      technical: [
        "Architecture: Siamese Neural Network with shared-weight twin sub-networks and a contrastive loss function for metric learning.",
        "Backend: Flask-based REST API serving the PyTorch model, with OpenCV integration for preprocessing and signature extraction from PDFs.",
        "Training Pipeline: Custom data augmentation strategy with rotation, scaling, and noise injection to improve model robustness against forgery attempts.",
        "Deployment: Modular design with separate inference and preprocessing services for horizontal scaling.",
      ],
      metrics: [
        { label: "Accuracy", value: "88%" },
        { label: "Recall", value: "96.1%" },
        { label: "F1 Score", value: "88.5%" },
        { label: "ROC AUC", value: "95.7%" },
      ],
    },
  },
  {
    title: "Payment Gateway Simulation",
    description: "Architected an API-first intelligent payment orchestration system supporting UPI, card, and wallet flows, simulating 5,000+ transactions. Achieved 92–95% successful completion rate under stress testing.",
    tech: ["Node.js", "Express.js", "MongoDB", "REST APIs", "Microservices", "JavaScript", "JWT"],
    liveLink: "https://payment-gateway-simulation-system.vercel.app",
    githubLink: "https://github.com/SANKALP1312JAIN/Payment-Gateway-Simulation-System",
    details: {
      overview: "An API-first intelligent payment orchestration platform that simulates real-world payment gateway behavior at scale. The system supports multiple payment methods including UPI, credit/debit cards, and digital wallets, with built-in intelligent routing and retry mechanisms for maximizing transaction success rates.",
      features: [
        "Multi-method payment support (UPI, Card, Wallet)",
        "Intelligent payment routing with fallback strategies",
        "Real-time transaction monitoring dashboard",
        "Automated retry logic with exponential backoff",
        "Comprehensive webhook system for merchant notifications",
        "Stress-tested with 5,000+ concurrent transactions",
      ],
      technical: [
        "Architecture: Microservice-oriented design with Express.js handling API orchestration and MongoDB for persistent transaction state management.",
        "Payment Flow: Implements a state machine pattern for tracking transaction lifecycle from initiation through settlement, with idempotent retry handling.",
        "Security: JWT-based authentication, request signing for webhook integrity, and PCI-DSS-aligned data handling practices.",
        "Testing: Custom stress-testing framework simulating burst traffic patterns to validate system behavior under peak load conditions.",
      ],
      metrics: [
        { label: "Transactions Simulated", value: "5,000+" },
        { label: "Success Rate", value: "92–95%" },
        { label: "Payment Methods", value: "3" },
        { label: "Avg Response Time", value: "<200ms" },
      ],
    },
  },
  {
    title: "Prompt Doctor",
    description: "Real-time AI prompt evaluator shipped as a Manifest v3 browser extension integrated into ChatGPT, Gemini, and Claude UIs. Engineered a low-latency (<1s) FastAPI backend with a hybrid inference pipeline (Cloud LLMs + on-device Transformers like spaCy & FLAN-T5) to score and rewrite prompts for clarity and completeness without code changes.",
    tech: ["TypeScript", "FastAPI", "Python", "Transformers", "LLMs", "NLP", "Browser Extension"],
    liveLink: "",
    githubLink: "",
    details: {
      overview: "A browser extension that acts as a real-time copilot for AI interactions, evaluating and improving user prompts before they are sent. Integrates directly into ChatGPT, Gemini, and Claude interfaces without requiring code changes, using a hybrid inference pipeline that combines cloud LLMs with on-device transformers for sub-second analysis.",
      features: [
        "Manifest v3 browser extension with zero-friction UI injection",
        "Real-time prompt scoring for clarity, specificity, and completeness",
        "One-click prompt rewriting with AI-powered suggestions",
        "Hybrid pipeline: Cloud LLMs + on-device models (spaCy, FLAN-T5)",
        "Seamless integration with ChatGPT, Gemini, and Claude",
        "Privacy-first design with local processing when possible",
      ],
      technical: [
        "Extension Architecture: Manifest v3 compliant with content scripts for UI injection, service workers for background processing, and message passing for cross-context communication.",
        "Inference Pipeline: Two-stage hybrid approach — lightweight on-device models (spaCy NER, FLAN-T5) for immediate feedback, with cloud LLM escalation for complex rewrites.",
        "Backend: FastAPI with async request handling, model caching, and connection pooling for <1s end-to-end latency.",
        "Integration: DOM observation pattern for detecting and augmenting input fields across different AI chat interfaces without brittle selectors.",
      ],
      metrics: [
        { label: "Inference Latency", value: "<1s" },
        { label: "Supported Platforms", value: "3" },
        { label: "On-Device Models", value: "2" },
        { label: "Prompt Improvement", value: "~40%" },
      ],
    },
  },
  {
    title: "TuneMySnap",
    description: "AI-powered multimodal recommender mapping image context to music. Built a scalable FastAPI backend integrating CLIP & BLIP models with Gemini and Spotify APIs. Orchestrated containerized ML serving, achieving <3s end-to-end latency, and integrated Firebase OAuth2 for secure preference management.",
    tech: ["FastAPI", "React", "Firebase", "VLMs", "Docker", "Python", "OAuth2", "REST API"],
    liveLink: "",
    githubLink: "",
    details: {
      overview: "An AI-powered multimodal recommendation engine that translates visual context from images into personalized music suggestions. By combining vision-language models (CLIP & BLIP) with Gemini for semantic understanding and the Spotify API for music retrieval, the system creates a unique bridge between visual experiences and auditory mood matching.",
      features: [
        "Image-to-music mapping using CLIP and BLIP vision-language models",
        "Gemini API integration for rich contextual understanding",
        "Spotify API for real-time music search and playlist generation",
        "Firebase OAuth2 for secure user authentication and preferences",
        "Containerized ML serving with Docker for scalability",
        "React frontend with real-time preview and playlist management",
      ],
      technical: [
        "ML Pipeline: CLIP generates image embeddings which are cross-referenced with BLIP-generated captions. Gemini synthesizes both into mood/genre descriptors for Spotify queries.",
        "Backend: FastAPI with async endpoint handling, model preloading, and response caching to achieve <3s end-to-end latency.",
        "Infrastructure: Docker Compose orchestrating separate containers for the API server, ML model serving, and Redis caching layer.",
        "Auth & State: Firebase Auth with OAuth2 flow, Firestore for user preference persistence, and session-based recommendation history.",
      ],
      metrics: [
        { label: "E2E Latency", value: "<3s" },
        { label: "VLMs Used", value: "2" },
        { label: "APIs Integrated", value: "3" },
        { label: "Containerized Services", value: "3" },
      ],
    },
  },
  {
    title: "ForgeData",
    description: "Modular GAN-based synthetic data platform with 7+ architectures (CTGAN, DP-CTGAN, SMOTE-CTGAN, DoppelGANger, TextGAN, MedGAN). Features a GAN Selector agent, Privacy Guardian for GDPR/HIPAA/CCPA compliance, and a LangGraph-powered Responsible AI system for bias detection — all wired to a React/Next.js dashboard.",
    tech: ["PyTorch", "GANs", "LangGraph", "React", "Next.js", "FastAPI", "Python", "TypeScript"],
    liveLink: "",
    githubLink: "https://github.com/SANKALP1312JAIN/SYNTHETIC-DATASET-GENERATOR",
    details: {
      overview: "A comprehensive synthetic data generation platform that leverages 7+ GAN architectures to produce privacy-compliant, high-fidelity datasets. The system features an intelligent GAN Selector agent, a Privacy Guardian module for regulatory compliance, and a LangGraph-powered Responsible AI pipeline for automated bias detection and mitigation.",
      features: [
        "7+ GAN architectures: CTGAN, DP-CTGAN, SMOTE-CTGAN, DoppelGANger, TextGAN, MedGAN, and more",
        "Intelligent GAN Selector agent for automated architecture recommendation",
        "Privacy Guardian for GDPR, HIPAA, and CCPA compliance validation",
        "LangGraph-powered Responsible AI system for bias detection",
        "Interactive React/Next.js dashboard for data visualization",
        "Modular plugin architecture for adding new GAN variants",
      ],
      technical: [
        "GAN Framework: Modular PyTorch-based architecture with a unified training loop, supporting tabular, time-series, text, and medical data generation through specialized GAN variants.",
        "Privacy Layer: Differential privacy integration (DP-CTGAN) with configurable epsilon budgets, plus automated PII detection and redaction pipeline.",
        "Responsible AI: LangGraph orchestration of bias detection agents that analyze generated data for demographic parity, equalized odds, and statistical fairness metrics.",
        "Dashboard: Next.js frontend with real-time training progress, data quality metrics, and interactive comparison views between synthetic and original distributions.",
      ],
      metrics: [
        { label: "GAN Architectures", value: "7+" },
        { label: "Compliance Standards", value: "3" },
        { label: "Data Types Supported", value: "4" },
        { label: "Bias Metrics", value: "3+" },
      ],
    },
  },
  {
    title: "SAR to Optical Translation",
    description: "Built a ResNet18-based U-Net encoder-decoder architecture to translate synthetic aperture radar (SAR) satellite images into full-color optical images using paired image training for remote sensing applications.",
    tech: ["PyTorch", "SMP", "ResNet18", "Computer Vision", "Python", "Deep Learning"],
    liveLink: "",
    githubLink: "",
    details: {
      overview: "A deep learning system that translates synthetic aperture radar (SAR) satellite imagery into photorealistic optical images using a U-Net architecture with a ResNet18 encoder. This enables visual interpretation of all-weather SAR data for remote sensing applications where optical imagery may be unavailable due to cloud cover or nighttime conditions.",
      features: [
        "ResNet18-based U-Net encoder-decoder for image-to-image translation",
        "Paired SAR-optical image training with custom data pipeline",
        "All-weather image generation from radar data",
        "SMP (Segmentation Models PyTorch) integration for model flexibility",
        "Support for multi-band SAR input channels",
        "Qualitative and quantitative evaluation framework",
      ],
      technical: [
        "Architecture: U-Net with a pretrained ResNet18 encoder backbone, skip connections for preserving spatial information, and transposed convolution decoder for progressive upsampling.",
        "Training: Paired image training with L1 + perceptual loss (VGG-based) to balance pixel-level accuracy with visual quality in generated optical images.",
        "Data Pipeline: Custom PyTorch Dataset class handling SAR-optical pair alignment, radiometric normalization, and augmentation (random crops, flips, rotations).",
        "Framework: Built on Segmentation Models PyTorch (SMP) for modular architecture experimentation, enabling quick swaps between encoder backbones.",
      ],
      metrics: [
        { label: "Encoder Backbone", value: "ResNet18" },
        { label: "Input Resolution", value: "256×256" },
        { label: "Architecture", value: "U-Net" },
        { label: "Loss Functions", value: "L1+VGG" },
      ],
    },
  },
];

const skillsData: Record<string, string[]> = { "Core Computer Science": ["Data Structures & Algorithms", "Operating Systems", "DBMS", "Computer Networks", "OOP", "Software Engineering", "Computer Architecture", "Theory of Computation", "Design & Analysis of Algorithms"], "Mathematics for CS": ["Discrete Mathematics", "Probability & Statistics"], "Artificial Intelligence & Data": ["Machine Learning", "Deep Learning", "Natural Language Processing", "Computer Vision"], };

export default function Home() {
  const [selectedProject, setSelectedProject] = useState<ProjectModalData | null>(null);

  return (
    <div style={{ minHeight: "100vh", background: "var(--background)", color: "var(--foreground)" }}>
      <Navbar />
      <main>
        <HeroSection />
        <TechTicker />        <AmazonExperience />        <SkillsSection />

        {/* ── Projects ── */}
        <section id="projects" style={{ padding: "96px 0", borderTop: "1px solid var(--border-subtle)" }}>
          <div className="container">
            <div style={{ marginBottom: "56px" }}>
              <p className="section-label">My Work</p>
              <h2 style={{ fontSize: "clamp(1.8rem, 4vw, 2.8rem)", fontWeight: 800, letterSpacing: "-0.02em", color: "var(--foreground)" }}>
                Featured Projects
              </h2>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 480px), 1fr))", gap: "24px" }}>
              {projectsData.map((project, idx) => (
                <ProjectCard
                  key={project.title}
                  index={idx}
                  title={project.title}
                  description={project.description}
                  tech={project.tech}
                  liveLink={project.liveLink}
                  githubLink={project.githubLink}
                  onViewProject={() => setSelectedProject(project)}
                />
              ))}
            </div>
          </div>
        </section>

        <JourneyStats />

        {/* ── About ── */}
        <section id="about" style={{ padding: "96px 0", borderTop: "1px solid var(--border-subtle)" }}>
          <div className="container">
            <div style={{ marginBottom: "56px" }}>
              <p className="section-label">Background</p>
              <h2 style={{ fontSize: "clamp(1.8rem, 4vw, 2.8rem)", fontWeight: 800, letterSpacing: "-0.02em", color: "var(--foreground)" }}>
                About Me
              </h2>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "24px" }} className="about-grid">
              {/* Bio */}
              <div className="card" style={{ borderLeft: "3px solid var(--accent)" }}>
                <p className="section-label">Who I am</p>
                <p style={{ color: "var(--muted-fg)", lineHeight: 1.8, marginBottom: "16px" }}>
                  I&apos;m <strong style={{ color: "var(--foreground)" }}>Sankalp Jain</strong>, a Computer Science undergraduate at{" "}
                  <strong style={{ color: "var(--foreground)" }}>Delhi Technological University</strong> (CGPA: <strong style={{ color: "var(--accent)" }}>8.44</strong>). I build production-grade backend and full-stack systems, alongside applied AI products. Most recently, I worked as a Software Development Engineer Intern at Amazon.
                </p>
                <p style={{ color: "var(--muted-fg)", lineHeight: 1.8, marginBottom: "16px" }}>
                  As an ML Intern at <strong style={{ color: "var(--foreground)" }}>Indian Oil Corporation Limited</strong>, I designed deep learning pipelines for signature verification achieving{" "}
                  <strong style={{ color: "var(--accent)" }}>88% accuracy</strong> and <strong style={{ color: "var(--accent)" }}>96.1% recall</strong>.
                </p>
                <p style={{ color: "var(--muted-fg)", lineHeight: 1.8 }}>
                  I&apos;ve solved <strong style={{ color: "var(--accent)" }}>800+ problems</strong> on LeetCode, earning a{" "}
                  <strong style={{ color: "var(--foreground)" }}>Knight badge</strong> with rating <strong style={{ color: "var(--accent)" }}>1850+</strong>, placing me in the top <strong style={{ color: "var(--accent)" }}>3.5%</strong> globally.
                </p>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 340px), 1fr))", gap: "24px" }}>
                {/* Education */}
                <div className="card">
                  <p className="section-label">Education</p>
                  <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
                    <div style={{ paddingLeft: "16px", borderLeft: "2px solid var(--accent)" }}>
                      <h4 style={{ fontSize: "1rem", fontWeight: 700, color: "var(--foreground)", marginBottom: "4px" }}>Delhi Technological University</h4>
                      <p style={{ fontSize: "0.82rem", color: "var(--accent)", fontWeight: 600, marginBottom: "4px" }}>Aug 2023 – May 2027</p>
                      <p style={{ fontSize: "0.85rem", color: "var(--muted-fg)" }}>B.Tech in CSE · CGPA: 8.44</p>
                    </div>
                    <div style={{ paddingLeft: "16px", borderLeft: "2px solid var(--border)" }}>
                      <h4 style={{ fontSize: "1rem", fontWeight: 700, color: "var(--foreground)", marginBottom: "4px" }}>Sant Gyaneshwar Model School</h4>
                      <p style={{ fontSize: "0.82rem", color: "var(--muted-fg)", fontWeight: 600, marginBottom: "4px" }}>Apr 2022 – Mar 2023</p>
                      <p style={{ fontSize: "0.85rem", color: "var(--muted-fg)" }}>Senior Secondary (CBSE) · 93.8%</p>
                    </div>
                    <div style={{ paddingLeft: "16px", borderLeft: "2px solid var(--border)" }}>
                      <h4 style={{ fontSize: "1rem", fontWeight: 700, color: "var(--foreground)", marginBottom: "4px" }}>Delhi Public School, Panipat Refinery</h4>
                      <p style={{ fontSize: "0.82rem", color: "var(--muted-fg)", fontWeight: 600, marginBottom: "4px" }}>Apr 2020 – Mar 2021</p>
                      <p style={{ fontSize: "0.85rem", color: "var(--muted-fg)" }}>Secondary Examination (CBSE) · 93.0%</p>
                    </div>
                  </div>
                </div>

                {/* Achievements — live stats via AchievementStats client component */}
                <AchievementStats />

                {/* Experience */}
                <div className="card">
                  <p className="section-label">Experience</p>
                  <div style={{ marginBottom: "24px", paddingLeft: "16px", borderLeft: "2px solid var(--accent)" }}>
                    <h4 style={{ fontSize: "1rem", fontWeight: 700, color: "var(--foreground)", marginBottom: "4px" }}>Software Development Engineer Intern</h4>
                    <p style={{ fontSize: "0.82rem", color: "var(--accent)", fontWeight: 600, marginBottom: "4px" }}>Jul – Dec 2026</p>
                    <p style={{ fontSize: "0.85rem", color: "var(--foreground)", fontWeight: 600, marginBottom: "12px" }}>Amazon · Logistics Portal Platform Team</p>
                    <ul style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                      {[
                        "Shipped DSP Permission Baselining to Production across 5,000+ DSPs (2 review cycles annually) with individual and bulk review UI, 2 Tier-1 APIs, DynamoDB tracking, and an async audit pipeline beyond the 60-day operational-record TTL",
                        "Launched Audience-Targeted Banners across 3 Production regions (3 targeting modes, 23 typed user-context attributes), receiving 200+ banner requests within 30 days and supporting 5 Production requests for targeted banners",
                        "Implemented session-scoped banner dismissal across 20+ Logistics Portal routes, hiding banners across tabs and refreshes and restoring them after a new login",
                        "Designed distributed API throttling across 12 Tier-1 APIs (3 critical authorization, 9 administrative) and 4 policy scopes with regional/per-task limits and observe-only staged enforcement",
                        "Owned changes end to end across service model, backend, UI, infrastructure, Beta → Gamma → Production rollouts, demos, and Production support",
                      ].map(item => (
                        <li key={item} style={{ display: "flex", gap: "8px", fontSize: "0.85rem", color: "var(--muted-fg)" }}>
                          <span style={{ color: "var(--accent)", flexShrink: 0 }}>→</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div style={{ paddingLeft: "16px", borderLeft: "2px solid var(--accent)" }}>
                    <h4 style={{ fontSize: "1rem", fontWeight: 700, color: "var(--foreground)", marginBottom: "4px" }}>Machine Learning Intern</h4>
                    <p style={{ fontSize: "0.82rem", color: "var(--accent)", fontWeight: 600, marginBottom: "4px" }}>June – July 2025</p>
                    <p style={{ fontSize: "0.85rem", color: "var(--foreground)", fontWeight: 600, marginBottom: "12px" }}>Indian Oil Corporation Limited</p>
                    <ul style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                      {["Achieved 88% accuracy, 96.1% recall in signature verification using Siamese Neural Networks", "Built Flask app with OpenCV for real-time signature verification web UI", "System designed for 1,000+ daily verifications with scalable architecture"].map(item => (
                        <li key={item} style={{ display: "flex", gap: "8px", fontSize: "0.85rem", color: "var(--muted-fg)" }}>
                          <span style={{ color: "var(--accent)", flexShrink: 0 }}>→</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Coursework */}
                <div className="card">
                  <p className="section-label">Relevant Coursework</p>
                  <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                    {Object.entries(skillsData).map(([category, items]) => (
                      <div key={category}>
                        <p style={{ fontSize: "0.7rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.12em", color: "var(--muted-fg)", marginBottom: "8px" }}>{category}</p>
                        <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                          {items.map(skill => (
                            <span key={skill} className="tag">{skill}</span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <ContactSection />
      </main>

      {/* Project Preview Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
