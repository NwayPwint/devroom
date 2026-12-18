import { PERSONAS } from "../types";

interface ChatHeaderProps {
  roomId: string;
  username: string;
  onlineCount: number;
  persona: string;
  gamePhase: string;
  onStartGame: () => void;
  onPersonaChange: (val: string) => void;
  onLeave: () => void;
}

export function ChatHeader({
  roomId,
  username,
  onlineCount,
  persona,
  gamePhase,
  onStartGame,
  onPersonaChange,
  onLeave,
}: ChatHeaderProps) {
  return (
    <header className="flex flex-col gap-3 bg-slate-900/90 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-4">
      <div className="flex min-w-0 items-center gap-3">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-600/20 font-bold text-indigo-400">
          #
        </span>
        <div className="min-w-0">
          <h2 className="truncate font-bold text-white">{roomId}</h2>
          <p className="truncate text-xs text-emerald-400">
            ● Connected as {username} ({onlineCount} online)
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2 sm:shrink-0 sm:flex-nowrap">
        <select
          value={persona}
          onChange={(e) => onPersonaChange(e.target.value)}
          aria-label="Select AI persona"
          className="min-h-9 min-w-0 flex-1 rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs text-slate-200 outline-none transition focus:border-indigo-500 sm:flex-initial"
        >
          {PERSONAS.map((p) => (
            <option key={p.value} value={p.value}>
              {p.label}
            </option>
          ))}
        </select>

        {(gamePhase === "lobby" || gamePhase === "results") && (
          <button
            type="button"
            onClick={onStartGame}
            className="min-h-9 shrink-0 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold whitespace-nowrap text-white transition hover:bg-emerald-500"
          >
            🕵️ {gamePhase === "results" ? "Play Again" : "Start Impostor"}
          </button>
        )}

        <button
          type="button"
          onClick={onLeave}
          className="min-h-9 shrink-0 rounded-lg border border-slate-700 px-3 py-1.5 text-xs font-medium whitespace-nowrap text-slate-300 transition hover:bg-slate-800"
        >
          Leave Room
        </button>
      </div>
    </header>
  );
}