interface JoinRoomFormProps {
  username: string;
  roomId: string;
  onUsernameChange: (val: string) => void;
  onRoomIdChange: (val: string) => void;
  onJoin: () => void;
}

export function JoinRoomForm({
  username,
  roomId,
  onUsernameChange,
  onRoomIdChange,
  onJoin,
}: JoinRoomFormProps) {
  return (
    <div className="w-full max-w-md space-y-5 rounded-2xl border border-slate-800 bg-slate-900 p-8 shadow-2xl">
      <div className="text-center">
        <h1 className="text-2xl font-bold tracking-tight text-white">
          DevRoom Chat
        </h1>
        <p className="mt-1 text-sm text-slate-400">
          Enter your name and a room ID to join
        </p>
      </div>

      <div className="space-y-3">
        <input
          type="text"
          placeholder="Your Name (e.g. Nway)"
          value={username}
          onChange={(e) => onUsernameChange(e.target.value)}
          className="w-full rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-sm text-white placeholder-slate-400 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
        />
        <input
          type="text"
          placeholder="Room ID (e.g. room1)"
          value={roomId}
          onChange={(e) => onRoomIdChange(e.target.value)}
          className="w-full rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-sm text-white placeholder-slate-400 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
        />
        <button
          type="button"
          onClick={onJoin}
          className="w-full rounded-xl bg-indigo-600 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-600/20 transition hover:bg-indigo-500 active:scale-[0.99]"
        >
          Join Room
        </button>
      </div>
    </div>
  );
}
