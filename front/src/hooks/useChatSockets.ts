import { useEffect, useRef, useState } from "react";
import { io } from "socket.io-client";
import type { ChatMessage } from "../types";
const SOCKET_URL = import.meta.env.VITE_SOCKET_URL ?? "http://localhost:4000";

const socket = io(SOCKET_URL);

export function useChatSocket() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [gamePhase, setGamePhase] = useState<
    "lobby" | "discussing" | "voting" | "results"
  >("lobby");
  const [myRole, setMyRole] = useState<{
    isImpostor: boolean;
    wordHint: string;
  } | null>(null);
  const [timeLeft, setTimeLeft] = useState<number>(0);
  const [scores, setScores] = useState<Record<string, number>>({});
  const [gameError, setGameError] = useState<string>("");
  const [roomUsers, setRoomUsers] = useState<string[]>([]);
  const [typingUser, setTypingUser] = useState<string>("");
  const typingTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const handleRoomUsers = (users: string[]) => setRoomUsers(users);
    const handleUserTyping = (user: string) => setTypingUser(user);
    const handleStopTyping = () => setTypingUser("");
    const handleReceiveMessage = (data: ChatMessage) =>
      setMessages((prev) => [...prev, data]);
    const handleYourRole = (data: {
      isImpostor: boolean;
      wordHint: string;
    }) => {
      setMyRole(data);
    };

    const handleGameStateUpdate = (data: {
      phase: "lobby" | "discussing" | "voting" | "results";
      duration?: number;
      scores?: Record<string, number>;
    }) => {
      setGamePhase(data.phase);
      if (data.duration) setTimeLeft(data.duration);
      if (data.scores) setScores(data.scores);
      if (data.phase === "results") setTimeLeft(0);
    };
    const handleGameError = (msg: string) => {
      setGameError(msg);
      setTimeout(() => setGameError(""), 3000);
    };

    socket.on("your_role", handleYourRole);
    socket.on("game_state_update", handleGameStateUpdate);
    socket.on("game_error", handleGameError);
    socket.on("room_users", handleRoomUsers);
    socket.on("user_typing", handleUserTyping);
    socket.on("user_stop_typing", handleStopTyping);
    socket.on("receive_message", handleReceiveMessage);

    return () => {
      socket.off("room_users", handleRoomUsers);
      socket.off("user_typing", handleUserTyping);
      socket.off("user_stop_typing", handleStopTyping);
      socket.off("receive_message", handleReceiveMessage);
    };
  }, []);

  useEffect(() => {
    if (timeLeft <= 0) return;
    const interval = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, [timeLeft]);

  const joinRoom = async (roomId: string, username: string) => {
    socket.emit("join_room", { roomId, username });
    const res = await fetch(`${SOCKET_URL}/api/messages/${roomId}`);
    const history = await res.json();
    setMessages(Array.isArray(history) ? history : []);
  };

  const leaveRoom = (roomId: string, username: string) => {
    socket.emit("leave_room", { roomId, username });
    setRoomUsers([]);
    setTypingUser("");
  };

  const emitTyping = (roomId: string, username: string) => {
    socket.emit("typing", { roomId, username });

    if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);

    typingTimeoutRef.current = setTimeout(() => {
      socket.emit("stop_typing", roomId);
    }, 1500);
  };

  const sendMessage = (
    roomId: string,
    sender: string,
    text: string,
    persona: string,
  ) => {
    if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);

    socket.emit("send_message", { roomId, sender, text, persona });
    socket.emit("stop_typing", roomId);
  };

  const startGame = (roomId: string) => {
    socket.emit("start_game", { roomId });
  };

  const submitVote = (roomId: string, targetUsername: string) => {
    socket.emit("submit_vote", { roomId, targetUsername });
  };
  return {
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
  };
}
