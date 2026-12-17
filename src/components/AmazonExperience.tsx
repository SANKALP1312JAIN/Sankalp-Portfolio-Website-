const amazonProjects = [
  {
    category: "Full-Stack Workflow",
    title: "DSP Permission Reviews",
    summary:
      "Built a manager-facing permission-review workflow for logistics partner accounts, with individual and bulk review paths and durable audit history.",
    scope: ["2 Tier-1 APIs", "2 annual review cycles", "Event-driven audit trail"],
    tech: ["Java", "Spring Boot", "React", "TypeScript", "DynamoDB", "DynamoDB Streams", "EventBridge", "SQS"],
    caseStudy: [
      {
        label: "Problem",
        text: "Managers needed a repeatable way to review logistics partner access while preserving reliable state and a long-term audit record.",
      },
      {
        label: "What I built",
        text: "Two APIs in a Tier-1 service, a React and TypeScript bulk-review experience, DynamoDB tracking, and an asynchronous audit pipeline.",
      },
      {
        label: "Key decision",
        text: "I kept the user workflow responsive by recording audit events through DynamoDB Streams, EventBridge, and SQS.",
      },
    ],
  },
  {
    category: "Audience Targeting",
    title: "Audience-Targeted Banners",
    summary:
      "Extended portal notifications with experiment, segment, and resource-based targeting behind one typed contract and safe failure handling.",
    scope: ["3 targeting methods", "3 Production regions", "23 typed context attributes"],
    tech: ["Java", "Spring Boot", "React", "TypeScript", "REST APIs", "AWS CDK", "Feature Flags", "API Contracts"],
    caseStudy: [
      {
        label: "Problem",
        text: "Portal notifications needed several audience-selection methods without coupling targeting failures to page rendering or authorization.",
      },
      {
        label: "What I built",
        text: "A typed 23-attribute request contract supporting experiment, segment, and resource targeting across three Production regions.",
      },
      {
        label: "Key decision",
        text: "Each targeting method runs independently and fails closed, so an unavailable check cannot expose a banner to the wrong audience.",
      },
    ],
  },
  {
    category: "Service Reliability",
    title: "Distributed API Throttling",
    summary:
      "Designed distributed throttling for 12 APIs with separate protection for critical authorization and administrative operations.",
    scope: ["12 APIs", "4 policy scopes", "3 critical + 9 administrative"],
    tech: ["Java", "Spring Boot", "AWS AppConfig", "CloudWatch", "AWS CDK", "Distributed Systems", "Rate Limiting"],
    caseStudy: [
      {
        label: "Problem",
        text: "A Tier-1 service needed burst protection while accounting for different risk levels across authorization and administrative APIs.",
      },
      {
        label: "What I built",
        text: "Regional sustained limits, per-task burst protection, dynamic configuration, monitoring, and policies across four scopes.",
      },
      {
        label: "Key decision",
        text: "The rollout starts in observe-only mode before enforcement so limits can be evaluated safely against real traffic patterns.",
      },
    ],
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
        <div style={{ marginBottom: "40px", maxWidth: "800px" }}>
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
          <p style={{ color: "var(--muted-fg)", lineHeight: 1.8, marginBottom: "16px" }}>
            Built backend and full-stack features for permission reviews and
            audience-targeted notifications, and designed distributed API
            throttling for a Tier-1 service.
          </p>
          <p
            style={{
              background: "var(--accent-dim)",
              border: "1px solid var(--border)",
              borderRadius: "12px",
              color: "var(--muted-fg)",
              fontSize: "0.84rem",
              lineHeight: 1.6,
              padding: "12px 14px",
            }}
          >
            Amazon source code is confidential. These case studies describe the
            problems, verified scope, technologies, and engineering decisions
            without exposing internal implementation details.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 320px), 1fr))",
            gap: "20px",
          }}
        >
          {amazonProjects.map((project) => (
            <article
              key={project.title}
              className="card"
              style={{ height: "100%", display: "flex", flexDirection: "column" }}
            >
              <p
                style={{
                  alignSelf: "flex-start",
                  background: "var(--accent-dim)",
                  border: "1px solid var(--border)",
                  borderRadius: "999px",
                  color: "var(--accent)",
                  fontSize: "0.7rem",
                  fontWeight: 700,
                  letterSpacing: "0.08em",
                  marginBottom: "18px",
                  padding: "5px 10px",
                  textTransform: "uppercase",
                }}
              >
                {project.category}
              </p>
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
                  fontSize: "0.9rem",
                  lineHeight: 1.75,
                  marginBottom: "18px",
                }}
              >
                {project.summary}
              </p>

              <ul
                aria-label={`${project.title} verified scope`}
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "8px",
                  listStyle: "none",
                  marginBottom: "20px",
                }}
              >
                {project.scope.map((item) => (
                  <li
                    key={item}
                    style={{
                      border: "1px solid var(--border-hover)",
                      borderRadius: "8px",
                      color: "var(--foreground)",
                      fontSize: "0.76rem",
                      fontWeight: 700,
                      padding: "6px 9px",
                    }}
                  >
                    {item}
                  </li>
                ))}
              </ul>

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

              <details className="amazon-case-study" style={{ marginTop: "24px" }}>
                <summary
                  style={{
                    color: "var(--accent)",
                    cursor: "pointer",
                    fontSize: "0.88rem",
                    fontWeight: 700,
                  }}
                >
                  View case study
                </summary>
                <div
                  style={{
                    borderTop: "1px solid var(--border-subtle)",
                    display: "flex",
                    flexDirection: "column",
                    gap: "16px",
                    marginTop: "14px",
                    paddingTop: "16px",
                  }}
                >
                  {project.caseStudy.map((section) => (
                    <div key={section.label}>
                      <h4
                        style={{
                          color: "var(--foreground)",
                          fontSize: "0.78rem",
                          fontWeight: 700,
                          letterSpacing: "0.08em",
                          marginBottom: "5px",
                          textTransform: "uppercase",
                        }}
                      >
                        {section.label}
                      </h4>
                      <p
                        style={{
                          color: "var(--muted-fg)",
                          fontSize: "0.84rem",
                          lineHeight: 1.65,
                        }}
                      >
                        {section.text}
                      </p>
                    </div>
                  ))}
                </div>
              </details>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
