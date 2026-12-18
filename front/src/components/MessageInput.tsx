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
        <p className="truncate px-4 py-1 text-xs italic text-slate-400 sm:px-6">
          {typingUser} is typing...
        </p>
      )}

      <form
        onSubmit={onSubmit}
        className="border-t border-slate-800 bg-slate-900 p-3 sm:p-4"
      >
        <div className="mb-2 flex items-center justify-between">
          <button
            type="button"
            onClick={() => setShowPrompts((prev) => !prev)}
            aria-expanded={showPrompts}
            className="flex min-h-7 items-center gap-1.5 text-xs font-medium text-slate-400 transition hover:text-slate-200"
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
          <div className="-mx-1 mb-3 flex gap-2 overflow-x-auto px-1 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
            {QUICK_PROMPTS.map((chip) => (
              <button
                key={chip}
                type="button"
                onClick={() => onQuickPrompt(chip)}
                className="min-h-8 shrink-0 rounded-full border border-slate-700 bg-slate-800/80 px-3 py-1 text-xs whitespace-nowrap text-slate-300 transition hover:border-indigo-500 hover:text-white"
              >
                {chip}
              </button>
            ))}
          </div>
        )}

        <div className="flex items-center gap-2 sm:gap-3">
          <label htmlFor="chat-message-input" className="sr-only">
            Type a message
          </label>
          <input
            id="chat-message-input"
            type="text"
            placeholder="Type a message... (Try @ai later!)"
            value={message}
            onChange={(e) => onChange(e.target.value)}
            className="min-h-11 min-w-0 flex-1 rounded-xl border border-slate-700 bg-slate-800 px-3.5 py-2.5 text-base text-white placeholder-slate-400 outline-none transition focus:border-indigo-500 sm:px-4 sm:py-3 sm:text-sm"
          />
          <button
            type="submit"
            className="min-h-11 shrink-0 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold whitespace-nowrap text-white transition hover:bg-indigo-500 sm:px-5 sm:py-3"
          >
            Send
          </button>
        </div>
      </form>
    </>
  );
}