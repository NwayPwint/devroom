export interface ChatMessage {
  sender: string;
  text: string;
  createdAt?: string;
}

export const QUICK_PROMPTS = [
  "@ai Summarize our chat",
  "@ai Quiz us on JavaScript",
  "@ai Roast our conversation",
  "@ai Translate last message to Burmese",
];

export const PERSONAS = [
  { value: "helper", label: "🤖 Helper" },
  { value: "interviewer", label: "💼 Interviewer" },
  { value: "roaster", label: "🔥 Roaster" },
  { value: "translator", label: "🇲🇲 Burmese Tutor" },
];
