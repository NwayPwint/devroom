import { Server } from "socket.io";
import type { Player } from "../services/impostorService.js";
export declare const initChatSocket: (io: Server) => void;
export declare const getPlayersInRoom: (roomId: string) => Player[];
//# sourceMappingURL=chatSocekt.d.ts.map