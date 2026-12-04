/**
 * Illustrative scenarios for the HR MCP assistant. Names and figures are
 * fictional and for demonstration only.
 */
export type McpCall = {
  tool: string;
  args: Record<string, string | number>;
  result: string;
  ms: number;
};

export type McpScenario = {
  id: string;
  prompt: string;
  calls: McpCall[];
  answer: string;
};

export const MCP_TOOLS = [
  "find_employee",
  "list_leaves",
  "get_leave_balance",
  "headcount_by_department",
  "attendance_report",
];

export const MCP_SCENARIOS: McpScenario[] = [
  {
    id: "leave",
    prompt: "Who's on leave in Engineering next week?",
    calls: [
      {
        tool: "list_leaves",
        args: { department: "Engineering", week: "next" },
        result: "3 records",
        ms: 84,
      },
    ],
    answer:
      "Three people: Ayesha K. (Mon–Wed), Bilal R. (Thu–Fri) and Sana M. (all week). Sprint capacity drops by about 20%.",
  },
  {
    id: "balance",
    prompt: "How much annual leave does Ali Raza have left?",
    calls: [
      { tool: "find_employee", args: { name: "Ali Raza" }, result: "E-1042", ms: 41 },
      {
        tool: "get_leave_balance",
        args: { employee_id: "E-1042", type: "annual" },
        result: "9 of 20 days",
        ms: 57,
      },
    ],
    answer: "Ali Raza (E-1042) has 9 of 20 annual leave days remaining this year.",
  },
  {
    id: "headcount",
    prompt: "Headcount by department?",
    calls: [{ tool: "headcount_by_department", args: {}, result: "5 rows", ms: 63 }],
    answer:
      "Engineering 42 · Sales 18 · Operations 15 · HR 6 · Finance 5 — 86 people in total.",
  },
];
