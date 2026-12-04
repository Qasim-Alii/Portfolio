/**
 * Options for the interactive project brief on the contact section.
 * Keep every claim here factual — projects are linked from data/site.ts.
 */

export type ServiceId = "ai" | "product" | "data" | "unsure";

export type Service = {
  id: ServiceId;
  label: string;
  short: string;
  pitch: string;
  stack: string[];
  /** Project slugs from data/site.ts shown as proof. */
  proof: string[];
};

export const services: Service[] = [
  {
    id: "ai",
    label: "AI feature",
    short: "AI",
    pitch: "RAG pipelines, MCP tool servers and agentic workflows, wired into the product you already have.",
    stack: ["RAG", "MCP", "LLM APIs", "Embeddings", "Tool calling"],
    proof: ["medical-report-assistant", "hr-mcp-assistant"],
  },
  {
    id: "product",
    label: "Full-stack product",
    short: "Full-stack",
    pitch: "Marketplaces, dashboards and booking platforms, from database to deployment.",
    stack: ["React", "Next.js", "Node.js", "MongoDB", "PostgreSQL"],
    proof: ["agile-falcon", "syssel", "dogtor"],
  },
  {
    id: "data",
    label: "Scraping & data",
    short: "Data",
    pitch: "Python scrapers and browser extensions that pull structured data out of the web.",
    stack: ["Python", "Web scraping", "Data extraction", "Browser extensions"],
    proof: [],
  },
  {
    id: "unsure",
    label: "Not sure yet",
    short: "Open",
    pitch: "Tell me the problem — I'll suggest the shape of the solution, the stack and a sensible first milestone.",
    stack: ["Discovery", "Architecture", "Prototype"],
    proof: [],
  },
];

export const timelines = ["As soon as possible", "Within 1–3 months", "Just exploring"] as const;
export type Timeline = (typeof timelines)[number];

