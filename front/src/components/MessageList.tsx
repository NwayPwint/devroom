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
    <div className="flex-1 space-y-3 overflow-y-auto p-6">
      {messages.length === 0 && (
        <p className="py-12 text-center text-sm text-slate-500">
          No messages yet. Say hello!
        </p>
      )}

      {messages.map((msg, i) => {
        const isMe = msg.sender === currentUsername;
        const isBot = msg.sender === "AI Bot";

        return (
          <div
            key={i}
            className={`flex flex-col ${isMe ? "items-end" : "items-start"}`}
          >
            <span className="mb-1 px-1 text-xs font-medium text-slate-400">
              {isMe ? "You" : msg.sender}
            </span>

            <div
              className={`max-w-[75%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed shadow-sm ${
                isMe
                  ? "rounded-br-sm bg-indigo-600 text-white"
                  : isBot
                    ? "rounded-bl-sm border border-emerald-500/30 bg-emerald-950/60 text-emerald-100"
                    : "rounded-bl-sm bg-slate-800 text-slate-100"
              }`}
            >
              <p className="whitespace-pre-line">{msg.text}</p>
            </div>
          </div>
        );
      })}
      <div ref={bottomRef} />
    </div>
  );
}
