export interface Player {
    socketId: string;
    username: string;
}
export type GamePhase = "lobby" | "discussing" | "voting" | "results";
export interface RoomGame {
    phase: GamePhase;
    secretWord: string;
    impostorHint: string;
    impostorSocketId: string;
    players: Player[];
    votes: Record<string, string>;
    scores: Record<string, number>;
    timer: NodeJS.Timeout | null;
}
export declare const createOrResetGame: (roomId: string, players: Player[], wordData: {
    secretWord: string;
    impostorHint: string;
}) => RoomGame;
export declare const recordVote: (roomId: string, voterSocketId: string, targetUsername: string) => boolean;
export declare const calculateResult: (roomId: string) => {
    votedOutUsername: string | null;
    impostorUsername: string;
    didCrewWin: boolean;
    scores: Record<string, number>;
} | null;
export declare const getGame: (roomId: string) => RoomGame | undefined;
export declare const clearGameTimer: (roomId: string) => void;
//# sourceMappingURL=impostorService.d.ts.map