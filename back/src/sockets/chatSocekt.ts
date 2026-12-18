import { Server } from "socket.io";
import {
  createMessage,
  getRecentMessages,
} from "../services/messageService.js";
import { askAI } from "../services/aiService.js";
import type { Player } from "../services/impostorService.js";
import { registerImpostorSocket } from "./impostorSocket.js";
const onlineUsers = new Map<string, { username: string; roomId: string }>();

export const initChatSocket = (io: Server) => {
  const getRoomUsers = (roomId: string) =>
    Array.from(
      new Set(
        Array.from(onlineUsers.values())
          .filter((u) => u.roomId === roomId)
          .map((u) => u.username),
      ),
    );

  io.on("connection", (socket) => {
    registerImpostorSocket(io, socket);
    socket.on("join_room", (data: { roomId: string; username: string }) => {
      socket.join(data.roomId);
      onlineUsers.set(socket.id, data);
      io.to(data.roomId).emit("room_users", getRoomUsers(data.roomId));
      console.log(`User ${socket.id} joined room: ${data.roomId}`);
    });

    socket.on("typing", (data: { roomId: string; username: string }) => {
      socket.to(data.roomId).emit("user_typing", data.username);
    });

    socket.on("stop_typing", (roomId: string) => {
      socket.to(roomId).emit("user_stop_typing");
    });

    socket.on(
      "send_message",
      async (data: {
        roomId: string;
        sender: string;
        text: string;
        persona?: string;
      }) => {
        try {
          const savedMessage = await createMessage(data);
          io.to(data.roomId).emit("receive_message", savedMessage);

          if (data.text.trim().toLowerCase().startsWith("@ai")) {
            const prompt = data.text.replace(/^@ai/i, "").trim();
            if (!prompt) return;

            io.to(data.roomId).emit("user_typing", "AI Bot");

            const recentMessages = await getRecentMessages(data.roomId);
            const aiReply = await askAI(
              prompt,
              data.sender,
              recentMessages,
              data.persona,
            );

            const botMessage = await createMessage({
              roomId: data.roomId,
              sender: "AI Bot",
              text: aiReply,
            });

            io.to(data.roomId).emit("user_stop_typing");
            io.to(data.roomId).emit("receive_message", botMessage);
          }
        } catch (error) {
          console.error("Error in send_message:", error);
          socket.emit("error_message", "Failed to send message");
        }
      },
    );

    const handleLeave = () => {
      const user = onlineUsers.get(socket.id);
      if (!user) return;

      socket.leave(user.roomId);
      onlineUsers.delete(socket.id);
      io.to(user.roomId).emit("room_users", getRoomUsers(user.roomId));
    };

    socket.on("leave_room", handleLeave);

    socket.on("disconnect", () => {
      handleLeave();
      console.log("User disconnected:", socket.id);
    });
  });
};

export const getPlayersInRoom = (roomId: string): Player[] => {
  return Array.from(onlineUsers.entries())
    .filter(([_, user]) => user.roomId === roomId)
    .map(([socketId, user]) => ({
      socketId,
      username: user.username,
    }));
};
