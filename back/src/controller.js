import { Message } from "./models/Message.js";
export const getMessageByRoomId = async (req, res) => {
    const { roomId } = req.params;
    try {
        const messages = await Message.find({ roomId: String(roomId) })
            .sort({ createdAt: -1 })
            .limit(20);
        res.status(200).json(messages.reverse());
    }
    catch (error) {
        res.status(500).json({ message: "Failed to fetch messages" });
    }
};
//# sourceMappingURL=controller.js.map