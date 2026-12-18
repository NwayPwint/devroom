import { useEffect, useRef, useState } from "react";
import { io, type Socket } from "socket.io-client";
import type { ChatMessage } from "../types";

const DEFAULT_URL = import.meta.env.VITE_SOCKET_URL ?? "http://localhost:4000";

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
  const socketRef = useRef<Socket | null>(null);
  const socketUrlRef = useRef<string>(DEFAULT_URL);

  useEffect(() => {
    let isMounted = true;

    const initSocket = async () => {
      let targetUrl = DEFAULT_URL;

      // In production (Vercel), fetch the latest dynamic backend URL from MongoDB
      if (import.meta.env.PROD) {
        try {
          const res = await fetch("/api/backend-url");
          const data = await res.json();
          if (data?.url) targetUrl = data.url;
        } catch (error) {
          console.error("Failed to fetch dynamic backend URL:", error);
        }
      }

      if (!isMounted) return;
      socketUrlRef.current = targetUrl;

      const s = io(targetUrl);
      socketRef.current = s;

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

      s.on("your_role", handleYourRole);
      s.on("game_state_update", handleGameStateUpdate);
      s.on("game_error", handleGameError);
      s.on("room_users", handleRoomUsers);
      s.on("user_typing", handleUserTyping);
      s.on("user_stop_typing", handleStopTyping);
      s.on("receive_message", handleReceiveMessage);

      // Rejoin saved room automatically on browser refresh
      const savedRoom = sessionStorage.getItem("chat_roomId");
      const savedUser = sessionStorage.getItem("chat_username");
      if (savedRoom && savedUser) {
        s.emit("join_room", { roomId: savedRoom, username: savedUser });
        try {
          const histRes = await fetch(`${targetUrl}/api/messages/${savedRoom}`);
          const history = await histRes.json();
          if (isMounted) setMessages(Array.isArray(history) ? history : []);
        } catch (err) {
          console.error("Failed to fetch history:", err);
        }
      }
    };

    initSocket();

    return () => {
      isMounted = false;
      socketRef.current?.disconnect();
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
    socketRef.current?.emit("join_room", { roomId, username });
    const res = await fetch(`${socketUrlRef.current}/api/messages/${roomId}`);
    const history = await res.json();
    setMessages(Array.isArray(history) ? history : []);
  };

  const leaveRoom = (roomId: string, username: string) => {
    socketRef.current?.emit("leave_room", { roomId, username });
    setRoomUsers([]);
    setTypingUser("");
    setGamePhase("lobby");
    setMyRole(null);
    setTimeLeft(0);
  };

  const emitTyping = (roomId: string, username: string) => {
    socketRef.current?.emit("typing", { roomId, username });

    if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);

    typingTimeoutRef.current = setTimeout(() => {
      socketRef.current?.emit("stop_typing", roomId);
    }, 1500);
  };

  const sendMessage = (
    roomId: string,
    sender: string,
    text: string,
    persona: string,
  ) => {
    if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);

    socketRef.current?.emit("send_message", { roomId, sender, text, persona });
    socketRef.current?.emit("stop_typing", roomId);
  };

  const startGame = (roomId: string) => {
    socketRef.current?.emit("start_game", { roomId });
  };

  const submitVote = (roomId: string, targetUsername: string) => {
    socketRef.current?.emit("submit_vote", { roomId, targetUsername });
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
