export const demoLinks = {
  pullRequest: "https://github.com/webfixdesk/contact-form-rescue-demo/pull/2",
  issue: "https://github.com/webfixdesk/contact-form-rescue-demo/issues/1",
  ci: "https://github.com/webfixdesk/contact-form-rescue-demo/actions/runs/29183283467",
  organization: "https://github.com/webfixdesk",
} as const;

export const navigation = [
  { label: "Case study", href: "#case-study" },
  { label: "Scope", href: "#scope" },
  { label: "Process", href: "#process" },
  { label: "Send an issue", href: "#contact" },
] as const;

export const trustSignals = [
  "Fixed scope",
  "Staging-first",
  "Regression tested",
  "Review-ready handoff",
] as const;

export const problems = [
  "Valid form submissions are being rejected",
  "A frontend and API contract no longer match",
  "A third-party API flow fails after an update",
  "One technical issue is blocking an agency delivery",
] as const;

export const services = [
  {
    title: "Form Rescue",
    code: "FRM-01",
    items: [
      "Submission failures",
      "Client and server validation mismatches",
      "Server Action or Route Handler defects",
      "Loading, success and error-state bugs",
      "Regression coverage",
    ],
  },
  {
    title: "API Rescue",
    code: "API-01",
    items: [
      "Broken request and response contracts",
      "Authentication and header problems",
      "Third-party API failures",
      "Error-handling defects",
      "Regression coverage",
    ],
  },
] as const;

export const caseStudySteps = [
  "Visitors could complete the form.",
  "Every valid submission returned an error.",
  "The frontend sent `fullName` while the API required `name`.",
  "The request contract was aligned with a minimal code change.",
  "Five regression tests, lint, production build and CI checks passed.",
] as const;

export const processSteps = [
  {
    title: "Send the issue",
    body: "Share the reproduction steps, repository context and expected behaviour.",
  },
  {
    title: "Feasibility review",
    body: "We confirm whether the issue fits the repair sprint and provide a fixed quote.",
  },
  {
    title: "Repair and verify",
    body: "We reproduce the issue, implement the minimal fix, add tests and verify the result.",
  },
  {
    title: "Review-ready handoff",
    body: "You receive the pull request, verification notes, risks and rollback instructions.",
  },
] as const;

export const deliverables = [
  "Root-cause summary",
  "Focused code fix",
  "Regression tests",
  "Test, lint and build results",
  "Review-ready pull request",
  "Verification evidence",
  "Risk and rollback notes",
] as const;

export const scope = {
  goodFit: [
    "One broken form flow",
    "One broken API flow",
    "Reproducible issue",
    "Repository access available",
    "Staging or safe test environment available",
    "Clear expected behaviour",
  ],
  notIncluded: [
    "New application development",
    "Broad redesigns",
    "Large framework or database migrations",
    "Production database operations",
    "Open-ended feature development",
    "Projects without reproducible steps",
    "Security or compliance audits",
  ],
} as const;
