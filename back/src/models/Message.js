import { Schema, model } from "mongoose";
const messageSchema = new Schema({
    roomId: { type: String, required: true },
    sender: { type: String, required: true },
    text: { type: String, required: true },
}, { timestamps: true });
messageSchema.index({ roomId: 1, createdAt: -1 });
export const Message = model("Message", messageSchema);
//# sourceMappingURL=Message.js.map