import { useState, useEffect, type FormEvent } from "react";
import { useChatSocket } from "./hooks/useChatSockets";
import { JoinRoomForm } from "./components/JoinRoomForm";
import { OnlineSidebar } from "./components/OnlineSidebar";
import { ChatHeader } from "./components/ChatHeader";
import { MessageList } from "./components/MessageList";
import { MessageInput } from "./components/MessageInput";

function App() {
  const [roomId, setRoomId] = useState(
    () => sessionStorage.getItem("chat_roomId") || "",
  );
  const [username, setUsername] = useState(
    () => sessionStorage.getItem("chat_username") || "",
  );

  const [message, setMessage] = useState("");
  const [isJoined, setIsJoined] = useState(() =>
    Boolean(
      sessionStorage.getItem("chat_roomId") &&
      sessionStorage.getItem("chat_username"),
    ),
  );
  const [persona, setPersona] = useState("helper");
  const [hasVoted, setHasVoted] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const {
    messages,
    roomUsers,
    typingUser,
    gamePhase,
    myRole,
    timeLeft,
    scores,
    gameError,
    joinRoom,
    leaveRoom,
    emitTyping,
    sendMessage,
    startGame,
    submitVote,
  } = useChatSocket();

  const cleanRoom = roomId.trim();
  const cleanUsername = username.trim();

  const handleJoin = async () => {
    if (!cleanUsername || !cleanRoom) return;
    try {
      await joinRoom(cleanRoom, cleanUsername);
      sessionStorage.setItem("chat_roomId", cleanRoom);
      sessionStorage.setItem("chat_username", cleanUsername);
      setIsJoined(true);
    } catch (error) {
      if (error instanceof Error) console.error(error);
    }
  };

  const handleQuickPrompt = (prompt: string) => {
    if (!cleanRoom || !cleanUsername) return;
    sendMessage(cleanRoom, cleanUsername, prompt, persona);
    setMessage("");
  };

  const handleLeave = () => {
    sessionStorage.removeItem("chat_roomId");
    sessionStorage.removeItem("chat_username");

    leaveRoom(cleanRoom, cleanUsername);
    setIsSidebarOpen(false);
    setIsJoined(false);
  };

  const handleTypingChange = (value: string) => {
    setMessage(value);
    emitTyping(cleanRoom, cleanUsername);
  };

  const handleSend = (e: FormEvent) => {
    e.preventDefault();
    const cleanMsg = message.trim();
    if (!cleanUsername || !cleanRoom || !cleanMsg) return;

    sendMessage(cleanRoom, cleanUsername, cleanMsg, persona);
    setMessage("");
  };

  const uniqueUsers = Array.from(new Set(roomUsers));
  const onlineCount =
    uniqueUsers.length + (uniqueUsers.includes(cleanUsername) ? 0 : 1) + 1;

  useEffect(() => {
    const savedRoom = sessionStorage.getItem("chat_roomId");
    const savedUser = sessionStorage.getItem("chat_username");

    if (savedRoom && savedUser) {
      joinRoom(savedRoom, savedUser);
    }
  }, []);

  useEffect(() => {
    if (gamePhase !== "voting") {
      setHasVoted(false);
    }
  }, [gamePhase]);

  useEffect(() => {
    if (!isSidebarOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsSidebarOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isSidebarOpen]);

  return (
    <div className="flex min-h-dvh items-stretch justify-center bg-slate-950 p-2 text-slate-100 sm:items-center sm:p-4">
      {!isJoined ? (
        <div className="flex w-full max-w-md items-center justify-center self-center">
          <JoinRoomForm
            username={username}
            roomId={roomId}
            onUsernameChange={setUsername}
            onRoomIdChange={setRoomId}
            onJoin={handleJoin}
          />
        </div>
      ) : (
        <div className="relative flex h-[calc(100dvh-1rem)] w-full max-w-5xl overflow-hidden rounded-xl border border-slate-800 bg-slate-900 shadow-2xl sm:h-[85vh] sm:rounded-2xl">
          {/* Desktop Sidebar */}
          <aside className="hidden w-64 shrink-0 border-r border-slate-800 md:flex md:flex-col lg:w-72">
            <OnlineSidebar
              users={uniqueUsers}
              currentUsername={cleanUsername}
              onlineCount={onlineCount}
              scores={scores}
            />
          </aside>

          {/* Mobile Drawer Sidebar */}
          {isSidebarOpen && (
            <div className="fixed inset-0 z-40 flex md:hidden">
              <button
                type="button"
                aria-label="Close online players sidebar"
                onClick={() => setIsSidebarOpen(false)}
                className="fixed inset-0 bg-slate-950/70 backdrop-blur-[1px]"
              />
              <aside className="relative z-10 flex h-full w-72 max-w-[82vw] flex-col border-r border-slate-800 bg-slate-900 shadow-2xl">
                <div className="flex items-center justify-between border-b border-slate-800 px-4 py-3">
                  <span className="text-xs font-semibold tracking-wide text-slate-300 uppercase">
                    Players ({onlineCount})
                  </span>
                  <button
                    type="button"
                    onClick={() => setIsSidebarOpen(false)}
                    className="rounded-md px-2 py-1 text-xs text-slate-400 hover:bg-slate-800 hover:text-white"
                  >
                    ✕
                  </button>
                </div>
                <div className="min-h-0 flex-1 overflow-y-auto">
                  <OnlineSidebar
                    users={uniqueUsers}
                    currentUsername={cleanUsername}
                    onlineCount={onlineCount}
                    scores={scores}
                  />
                </div>
              </aside>
            </div>
          )}

          <div className="flex min-w-0 flex-1 flex-col">
            <div className="flex items-stretch border-b border-slate-800">
              <button
                type="button"
                onClick={() => setIsSidebarOpen(true)}
                aria-label="Open online players sidebar"
                className="flex items-center gap-1.5 border-r border-slate-800 bg-slate-900 px-3 text-xs font-medium text-slate-200 transition hover:bg-slate-800 md:hidden"
              >
                <span>👥</span>
                <span className="rounded bg-slate-800 px-1.5 py-0.5 font-mono text-[11px] text-slate-300">
                  {onlineCount}
                </span>
              </button>
              <div className="min-w-0 flex-1">
                <ChatHeader
                  roomId={roomId}
                  username={username}
                  onlineCount={onlineCount}
                  persona={persona}
                  gamePhase={gamePhase}
                  onStartGame={() => startGame(cleanRoom)}
                  onPersonaChange={setPersona}
                  onLeave={handleLeave}
                />
              </div>
            </div>

            {gameError && (
              <div className="border-b border-rose-800 bg-rose-950/80 px-4 py-2 text-center text-xs font-medium text-rose-200 sm:px-6">
                ⚠️ {gameError}
              </div>
            )}

            {gamePhase !== "lobby" && myRole && (
              <div
                className={`flex flex-col gap-1.5 border-b px-4 py-2.5 text-xs font-semibold sm:flex-row sm:items-center sm:justify-between sm:px-6 ${
                  myRole.isImpostor
                    ? "border-rose-800/60 bg-rose-950/60 text-rose-200"
                    : "border-emerald-800/60 bg-emerald-950/60 text-emerald-200"
                }`}
              >
                <div className="min-w-0 break-words">
                  {myRole.isImpostor ? (
                    <span>
                      🕵️ IMPOSTOR — Hint:{" "}
                      <strong className="underline">{myRole.wordHint}</strong>
                    </span>
                  ) : (
                    <span>
                      🧑‍🚀 CREWMATE — Secret Word:{" "}
                      <strong className="underline">{myRole.wordHint}</strong>
                    </span>
                  )}
                </div>
                {timeLeft > 0 && (
                  <span className="w-fit shrink-0 rounded-md bg-slate-900/80 px-2.5 py-1 font-mono text-amber-300">
                    ⏱ {timeLeft}s
                  </span>
                )}
              </div>
            )}

            {gamePhase === "voting" && (
              <div className="border-b border-slate-800 bg-slate-900/95 px-4 py-3 sm:px-6">
                <p className="mb-2 text-xs font-bold text-amber-400">
                  🗳️{" "}
                  {hasVoted
                    ? "Vote submitted! Waiting for others..."
                    : "Who is the Impostor? Click to vote:"}
                </p>
                <div className="flex flex-wrap gap-2">
                  {uniqueUsers.map((user) => (
                    <button
                      key={user}
                      type="button"
                      disabled={hasVoted}
                      onClick={() => {
                        submitVote(cleanRoom, user);
                        setHasVoted(true);
                      }}
                      className="min-h-9 rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-medium text-white transition hover:border-amber-500 hover:bg-amber-600/20 disabled:opacity-50"
                    >
                      {user}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="min-h-0 flex-1 overflow-y-auto">
              <MessageList messages={messages} currentUsername={cleanUsername} />
            </div>

            <div className="shrink-0">
              <MessageInput
                message={message}
                typingUser={typingUser}
                onChange={handleTypingChange}
                onQuickPrompt={handleQuickPrompt}
                onSubmit={handleSend}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;