const games = new Map();
export const createOrResetGame = (roomId, players, wordData) => {
    const existing = games.get(roomId);
    if (existing?.timer)
        clearTimeout(existing.timer);
    const randomIndex = Math.floor(Math.random() * players.length);
    const impostor = players[randomIndex];
    const newGame = {
        phase: "discussing",
        secretWord: wordData.secretWord,
        impostorHint: wordData.impostorHint,
        impostorSocketId: impostor.socketId,
        players,
        votes: {},
        scores: existing?.scores || {},
        timer: null,
    };
    games.set(roomId, newGame);
    return newGame;
};
export const recordVote = (roomId, voterSocketId, targetUsername) => {
    const game = games.get(roomId);
    if (!game || game.phase !== "voting")
        return false;
    game.votes[voterSocketId] = targetUsername;
    return Object.keys(game.votes).length >= game.players.length;
};
export const calculateResult = (roomId) => {
    const game = games.get(roomId);
    if (!game)
        return null;
    game.phase = "results";
    const tally = {};
    for (const target of Object.values(game.votes)) {
        tally[target] = (tally[target] || 0) + 1;
    }
    let maxVotes = 0;
    let votedOutUsername = null;
    let isTie = false;
    for (const [user, count] of Object.entries(tally)) {
        if (count > maxVotes) {
            maxVotes = count;
            votedOutUsername = user;
            isTie = false;
        }
        else if (count === maxVotes && maxVotes > 0) {
            isTie = true;
        }
    }
    if (isTie)
        votedOutUsername = null;
    const impostor = game.players.find((p) => p.socketId === game.impostorSocketId);
    const impostorUsername = impostor?.username || "Unknown";
    const didCrewWin = votedOutUsername === impostorUsername;
    for (const player of game.players) {
        const isPlayerImpostor = player.socketId === game.impostorSocketId;
        const isWinner = didCrewWin ? !isPlayerImpostor : isPlayerImpostor;
        if (isWinner) {
            game.scores[player.username] = (game.scores[player.username] || 0) + 100;
        }
    }
    return {
        votedOutUsername,
        impostorUsername,
        didCrewWin,
        scores: game.scores,
    };
};
export const getGame = (roomId) => {
    return games.get(roomId);
};
export const clearGameTimer = (roomId) => {
    const game = games.get(roomId);
    if (game?.timer) {
        clearTimeout(game.timer);
        game.timer = null;
    }
};
//# sourceMappingURL=impostorService.js.map