import type { FormEvent } from "react";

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
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onJoin();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-md space-y-5 rounded-xl border border-slate-800 bg-slate-900 p-5 shadow-2xl sm:rounded-2xl sm:p-8"
    >
      <div className="text-center">
        <h1 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
          DevRoom Chat
        </h1>
        <p className="mt-1 text-xs text-slate-400 sm:text-sm">
          Enter your name and a room ID to join
        </p>
      </div>

      <div className="space-y-3">
        <div>
          <label htmlFor="join-username" className="sr-only">
            Your Name
          </label>
          <input
            id="join-username"
            type="text"
            autoComplete="username"
            placeholder="Your Name (e.g. Nway)"
            value={username}
            onChange={(e) => onUsernameChange(e.target.value)}
            className="min-h-11 w-full rounded-xl border border-slate-700 bg-slate-800 px-3.5 py-2.5 text-base text-white placeholder-slate-400 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 sm:px-4 sm:py-3 sm:text-sm"
          />
        </div>

        <div>
          <label htmlFor="join-room" className="sr-only">
            Room ID
          </label>
          <input
            id="join-room"
            type="text"
            autoComplete="off"
            placeholder="Room ID (e.g. room1)"
            value={roomId}
            onChange={(e) => onRoomIdChange(e.target.value)}
            className="min-h-11 w-full rounded-xl border border-slate-700 bg-slate-800 px-3.5 py-2.5 text-base text-white placeholder-slate-400 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 sm:px-4 sm:py-3 sm:text-sm"
          />
        </div>

        <button
          type="submit"
          className="min-h-11 w-full rounded-xl bg-indigo-600 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-600/20 transition hover:bg-indigo-500 active:scale-[0.99]"
        >
          Join Room
        </button>
      </div>
    </form>
  );
}