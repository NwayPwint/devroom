import express from "express";
import http from "http";
import cors from "cors";
import dotenv from "dotenv";
import { Server } from "socket.io";
import messageRoutes from "./routes.js";
import { connectDB } from "./config/db.js";
import { initChatSocket } from "./sockets/chatSocekt.js";
dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());
app.use("/api", messageRoutes);
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*" } });
initChatSocket(io);
const PORT = process.env.PORT || 4000;
connectDB().then(() => server.listen(PORT, () => console.log(`server running on port ${PORT}`)));
//# sourceMappingURL=server.js.map