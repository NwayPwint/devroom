import { Message } from "../models/Message.js";

export const getRecentMessages = async (roomId: string, limit = 20) => {
  const recentMessages = await Message.find({ roomId })
    .sort({ createdAt: -1 })
    .limit(limit);
  return recentMessages;
};

export const createMessage = async (data: {
  roomId: string;
  sender: string;
  text: string;
}) => {
  return await Message.create(data);
};
