// All strings are raw HTML fragments: escape & as &amp; and keep <b>/<code>/<a> markup inline.
// Style rule: no em dashes (—) in resume prose; build.js enforces this. En dashes (–) in
// date ranges are fine. The "paid conversion quadrupled" metric is deliberately excluded
// from all public resume content; do not add it.

const shared = {
  description:
    "Senior full-stack engineer and engineering leader with 20+ years building production web applications.",

  contact: [
    { label: "location", html: `<span>Toronto, ON</span>` },
    { label: "contact", html: `<a href="https://linkedin.com/in/ryandrewjohnson">reach out via LinkedIn →</a>` },
    { label: "linkedin", html: `<a href="https://linkedin.com/in/ryandrewjohnson">/in/ryandrewjohnson</a>` },
    { label: "site", html: `<a href="https://ryanjohnson.ca">ryanjohnson.ca</a>` },
  ],

  summary: `Twenty years building <span class="em">production web applications</span> across consumer products, financial services, and digital agencies. Hands-on daily, leading from inside the codebase.`,

  skills: [
    { cat: "languages", items: ["TypeScript", "JavaScript", "Ruby", "SQL"] },
    { cat: "frameworks", items: ["React", "Next.js", "Node.js", "Ruby on Rails", "GraphQL", "graphql-ruby", "Apollo"] },
    { cat: "infrastructure", items: ["AWS", "Kubernetes (EKS)", "Terraform", "ArgoCD", "GitHub Actions", "Cloudflare", "Docker"] },
    { cat: "data", items: ["PostgreSQL", "Elasticsearch", "Redshift", "Redis"] },
    { cat: "tooling &amp; ai", items: ["Stripe", "Sentry", "Claude Code", "Cursor", "Claude Agent SDK"] },
  ],

  employment: {
    careguideDirector: {
      company: "CareGuide",
      title: "Director of Engineering",
      dates: "Jan 2022 – Present",
      loc: "Toronto, ON",
      note: "Promoted from Principal Engineer",
    },
    careguidePrincipal: {
      company: "CareGuide",
      title: "Principal Engineer",
      dates: "Jun 2020 – Jan 2022",
      loc: "Toronto, ON",
      note: "Joined as contractor → full-time",
    },
    torstar: {
      company: "Torstar Digital",
      title: "Full Stack Engineer",
      dates: "Aug 2018 – Jun 2020",
      loc: "Toronto, ON",
    },
  },

  principalBullets: [
    `Built CareGuide's end-to-end <b>signup and onboarding flow</b> from scratch: a multi-step Next.js wizard backed by Rails + GraphQL covering user creation, location, services, plan selection, and payment (with Apple Pay).`,
    `Owned a major <code>graphql-ruby</code> gem upgrade (~37K-line diff) and the corresponding frontend binding updates: foundational platform work that touched every feature in the application.`,
    `Led a complete redesign of the <b>messaging/inbox system</b> across both Next.js and Rails: conversation states (favorite, archive, unread, interested), filters, real-time unread counts, phone-call integration, and optimistic UI.`,
  ],

  torstarBullets: [
    `Tech lead for a 4-person engineering team working on <b>thestar.com</b> (React, Node.js, Adobe Experience Manager); shared architect responsibilities with peer tech leads.`,
    `Built a <b>serverless application</b> end-to-end using AWS Lambda (Node.js), AppSync, and Aurora Serverless on the Serverless Framework.`,
    `Migrated a legacy application onto a modern stack of <code>Next.js</code>, <code>TypeScript</code>, and <code>Apollo GraphQL</code>.`,
  ],

  earlier: {
    dates: "2005 – 2018",
    span: "13 years",
    engagements: [
      { nm: "Scotiabank iTrade", rl: "React / Redux / TypeScript onboarding" },
      { nm: "McKinsey &amp; Company MDL", rl: "Client-team MVP delivery, 16-week sprints" },
      { nm: "Quandl", rl: "" },
      { nm: "Huge", rl: "" },
      { nm: "Venzee", rl: "" },
      { nm: "Nurun", rl: "" },
    ],
    returnContracts: [
      { nm: "TAXI", rl: "Associate Tech Director · returned as contractor" },
      { nm: "SapientNitro", rl: "Manager, Interactive Development · returned as contractor" },
    ],
    notableClients: ["Walmart Canada", "Loblaw", "Harley-Davidson", "Four Seasons", "Sportsnet", "RBC", "Telus"],
  },

  education: [
    { meta: "2004 – 2005", school: "Sheridan College", detail: "Postgraduate Certificate, Interactive Multimedia" },
    { meta: "2001 – 2003", school: "Confederation College", detail: "Multimedia Production" },
  ],

  teaching: {
    meta: `online course<br> teaching`,
    title: "React for Beginners",
    detail: `Online course on React fundamentals, published on <a href="https://www.udemy.com/course/react-for-beginners-build-an-app-and-learn-the-fundamental/">Udemy</a> and <a href="https://www.skillshare.com/en/classes/react-for-beginners-build-an-app-and-learn-the-fundamentals/365381517">Skillshare</a>.`,
  },
};

