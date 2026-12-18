interface OnlineSidebarProps {
  users: string[];
  currentUsername: string;
  onlineCount: number;
  scores: Record<string, number>;
}

export function OnlineSidebar({
  users,
  currentUsername,
  onlineCount,
  scores,
}: OnlineSidebarProps) {
  return (
    <div className="flex h-full w-full min-w-0 flex-col bg-slate-950/50 p-3 sm:p-4">
      <h3 className="mb-3 hidden text-xs font-bold tracking-wider text-slate-400 uppercase md:block">
        Online ({onlineCount})
      </h3>

      <ul className="min-h-0 flex-1 space-y-1.5 overflow-y-auto pr-0.5 text-sm sm:space-y-2">
        <li className="flex min-w-0 items-center gap-2 rounded-lg bg-emerald-950/40 px-2.5 py-2 text-emerald-300">
          <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-400" />
          <span className="truncate font-medium">AI Bot</span>
        </li>

        {users.map((user, idx) => {
          const isCurrentUser = user === currentUsername;

          return (
            <li
              key={`${user}-${idx}`}
              className={`flex min-w-0 items-center gap-2 rounded-lg px-2.5 py-2 ${
                isCurrentUser
                  ? "bg-indigo-950/40 text-indigo-100"
                  : "text-slate-200"
              }`}
            >
              <span className="h-2 w-2 shrink-0 rounded-full bg-indigo-400" />
              <span className="min-w-0 flex-1 truncate">
                {user}
                {isCurrentUser && (
                  <span className="ml-1 text-xs text-indigo-300">(You)</span>
                )}
              </span>
              <span className="shrink-0 rounded bg-slate-900/80 px-1.5 py-0.5 font-mono text-xs font-bold text-amber-400 tabular-nums">
                {scores[user] ?? 0}pts
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}