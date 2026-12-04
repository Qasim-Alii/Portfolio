/**
 * Illustrative walkthrough of the medical-report RAG system.
 * Sample values are fictional and for demonstration only.
 */
export type RagStep = {
  id: string;
  lane: "Ingest" | "Query" | "Respond";
  title: string;
  body: string;
};

export const RAG_STEPS: RagStep[] = [
  {
    id: "upload",
    lane: "Ingest",
    title: "A patient uploads a report",
    body: "Lab results arrive as PDFs or phone photos — from the patient app or the clinic dashboard.",
  },
  {
    id: "chunk",
    lane: "Ingest",
    title: "Parsed and chunked",
    body: "Text is extracted and split into meaningful pieces — each test kept together with its value and reference range.",
  },
  {
    id: "embed",
    lane: "Ingest",
    title: "Embedded",
    body: "Every chunk becomes a vector, so the system can search by meaning instead of exact keywords.",
  },
  {
    id: "index",
    lane: "Ingest",
    title: "Indexed per patient",
    body: "Vectors live in an index scoped to one patient, so answers can only ever draw on their own records.",
  },
  {
    id: "ask",
    lane: "Query",
    title: "They ask in plain language",
    body: "No medical vocabulary needed. The question is embedded the same way the report was.",
  },
  {
    id: "retrieve",
    lane: "Query",
    title: "Relevant context retrieved",
    body: "Vector search pulls the top-k most relevant chunks from this patient's reports — nothing else reaches the model.",
  },
  {
    id: "generate",
    lane: "Respond",
    title: "A grounded answer",
    body: "The LLM answers only from the retrieved context, explains it simply and shows which values it used.",
  },
  {
    id: "act",
    lane: "Respond",
    title: "Remembered and acted on",
    body: "Context is saved for follow-ups, and the answer can lead straight to reminders, doctor bookings or medicine orders.",
  },
];

export const RAG_SAMPLE = {
  file: { name: "lab_report_march.pdf", size: "2.4 MB" },
  chunks: [
    { label: "HbA1c", value: "6.1 %", ref: "< 5.7" },
    { label: "Fasting glucose", value: "108 mg/dL", ref: "70–99" },
    { label: "LDL cholesterol", value: "142 mg/dL", ref: "< 100" },
    { label: "Vitamin D", value: "18 ng/mL", ref: "30–100" },
  ],
  vector: "[0.021, −0.118, 0.334, 0.087, −0.240, 0.193, …]",
  question: "Is my HbA1c result something to worry about?",
  retrieved: [
    { label: "HbA1c · 6.1 %", score: 0.92 },
    { label: "Fasting glucose · 108 mg/dL", score: 0.86 },
    { label: "Reference ranges · page 2", score: 0.71 },
  ],
  answer:
    "Your HbA1c is 6.1%, which sits in the prediabetes range (5.7–6.4%), and your fasting glucose of 108 mg/dL points the same way. It isn't diabetes, but it's worth reviewing with your doctor — diet and activity changes often bring it back to normal.",
  actions: [
    "Saved to patient context",
    "Reminder · retest HbA1c in 3 months",
    "Suggested · book a GP follow-up",
  ],
};
