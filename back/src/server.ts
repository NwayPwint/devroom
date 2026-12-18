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

app.get("/", (_req, res) => {
  res.status(200).send("Server is healthy");
});

const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*" } });

initChatSocket(io);

const PORT = Number(process.env.PORT) || 4000;

server.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
  connectDB().catch((err) => console.error("MongoDB connection error:", err));
});
