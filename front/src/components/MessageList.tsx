import { useEffect, useRef } from "react";
import type { ChatMessage } from "../types";

interface MessageListProps {
  messages: ChatMessage[];
  currentUsername: string;
}

export function MessageList({ messages, currentUsername }: MessageListProps) {
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div
      role="log"
      aria-live="polite"
      aria-label="Chat messages"
      className="flex h-full flex-1 flex-col space-y-3 overflow-y-auto px-3 py-4 sm:px-6 sm:py-6"
    >
      {messages.length === 0 && (
        <p className="my-auto py-12 text-center text-xs text-slate-500 sm:text-sm">
          No messages yet. Say hello!
        </p>
      )}

      {messages.map((msg, i) => {
        const isMe = msg.sender === currentUsername;
        const isBot = msg.sender === "AI Bot";

        return (
          <div
            key={i}
            className={`flex min-w-0 flex-col ${isMe ? "items-end" : "items-start"}`}
          >
            <span className="mb-1 max-w-[85%] truncate px-1 text-[11px] font-medium text-slate-400 sm:max-w-[70%] sm:text-xs">
              {isMe ? "You" : msg.sender}
            </span>

            <div
              className={`max-w-[88%] min-w-0 rounded-2xl px-3.5 py-2 text-sm leading-relaxed shadow-sm sm:max-w-[75%] sm:px-4 sm:py-2.5 ${
                isMe
                  ? "rounded-br-sm bg-indigo-600 text-white"
                  : isBot
                    ? "rounded-bl-sm border border-emerald-500/30 bg-emerald-950/60 text-emerald-100"
                    : "rounded-bl-sm bg-slate-800 text-slate-100"
              }`}
            >
              <p className="break-words whitespace-pre-line">{msg.text}</p>
            </div>
          </div>
        );
      })}
      <div ref={bottomRef} />
    </div>
  );
}