const skillGroups = [
  {
    title: "Backend & Full-Stack",
    description: "Production application development across service APIs and portal experiences.",
    skills: ["Java", "Spring Boot", "React", "TypeScript", "REST APIs"],
    amazon: true,
  },
  {
    title: "Cloud & Infrastructure",
    description: "AWS services used for data, event processing, configuration, monitoring, and infrastructure.",
    skills: ["AWS", "DynamoDB", "DynamoDB Streams", "S3", "EventBridge", "SQS", "AWS AppConfig", "CloudWatch", "AWS CDK"],
    amazon: true,
  },
  {
    title: "Architecture & Reliability",
    description: "Engineering practices used to build safe, observable, and scalable systems.",
    skills: ["API Design", "Event-Driven Architecture", "Distributed Systems", "Rate Limiting", "Dynamic Configuration", "Observability", "Feature Flags", "Fail-Closed Design"],
    amazon: true,
  },
  {
    title: "Applied AI",
    description: "Frameworks and methods used across machine-learning and computer-vision projects.",
    skills: ["Python", "PyTorch", "TensorFlow", "scikit-learn", "LangGraph", "NLP", "Computer Vision"],
    amazon: false,
  },
  {
    title: "Additional Engineering",
    description: "Technologies used across backend, frontend, data, and developer-tooling projects.",
    skills: ["C++", "Node.js", "Express.js", "FastAPI", "Flask", "Next.js", "MongoDB", "MySQL", "Firebase", "Docker", "Git", "Linux"],
    amazon: false,
  },
];

export default function SkillsSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      style={{ padding: "96px 0", borderTop: "1px solid var(--border-subtle)" }}
    >
      <div className="container">
        <div style={{ marginBottom: "40px", maxWidth: "760px" }}>
          <p className="section-label">Applied Skills</p>
          <h2
            id="skills-heading"
            style={{
              color: "var(--foreground)",
              fontSize: "clamp(1.8rem, 4vw, 2.8rem)",
              fontWeight: 800,
              letterSpacing: "-0.02em",
              marginBottom: "12px",
            }}
          >
            Technologies I have used to build real systems
          </h2>
          <p style={{ color: "var(--muted-fg)", lineHeight: 1.8 }}>
            The highlighted groups contain the technologies and engineering
            practices I used during my Amazon internship. The remaining groups
            cover my applied AI and personal-project work.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 320px), 1fr))",
            gap: "20px",
          }}
        >
          {skillGroups.map((group) => (
            <article
              key={group.title}
              className="card"
              style={{
                borderTop: group.amazon ? "3px solid var(--accent)" : undefined,
                height: "100%",
              }}
            >
              {group.amazon && (
                <p
                  style={{
                    color: "var(--accent)",
                    fontSize: "0.7rem",
                    fontWeight: 700,
                    letterSpacing: "0.1em",
                    marginBottom: "10px",
                    textTransform: "uppercase",
                  }}
                >
                  Used at Amazon
                </p>
              )}
              <h3
                style={{
                  color: "var(--foreground)",
                  fontSize: "1.1rem",
                  fontWeight: 700,
                  marginBottom: "8px",
                }}
              >
                {group.title}
              </h3>
              <p
                style={{
                  color: "var(--muted-fg)",
                  fontSize: "0.86rem",
                  lineHeight: 1.65,
                  marginBottom: "18px",
                }}
              >
                {group.description}
              </p>
              <ul
                aria-label={`${group.title} skills`}
                style={{ display: "flex", flexWrap: "wrap", gap: "8px", listStyle: "none" }}
              >
                {group.skills.map((skill) => (
                  <li key={skill} className="tag">
                    {skill}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