const variants = {
  leadership: {
    slug: "leadership",
    pageTitle: "Ryan Johnson — Senior Engineer & Engineering Leader",
    pdfName: "Ryan_Johnson_Engineering_Leader.pdf",
    chip: "Hands-on engineering leader",
    tagline: `Director of Engineering at <a href="https://careguide.com">CareGuide</a>, leading <a href="https://nannylane.com">Nanny Lane</a> product engineering and DevOps across the org. Lately: building autonomous coding agents on Anthropic's Agent SDK.`,
    director: {
      lede: `Lead engineering for Nanny Lane (Next.js + Ruby on Rails + GraphQL) and own DevOps across all CareGuide consumer brands.`,
      bullets: [
        `Took ownership of all DevOps after a third-party vendor exited; ramped up on <code>Terraform</code> and <code>Kubernetes</code> in a week, then drove modernization across <b>12+ workspaces</b>: Terraform Cloud with PR-based plan/apply, ArgoCD GitOps, NGINX → ALB ingress migration, Cloudflare → Terraform import, and self-hosted Redshift (replacing a vendor-managed BI warehouse for significant annual savings).`,
        `Designed and led <b>PR-per-branch ephemeral staging environments</b>: every PR provisions an isolated namespace, Postgres database, Elasticsearch index, DNS, ALB ingress, and Cloudflare Zero Trust access, then tears down on close, eliminating static-staging contention and unblocking AI-assisted parallel feature development. First 12 weeks: <b>92 on-demand environments</b>, ~38 staging deploys/week, api production releases up from ~6 to ~9 per week.`,
        `Built <b>Agent Smith</b>, an autonomous coding agent system on the <code>Claude Agent SDK</code>; generic engine plus per-product adapters that integrate with the PR staging system to let agents validate their own work via the end-to-end test suite. Non-engineers (product, marketing, design) now spin up environments from agent-driven Jira work.`,
        `Led overhaul of Nanny Lane's <b>Stripe subscription stack</b> (unified payment flows, 3DS compliance, race-condition protection, orphaned-subscription prevention) and drove the business-model shift from free-tier to paid-required tiers: an entitlements refactor with access driven by features attached to Stripe products rather than isSubscribed-style checks, rolled out via a 4-month controlled experiment.`,
        `Architected a custom <b>Elasticsearch indexing system</b> that scores fields by update cost, queuing cheap updates immediately and deferring expensive ones; separately, lifted mobile PageSpeed scores from the low 70s into the 90s and added <b>~30K Good URLs</b> in Google Search Console by overhauling Cloudflare caching for landing pages.`,
      ],
    },
    earlierMode: "full",
    earlierSummary: `Full-stack developer, tech lead, and consultant across financial services and digital agencies.`,
  },

  ic: {
    slug: "ic",
    pageTitle: "Ryan Johnson — Senior Software Engineer",
    pdfName: "Ryan_Johnson_Senior_Engineer.pdf",
    chip: "Hands-on senior engineer",
    tagline: `Hands-on engineer at <a href="https://careguide.com">CareGuide</a>: I ship <a href="https://nannylane.com">Nanny Lane</a> features in TypeScript and Ruby, own our AWS/Kubernetes platform end to end, and lately build autonomous coding agents on Anthropic's Agent SDK. I hold a Director title but have stayed deliberately hands-on, and I'm looking for senior IC roles where building is the job.`,
    director: {
      lede: `Product engineer and platform owner for Nanny Lane (Next.js + Ruby on Rails + GraphQL); I also own DevOps across all CareGuide consumer brands and ship production code weekly.`,
      bullets: [
        `Designed and built <b>PR-per-branch ephemeral staging environments</b>: every PR provisions an isolated namespace, Postgres database, Elasticsearch index, DNS, ALB ingress, and Cloudflare Zero Trust access, then tears down on close. Reworked e2e seed data into layers (deploy-time seeds plus per-commit resets) so the full test suite runs on every commit. First 12 weeks: <b>92 on-demand environments</b>, ~38 staging deploys/week, api production releases up from ~6 to ~9 per week.`,
        `Built <b>Agent Smith</b>, an autonomous coding agent system on the <code>Claude Agent SDK</code>: a generic engine plus per-product adapters, integrated with the PR staging system so agents validate their own work against the e2e suite. Non-engineers (product, marketing, design) now spin up environments from agent-driven Jira work.`,
        `Took ownership of all DevOps after a third-party vendor exited: ramped on <code>Terraform</code> and <code>Kubernetes</code> in a week, then personally modernized <b>12+ workspaces</b> (Terraform Cloud with PR-based plan/apply, ArgoCD GitOps, NGINX to ALB ingress migration, Cloudflare imported into Terraform, self-hosted Redshift replacing a vendor-managed BI warehouse for significant annual savings).`,
        `Rebuilt Nanny Lane's <b>Stripe subscription stack</b> (unified payment flows, 3DS compliance, race-condition protection, orphaned-subscription prevention) and implemented the entitlements refactor behind our free-to-paid business model shift: access driven by features attached to Stripe products rather than isSubscribed-style checks, rolled out over a 4-month controlled experiment.`,
        `Architected and implemented a custom <b>Elasticsearch indexing system</b> that scores fields by update cost, applying cheap updates immediately and deferring expensive ones. Separately, overhauled Cloudflare caching for landing pages, lifting mobile PageSpeed from the low 70s into the 90s and adding <b>~30K Good URLs</b> in Google Search Console.`,
        `Alongside the IC work above: I lead Nanny Lane's engineering team and set its technical direction.`,
      ],
    },
    earlierMode: "compact",
    earlierSummary: `Full-stack developer and tech lead across financial services and digital agencies, including Scotiabank iTrade (React/Redux/TypeScript onboarding), McKinsey &amp; Company, TAXI, SapientNitro, and Huge. Clients included Walmart Canada, Loblaw, Harley-Davidson, and Four Seasons.`,
  },
};

module.exports = { shared, variants };
