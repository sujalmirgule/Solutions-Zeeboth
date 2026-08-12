// Solution.features/benefits/useCases/integrations are String[] in the DB.
// Solution.workflow/faqs are JSON arrays of {title,description}/{question,answer}.
// The admin form edits all of these as plain textareas (one entry per line,
// so it reuses the existing generic AdminFormModal "textarea" field type
// instead of needing bespoke array-editing UI) — these helpers convert
// between the two representations.

export function linesToArray(text: unknown): string[] {
  if (typeof text !== "string") return [];
  return text
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

export function arrayToLines(arr: string[] | undefined | null): string {
  return (arr ?? []).join("\n");
}

export interface WorkflowStep {
  title: string;
  description: string;
}

export function linesToWorkflow(text: unknown): WorkflowStep[] {
  return linesToArray(text)
    .map((line) => {
      const [title, ...rest] = line.split("::");
      return { title: title.trim(), description: rest.join("::").trim() };
    })
    .filter((step) => step.title);
}

export function workflowToLines(steps: unknown): string {
  if (!Array.isArray(steps)) return "";
  return steps
    .map((s: WorkflowStep) => `${s.title} :: ${s.description}`)
    .join("\n");
}

export interface Faq {
  question: string;
  answer: string;
}

export function linesToFaqs(text: unknown): Faq[] {
  return linesToArray(text)
    .map((line) => {
      const [question, ...rest] = line.split("::");
      return { question: question.trim(), answer: rest.join("::").trim() };
    })
    .filter((faq) => faq.question);
}

export function faqsToLines(faqs: unknown): string {
  if (!Array.isArray(faqs)) return "";
  return faqs
    .map((f: Faq) => `${f.question} :: ${f.answer}`)
    .join("\n");
}
