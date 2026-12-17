const amazonProjects = [
  {
    title: "DSP Permission Reviews",
    description:
      "Built a manager-facing permission-review workflow for logistics partner accounts, with individual and bulk review paths, durable audit history, and clear handling for partial and concurrent updates.",
    tech: ["Spring Boot", "React", "DynamoDB", "Audit Workflows"],
  },
  {
    title: "Audience-Targeted Banners",
    description:
      "Extended portal notifications with Weblab, Segment, and Resource-based audience targeting behind typed contracts. Each targeting method stays isolated and fails closed when its check cannot run.",
    tech: ["Spring Boot", "React", "TypeScript", "REST APIs"],
  },
  {
    title: "Distributed API Throttling",
    description:
      "Designed distributed throttling for 12 APIs across four policy scopes, separating three critical authorization APIs from nine administrative APIs. Combined regional sustained limits, per-task burst protection, dynamic configuration, and an observe-only-to-enforcement rollout.",
    tech: ["Java", "Spring Boot", "Distributed Systems", "Observability"],
  },
];

export default function AmazonExperience() {
  return (
    <section
      id="experience"
      aria-labelledby="amazon-experience-heading"
      style={{ padding: "96px 0", borderTop: "1px solid var(--border-subtle)" }}
    >
      <div className="container">
        <div style={{ marginBottom: "40px" }}>
          <p className="section-label">Latest Experience</p>
          <h2
            id="amazon-experience-heading"
            style={{
              fontSize: "clamp(1.8rem, 4vw, 2.8rem)",
              fontWeight: 800,
              letterSpacing: "-0.02em",
              color: "var(--foreground)",
              marginBottom: "12px",
            }}
          >
            Software Development Engineer Intern at Amazon
          </h2>
          <p
            style={{
              color: "var(--accent)",
              fontWeight: 700,
              marginBottom: "12px",
            }}
          >
            Logistics Platform Portal Team · Jun 2026 – Dec 2026
          </p>
          <p
            style={{
              color: "var(--muted-fg)",
              lineHeight: 1.8,
              maxWidth: "780px",
            }}
          >
            Built backend and full-stack features for permission reviews and
            audience-targeted notifications, and designed distributed API
            throttling for a Tier-1 service. The source code remains
            confidential, so these summaries focus on the problems solved and
            the engineering decisions behind them.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))",
            gap: "20px",
          }}
        >
          {amazonProjects.map((project) => (
            <article
              key={project.title}
              className="card"
              style={{ height: "100%", display: "flex", flexDirection: "column" }}
            >
              <div
                aria-label="Confidential work; source code is not public"
                style={{
                  alignSelf: "flex-start",
                  border: "1px solid var(--border)",
                  borderRadius: "999px",
                  color: "var(--muted-fg)",
                  fontSize: "0.7rem",
                  fontWeight: 700,
                  letterSpacing: "0.08em",
                  marginBottom: "18px",
                  padding: "5px 10px",
                  textTransform: "uppercase",
                }}
              >
                Amazon · Confidential
              </div>
              <h3
                style={{
                  color: "var(--foreground)",
                  fontSize: "1.2rem",
                  fontWeight: 700,
                  lineHeight: 1.35,
                  marginBottom: "12px",
                }}
              >
                {project.title}
              </h3>
              <p
                style={{
                  color: "var(--muted-fg)",
                  flex: 1,
                  fontSize: "0.9rem",
                  lineHeight: 1.75,
                  marginBottom: "24px",
                }}
              >
                {project.description}
              </p>
              <ul
                aria-label={`${project.title} technologies`}
                style={{ display: "flex", flexWrap: "wrap", gap: "8px", listStyle: "none" }}
              >
                {project.tech.map((technology) => (
                  <li key={technology} className="tag">
                    {technology}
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
