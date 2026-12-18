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
    <header className="flex items-center justify-between border-b border-slate-800 bg-slate-900/90 px-6 py-4">
      <div className="flex items-center gap-3">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600/20 font-bold text-indigo-400">
          #
        </span>
        <div>
          <h2 className="font-bold text-white">{roomId}</h2>
          <p className="text-xs text-emerald-400">
            ● Connected as {username} ({onlineCount} online)
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <select
          value={persona}
          onChange={(e) => onPersonaChange(e.target.value)}
          className="rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs text-slate-200 outline-none"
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
            className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-emerald-500"
          >
            🕵️ {gamePhase === "results" ? "Play Again" : "Start Impostor"}
          </button>
        )}

        <button
          type="button"
          onClick={onLeave}
          className="rounded-lg border border-slate-700 px-3 py-1.5 text-xs font-medium text-slate-300 transition hover:bg-slate-800"
        >
          Leave Room
        </button>
      </div>
    </header>
  );
}
