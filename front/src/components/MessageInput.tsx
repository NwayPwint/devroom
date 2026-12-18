import { useState, type FormEvent } from "react";
import { QUICK_PROMPTS } from "../types";

interface MessageInputProps {
  message: string;
  typingUser: string;
  onChange: (val: string) => void;
  onQuickPrompt: (prompt: string) => void;
  onSubmit: (e: FormEvent) => void;
}

export function MessageInput({
  message,
  typingUser,
  onChange,
  onQuickPrompt,
  onSubmit,
}: MessageInputProps) {
  const [showPrompts, setShowPrompts] = useState(true);

  return (
    <>
      {typingUser && (
        <p className="px-6 py-1 text-xs italic text-slate-400">
          {typingUser} is typing...
        </p>
      )}

      <form
        onSubmit={onSubmit}
        className="border-t border-slate-800 bg-slate-900 p-4"
      >
        <div className="mb-2 flex items-center justify-between">
          <button
            type="button"
            onClick={() => setShowPrompts((prev) => !prev)}
            className="flex items-center gap-1.5 text-xs font-medium text-slate-400 transition hover:text-slate-200"
          >
            <span>✨ Quick Prompts</span>
            <svg
              className={`h-3.5 w-3.5 transition-transform duration-200 ${
                showPrompts ? "rotate-0" : "rotate-180"
              }`}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </button>
        </div>

        {showPrompts && (
          <div className="mb-3 flex flex-wrap gap-2">
            {QUICK_PROMPTS.map((chip) => (
              <button
                key={chip}
                type="button"
                onClick={() => onQuickPrompt(chip)}
                className="rounded-full border border-slate-700 bg-slate-800/80 px-3 py-1 text-xs text-slate-300 transition hover:border-indigo-500 hover:text-white"
              >
                {chip}
              </button>
            ))}
          </div>
        )}

        <div className="flex items-center gap-3">
          <input
            type="text"
            placeholder="Type a message... (Try @ai later!)"
            value={message}
            onChange={(e) => onChange(e.target.value)}
            className="flex-1 rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-sm text-white placeholder-slate-400 outline-none transition focus:border-indigo-500"
          />
          <button
            type="submit"
            className="rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-500"
          >
            Send
          </button>
        </div>
      </form>
    </>
  );
}
