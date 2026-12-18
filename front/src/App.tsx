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

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 p-4 text-slate-100">
      {!isJoined ? (
        <JoinRoomForm
          username={username}
          roomId={roomId}
          onUsernameChange={setUsername}
          onRoomIdChange={setRoomId}
          onJoin={handleJoin}
        />
      ) : (
        <div className="flex h-[85vh] w-full max-w-4xl overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 shadow-2xl">
          <OnlineSidebar
            users={uniqueUsers}
            currentUsername={cleanUsername}
            onlineCount={onlineCount}
            scores={scores}
          />

          <div className="flex flex-1 flex-col">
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

            {gameError && (
              <div className="border-b border-rose-800 bg-rose-950/80 px-6 py-2 text-center text-xs font-medium text-rose-200">
                ⚠️ {gameError}
              </div>
            )}

            {gamePhase !== "lobby" && myRole && (
              <div
                className={`flex items-center justify-between border-b px-6 py-2.5 text-xs font-semibold ${
                  myRole.isImpostor
                    ? "border-rose-800/60 bg-rose-950/60 text-rose-200"
                    : "border-emerald-800/60 bg-emerald-950/60 text-emerald-200"
                }`}
              >
                <div>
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
                  <span className="rounded-md bg-slate-900/80 px-2.5 py-1 font-mono text-amber-300">
                    ⏱ {timeLeft}s
                  </span>
                )}
              </div>
            )}

            {gamePhase === "voting" && (
              <div className="border-b border-slate-800 bg-slate-900/95 px-6 py-3">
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
                      className="rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-medium text-white transition hover:border-amber-500 hover:bg-amber-600/20 disabled:opacity-50"
                    >
                      {user}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <MessageList messages={messages} currentUsername={cleanUsername} />

            <MessageInput
              message={message}
              typingUser={typingUser}
              onChange={handleTypingChange}
              onQuickPrompt={handleQuickPrompt}
              onSubmit={handleSend}
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
