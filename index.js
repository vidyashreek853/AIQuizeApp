import { GoogleGenAI } from "@google/genai";

import dotenv from "dotenv";
import readline from "node:readline/promises";
dotenv.config();
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
console.log("===================")
console.log("MY AI CHATBOT")
console.log("===================")
console.log("type exit to stop.\n")

async function chat() {

    while (true) {
        const question=await rl.question("enter topic:");

        if(question.toLowerCase()==="exit"){
            console.log("Bot:Goodbye!");
             rl.close();
            break;
        }
const interaction = await ai.interactions.create({
  model: "gemini-3.1-flash-lite",
  input: `create 5 multiple choice questions on the topic: ${question}each question should have 4 options like A,B,C,D and each question should have correct answer `,
});
console.log("Bot:",interaction.output_text);
    }
}

chat();