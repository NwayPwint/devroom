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
    <aside className="hidden w-56 flex-col border-r border-slate-800 bg-slate-950/50 p-4 sm:flex">
      <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-400">
        Online ({onlineCount})
      </h3>
      <ul className="space-y-2 overflow-y-auto text-sm">
        <li className="flex items-center gap-2 rounded-lg bg-emerald-950/40 px-2.5 py-1.5 text-emerald-300">
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          <span className="truncate font-medium">AI Bot</span>
        </li>

        {users.map((user, idx) => (
          <li
            key={`${user}-${idx}`}
            className="flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-slate-200"
          >
            <span className="h-2 w-2 rounded-full bg-indigo-400" />
            <span className="truncate">
              {user} {user === currentUsername ? "(You)" : ""}
            </span>
            <span className="ml-auto text-xs font-bold text-amber-400">
              {scores[user] || 0}pts
            </span>
          </li>
        ))}
      </ul>
    </aside>
  );
}
