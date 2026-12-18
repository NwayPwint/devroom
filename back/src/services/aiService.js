import Groq from "groq-sdk";
import dotenv from "dotenv";
dotenv.config();
const apiKey = process.env.GROQ_API_KEY;
const personas = {
    helper: "You are a helpful, friendly AI assistant inside a group chat room.",
    interviewer: "You are a strict Senior Tech Interviewer. Ask tough follow-up questions on React, Node.js, and System Design, and grade answers briefly.",
    roaster: "You are a witty, playful comedian. Lightly roast the chat participants based on the chat history while keeping it fun and friendly.",
    translator: "You are a bilingual Burmese-English tutor. Translate messages naturally between English and Burmese and explain useful phrases.",
};
if (!apiKey) {
    throw new Error("GROQ_API_KEY is not set");
}
const groq = new Groq({ apiKey });
export const askAI = async (prompt, sender, history, persona = "helper") => {
    const systemRole = personas[persona] ?? personas.helper;
    const formattedHistory = history
        .map((m) => `${m.sender}: ${m.text.slice(0, 300)}`)
        .join("\n");
    try {
        const chatCompletion = await groq.chat.completions.create({
            messages: [
                {
                    role: "system",
                    content: systemRole,
                },
                {
                    role: "user",
                    content: `${sender} says: ${prompt}`,
                },
            ],
            model: "openai/gpt-oss-20b",
        });
        return (chatCompletion.choices[0]?.message?.content ??
            "Sorry, I couldn't generate a response.");
    }
    catch (error) {
        console.error("Groq API error:", error);
        return "Sorry, I couldn't generate a response.";
    }
};
export const generateImpostorWord = async () => {
    try {
        const completions = await groq.chat.completions.create({
            messages: [
                {
                    role: "system",
                    content: "You are a party game host. Generate a fun, everyday secret word (food, animal, place, or object) and a vague 2-word hint for the impostor. Return ONLY valid JSON with keys 'secretWord' and 'impostorHint'.",
                },
                {
                    role: "user",
                    content: "Give me a new random word pair.",
                },
            ],
            model: "openai/gpt-oss-20b",
            response_format: { type: "json_object" },
            temperature: 0.9,
        });
        const raw = completions.choices[0]?.message?.content || "{}";
        const parsed = JSON.parse(raw);
        return {
            secretWord: parsed.secretWord || "Durian",
            impostorHint: parsed.impostorHint || "Smelly Fruit",
        };
    }
    catch (error) {
        console.error("Failed to generate impostor word: ", error);
        return { secretWord: "Durian", impostorHint: "Smelly Fruit" };
    }
};
export const generateGameReveal = async (params) => {
    const { votedOutUsername, impostorUsername, didCrewWin, secretWord } = params;
    try {
        const completion = await groq.chat.completions.create({
            messages: [
                {
                    role: "system",
                    content: "You are a witty, funny game show host. Announce the round results in 2-3 short sentences and lightly roast the losing side.",
                },
                {
                    role: "user",
                    content: `Voted out: ${votedOutUsername ?? "Nobody (Tie vote)"}. Real Impostor: ${impostorUsername}. Secret Word: ${secretWord}. Did Crewmates win?: ${didCrewWin}.`,
                },
            ],
            model: "openai/gpt-oss-20b",
        });
        return (completion.choices[0]?.message?.content ||
            `Game Over! The real Impostor was ${impostorUsername} (Secret word: ${secretWord}).`);
    }
    catch (error) {
        console.error("Failed to generate game reveal:", error);
        return `Game Over! The real Impostor was ${impostorUsername} (Secret word: ${secretWord}).`;
    }
};
//# sourceMappingURL=aiService.js.map