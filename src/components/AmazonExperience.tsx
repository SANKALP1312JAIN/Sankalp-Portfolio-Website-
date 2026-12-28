const amazonProjects = [
  {
    category: "Full-Stack Workflow",
    status: "Live in Production",
    statusTone: "accent" as const,
    title: "DSP Permission Baselining",
    summary:
      "Built a recurring, non-blocking access review inside the Logistics Portal Users page so Delivery Service Partner (DSP) managers can audit operator permissions individually or in bulk with a durable history record.",
    scope: ["5,000+ DSPs", "2 Tier-1 APIs", "2 cycles/yr (Jan & Jul)", "Beyond 60-day TTL"],
    tech: ["Java", "Spring Boot", "React", "TypeScript", "DynamoDB", "DynamoDB Streams", "EventBridge", "SQS"],
    caseStudy: [
      {
        label: "Problem",
        text: "DSP owners grant operator permissions (account, finance, and custom roles) that previously persisted indefinitely until manually changed. Without a periodic prompt or verification record, stale access could accumulate silently and create security and compliance exposure.",
      },
      {
        label: "What I built",
        text: "Embedded a twice-yearly review flow (recommended in January and July, delegable to Account Managers) directly in the Users page, where managers already run their team. Added temporary controls, a live progress banner (e.g., \"1 of 8 operators reviewed\"), pending/reviewed filters, and one-by-one or confirmed bulk mark-as-reviewed actions, backed by 2 new Tier-1 service APIs and DynamoDB tracking.",
      },
      {
        label: "Key decision",
        text: "Kept day-to-day administration unblocked—Add User and Edit work unchanged so misconfigured access can be fixed on the spot, and temporary review controls disappear once a review finishes or closes. Audit history is recorded asynchronously as \"Permissions Reviewed\" (with reviewer identity and server-side timestamp) via DynamoDB Streams, EventBridge, and SQS to preserve records beyond the 60-day operational-record TTL.",
      },
      {
        label: "Outcome",
        text: "Deployed to Production ahead of its first January review cycle, giving DSPs a lightweight habit for keeping access tidy and giving the business a lasting compliance trail without slowing anyone down.",
      },
    ],
  },
  {
    category: "Audience Targeting",
    status: "Live in Production",
    statusTone: "accent" as const,
    title: "Audience-Targeted Banners",
    summary:
      "Extended Logistics Portal banners with experiment, segment, and resource-authorization targeting behind a typed 23-attribute contract, plus session-scoped banner dismissal across 20+ portal routes.",
    scope: ["3 targeting modes", "3 Production regions", "23 context attributes", "200+ requests (30d)", "20+ routes"],
    tech: ["Java", "Spring Boot", "React", "TypeScript", "S3", "REST APIs", "AWS CDK", "Feature Flags", "API Contracts"],
    caseStudy: [
      {
        label: "Problem",
        text: "Banners are how teams share updates and coaching on the Logistics Portal, yet every visitor to a route previously saw the same message—even when it applied only to one group. Teams needed precise audience targeting without exposing messages to unintended visitors or risking page disruptions.",
      },
      {
        label: "What I built",
        text: "Implemented a typed 23-attribute user-context contract across 3 Production regions supporting 3 audience types: experiment targeting (showing a banner only to a chosen treatment group via trusted user-context headers), segment targeting (validated, privately stored S3-backed partner lists checked at render time), and resource-authorization targeting (one resource type and up to 3 instances, requiring read authorization for all of them). Also implemented banner dismissal across 20+ Logistics Portal routes, hiding banners across tabs and refreshes within a session and restoring them after a new login.",
      },
      {
        label: "Key decision",
        text: "Scoped targeting strictly to deciding who sees a single banner, failing closed when a check is denied or unavailable. It never blocks page rendering, never alters ordinary untargeted banners, and lets visitors outside the audience continue normally.",
      },
      {
        label: "Outcome",
        text: "Live in Production across 3 regions; received 200+ banner requests within 30 days and supported 5 Production requests for targeted banners across coaching, task management, routing, and shift-summary portal workflows, enabling teams to reach intended DSPs instead of every visitor on a route.",
      },
    ],
  },
  {
    category: "Service Reliability",
    status: "Staged Rollout",
    statusTone: "neutral" as const,
    title: "Distributed API Throttling",
    summary:
      "Designed distributed throttling for 12 Tier-1 service APIs across 4 policy scopes, separating burst protection for critical authorization and administrative operations.",
    scope: ["12 Tier-1 APIs", "4 policy scopes", "3 critical + 9 admin"],
    tech: ["Java", "Spring Boot", "AWS AppConfig", "CloudWatch", "AWS CDK", "Distributed Systems", "Rate Limiting"],
    caseStudy: [
      {
        label: "Problem",
        text: "A Tier-1 service needed burst protection while accounting for different risk profiles across critical authorization endpoints and administrative APIs.",
      },
      {
        label: "What I built",
        text: "Defined regional sustained limits, per-task burst protection, dynamic configuration via AWS AppConfig, CloudWatch monitoring, and differentiated throttling policies across 4 scopes covering 3 critical authorization APIs and 9 administrative APIs.",
      },
      {
        label: "Key decision",
        text: "Started the rollout in observe-only mode before enforcement so rate limits could be evaluated safely against real traffic patterns without risking unintended drops on critical paths.",
      },
      {
        label: "Outcome",
        text: "Established a staged enforcement path across 12 Tier-1 APIs with clear visibility into traffic bursts and risk-tiered protection boundaries.",
      },
    ],
  },
];

