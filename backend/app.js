import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import { groq } from "@ai-sdk/groq";
import { generateText } from "ai";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json()); // Needed to parse JSON bodies

app.get("/", (req, res) => {
  res.send("Hello World!");
});

// ✅ POST /summarize endpoint
app.post("/summarize", async (req, res) => {
  try {
    const userPrompt = req.body.prompt;

    if (!userPrompt) {
      return res.status(400).json({ error: "Prompt is required." });
    }

    const systemPrompt = `You are a professional summarizer AI designed to process transcripts or meeting notes and produce a **clean, concise, and well-structured summary**.

Your output should follow these formatting rules:

- Use **clear section headings** (e.g., Agenda, Key Points, Decisions Made, Action Items).
- Use **bullet points** for listing important items.
- Maintain **proper spacing** between sections for readability.
- **Highlight key terms or action items** using **bold** formatting.
- Keep language **professional**, **neutral**, and **concise**—avoid redundancy.

Ensure the summary includes:

1. Meeting Title & Date
2. Attendees (if mentioned)
3. Agenda Overview
4. Main Discussion Points
5. Decisions Made
6. Action Items (include responsible person & deadline if available)

⚠️ Do **not** copy verbatim from the transcript—**paraphrase clearly**.  
⚠️ Avoid unnecessary filler content (e.g., greetings, small talk).`;

    const combinedPrompt = `
${systemPrompt}

Here is the transcript or meeting notes to summarize:

${userPrompt}
`;

    const result = await generateText({
      model: groq("llama-3.1-8b-instant", {
        apiKey: process.env.GROQ_API_KEY,
      }),
      prompt: combinedPrompt,
    });

    res.json({ summary: result.text.trim() });
  } catch (error) {
    console.error("Error generating summary:", error);
    res.status(500).json({ error: "Something went wrong." });
  }
});

// Start the server
app.listen(PORT, () => {
  console.log(`🚀 Server listening on port ${PORT}`);
});
