export declare const askAI: (prompt: string, sender: string, history: {
    sender: string;
    text: string;
}[], persona?: string) => Promise<string>;
export declare const generateImpostorWord: () => Promise<{
    secretWord: string;
    impostorHint: string;
}>;
export declare const generateGameReveal: (params: {
    votedOutUsername: string | null;
    impostorUsername: string;
    didCrewWin: boolean;
    secretWord: string;
}) => Promise<string>;
//# sourceMappingURL=aiService.d.ts.map