const internshipTasks = [
  {
    title: "End-to-End Ownership",
    detail:
      "Owned features from initial design discussion through service model, data layer, backend APIs, React/TypeScript UI, infrastructure, CI/CD pipeline, rollout, and Production support.",
  },
  {
    title: "Cross-Team Platform Integration",
    detail:
      "Collaborated across authorization, auditing, and user-context platform teams to integrate safely with shared Tier-1 systems while keeping changes tightly isolated.",
  },
  {
    title: "Staged Rollouts & Real-User Verification",
    detail:
      "Broke large changes into small, rollback-safe steps promoted through Beta, Gamma, and Production, monitoring closely after each stage and validating real user flows beyond a green build.",
  },
  {
    title: "Stakeholder Demos & Decision Logs",
    detail:
      "Recorded narrated walkthrough demos so teams could inspect live features asynchronously without extra meetings, and documented technical decisions and trade-offs for future maintainers.",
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
        <div style={{ marginBottom: "40px", maxWidth: "820px" }}>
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
            Logistics Portal Platform Team · Jul 2026 – Dec 2026
          </p>
          <p style={{ color: "var(--muted-fg)", lineHeight: 1.8, marginBottom: "16px" }}>
            Shipped two full-stack Logistics Portal projects to Production—DSP
            Permission Baselining and Audience-Targeted Banners—owning them from
            initial design through Beta, Gamma, Production rollout, and ongoing
            support, and designed distributed API throttling for a Tier-1 service.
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
            Amazon source code and internal system names are confidential. These
            case studies summarize the problems, verified scope, engineering
            decisions, and Production outcomes without exposing internal
            implementation details or screenshots.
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
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "8px",
                  marginBottom: "18px",
                }}
              >
                <p
                  style={{
                    background: "var(--accent-dim)",
                    border: "1px solid var(--border)",
                    borderRadius: "999px",
                    color: "var(--accent)",
                    fontSize: "0.7rem",
                    fontWeight: 700,
                    letterSpacing: "0.08em",
                    padding: "5px 10px",
                    textTransform: "uppercase",
                  }}
                >
                  {project.category}
                </p>
                <span
                  style={{
                    background: project.statusTone === "accent" ? "var(--accent-dim)" : "transparent",
                    border:
                      project.statusTone === "accent"
                        ? "1px solid var(--border-hover)"
                        : "1px solid var(--border-subtle)",
                    borderRadius: "999px",
                    color: project.statusTone === "accent" ? "var(--foreground)" : "var(--muted-fg)",
                    fontSize: "0.68rem",
                    fontWeight: 700,
                    letterSpacing: "0.04em",
                    padding: "4px 10px",
                    whiteSpace: "nowrap",
                  }}
                >
                  {project.status}
                </span>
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

              <div style={{ marginTop: "auto", paddingTop: "24px" }}>
                <details className="amazon-case-study">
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
              </div>
            </article>
          ))}
        </div>

        <div style={{ marginTop: "48px" }}>
          <h3
            id="amazon-tasks-heading"
            style={{
              color: "var(--foreground)",
              fontSize: "1.15rem",
              fontWeight: 700,
              marginBottom: "6px",
            }}
          >
            Core Responsibilities &amp; How I Shipped
          </h3>
          <p
            style={{
              color: "var(--muted-fg)",
              fontSize: "0.9rem",
              lineHeight: 1.7,
              marginBottom: "20px",
              maxWidth: "720px",
            }}
          >
            Day-to-day engineering practices across design, delivery, rollout,
            and post-launch support during the six-month internship.
          </p>
          <div
            role="list"
            aria-labelledby="amazon-tasks-heading"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 420px), 1fr))",
              gap: "16px",
            }}
          >
            {internshipTasks.map((task) => (
              <div
                key={task.title}
                role="listitem"
                className="card"
                style={{
                  borderLeft: "3px solid var(--accent)",
                  padding: "20px 22px",
                }}
              >
                <h4
                  style={{
                    color: "var(--foreground)",
                    fontSize: "0.96rem",
                    fontWeight: 700,
                    marginBottom: "6px",
                  }}
                >
                  {task.title}
                </h4>
                <p
                  style={{
                    color: "var(--muted-fg)",
                    fontSize: "0.86rem",
                    lineHeight: 1.65,
                  }}
                >
                  {task.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
