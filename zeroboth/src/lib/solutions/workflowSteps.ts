// Shared implementation-process steps, reused across every solution's
// "How It Works" section. Kept in its own module (rather than inside
// solutionContent.ts) specifically so the hand-crafted content batch files
// can import it without creating a circular dependency with
// solutionContent.ts, which itself imports the merged content map.
export const workflowSteps = [
  { title: "Discovery", description: "Understand your current process, requirements, and how this solution fits into your existing systems." },
  { title: "Planning", description: "Define scope, data structure, and integration points before any development begins." },
  { title: "Development", description: "Build the solution around your actual requirements, with regular check-ins along the way." },
  { title: "Integration", description: "Connect it to the other tools and systems it needs to work alongside." },
  { title: "Deployment", description: "Roll out to production with a clear rollback plan and minimal disruption." },
  { title: "Support", description: "Ongoing monitoring, fixes, and improvements after launch." },
];
