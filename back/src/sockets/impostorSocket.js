import { Server, Socket } from "socket.io";
import { createOrResetGame, recordVote, calculateResult, getGame, clearGameTimer, } from "../services/impostorService.js";
import { generateImpostorWord, generateGameReveal, } from "../services/aiService.js";
import { getPlayersInRoom } from "./chatSocekt.js";
export const registerImpostorSocket = (io, socket) => {
    socket.on("start_game", async ({ roomId }) => {
        const players = getPlayersInRoom(roomId);
        if (players.length < 3) {
            socket.emit("game_error", "Need at least 3 players to start!");
            return;
        }
        const wordData = await generateImpostorWord();
        const game = createOrResetGame(roomId, players, wordData);
        for (const player of game.players) {
            const isImpostor = player.socketId === game.impostorSocketId;
            io.to(player.socketId).emit("your_role", {
                isImpostor,
                wordHint: isImpostor ? game.impostorHint : game.secretWord,
            });
        }
        io.to(roomId).emit("game_state_update", {
            phase: "discussing",
            duration: 60,
            scores: game.scores,
        });
        game.timer = setTimeout(() => {
            startVotingPhase(io, roomId);
        }, 60_000);
    });
    socket.on("submit_vote", async ({ roomId, targetUsername, }) => {
        const allVoted = recordVote(roomId, socket.id, targetUsername);
        if (allVoted) {
            clearGameTimer(roomId);
            await finishGame(io, roomId);
        }
    });
};
const startVotingPhase = (io, roomId) => {
    const game = getGame(roomId);
    if (!game)
        return;
    game.phase = "voting";
    io.to(roomId).emit("game_state_update", {
        phase: "voting",
        duration: 20,
        players: game.players.map((p) => p.username),
    });
    game.timer = setTimeout(() => {
        finishGame(io, roomId);
    }, 20_000);
};
const finishGame = async (io, roomId) => {
    const game = getGame(roomId);
    const result = calculateResult(roomId);
    if (!game || !result)
        return;
    const revealMessage = await generateGameReveal({
        votedOutUsername: result.votedOutUsername,
        impostorUsername: result.impostorUsername,
        didCrewWin: result.didCrewWin,
        secretWord: game.secretWord,
    });
    io.to(roomId).emit("receive_message", {
        sender: "AI Bot",
        text: revealMessage,
    });
    io.to(roomId).emit("game_state_update", {
        phase: "results",
        scores: result.scores,
        result,
    });
};
//# sourceMappingURL=impostorSocket.js.map