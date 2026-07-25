import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type, Modality } from "@google/genai";

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "10mb" }));

// Initialize Gemini SDK with telemetry header
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

// API Routes

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", time: new Date().toISOString() });
});

// Generate or search authentic Shakespeare quote for a category, subject, or query
app.post("/api/generate-quote", async (req, res) => {
  try {
    const { category, subject, query } = req.body;

    const prompt = `You are a world-class Shakespeare scholar and literary expert.
The user wants an authentic William Shakespeare quote.
Details requested:
- Category: ${category || "Any"}
- Subject: ${subject || "General"}
- User Custom Query / Context: ${query || "Provide a famous or deeply resonant authentic quote."}

Instructions:
1. MUST select or identify an AUTHENTIC, VERIFIED quote directly from Shakespeare's works (plays or sonnets). Do NOT make up pseudo-Shakespearean text.
2. Provide exact Play/Sonnet Title, Category (Tragedy, Comedy, History, or Sonnet), Speaker/Character, Listener (or "Soliloquy"), and Act/Scene/Line numbers.
3. Provide a clear, natural "No Fear Shakespeare" style Modern English translation that makes every line easy to understand without changing its fundamental meaning.
4. Provide a glossary of archaic words used in the quote (e.g., "wherefore", "doth", "fain") with modern definitions.
5. Provide a deep, literary context breakdown with:
   - Summary of the passage
   - Dramatic Situation (what is happening in the narrative at this exact moment)
   - Speaker Mindset & Motivation
   - Literary Devices (e.g., antithesis, metaphors, iambic pentameter, imagery)
   - Historical / Elizabethan Context
   - Modern Relevance & Timeless Insight

Format the output strictly as JSON following the specified schema.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            id: { type: Type.STRING },
            quote: { type: Type.STRING, description: "Authentic original Shakespeare text with verse line breaks" },
            play: { type: Type.STRING, description: "Play or Sonnet title e.g. Hamlet, Macbeth" },
            category: { type: Type.STRING, description: "Tragedy, Comedy, History, or Sonnet" },
            subjects: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "List of topics/subjects e.g. Love, Ambition, Death"
            },
            speaker: { type: Type.STRING, description: "Character speaking" },
            listener: { type: Type.STRING, description: "Who is being spoken to or Soliloquy" },
            location: { type: Type.STRING, description: "Act, Scene, Line e.g. Act III, Scene 1, lines 56-65" },
            modernTranslation: { type: Type.STRING, description: "No Fear Shakespeare modern English line-by-line translation" },
            archaicWords: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  word: { type: Type.STRING },
                  definition: { type: Type.STRING }
                },
                required: ["word", "definition"]
              }
            },
            literaryContext: {
              type: Type.OBJECT,
              properties: {
                summary: { type: Type.STRING },
                dramaticSituation: { type: Type.STRING },
                characterMotivation: { type: Type.STRING },
                literaryDevices: { type: Type.STRING },
                historicalBackground: { type: Type.STRING },
                keyTakeaway: { type: Type.STRING }
              },
              required: ["summary", "dramaticSituation", "characterMotivation", "literaryDevices", "historicalBackground", "keyTakeaway"]
            }
          },
          required: [
            "quote", "play", "category", "subjects", "speaker", "location",
            "modernTranslation", "archaicWords", "literaryContext"
          ]
        }
      }
    });

    const data = JSON.parse(response.text || "{}");
    if (!data.id) {
      data.id = "gen_" + Date.now() + "_" + Math.random().toString(36).substring(2, 7);
    }
    res.json({ success: true, data });
  } catch (err: any) {
    console.error("Error generating quote:", err);
    res.status(500).json({ success: false, error: err?.message || "Failed to generate quote" });
  }
});

// Deep dive / Scholar Q&A endpoint
app.post("/api/deep-dive", async (req, res) => {
  try {
    const { quote, play, speaker, question } = req.body;

    const prompt = `You are a distinguished Shakespearean literature professor at Oxford University.
Quote: "${quote}"
From: ${play} (Spoken by: ${speaker})
User's Question: "${question}"

Provide an insightful, engaging, and scholarly yet accessible analysis answering the user's specific question about this quote. Include literary references, theatrical history, or linguistic insights where appropriate. Keep response structured with clear markdown headings and bullet points.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt
    });

    res.json({ success: true, answer: response.text });
  } catch (err: any) {
    console.error("Error in deep dive:", err);
    res.status(500).json({ success: false, error: err?.message || "Failed to analyze quote" });
  }
});

// Gemini Text-To-Speech (TTS) endpoint for theatrical recitation
app.post("/api/tts", async (req, res) => {
  try {
    const { text, voice, tone } = req.body;

    // Default prebuilt voices: 'Kore', 'Puck', 'Charon', 'Fenrir', 'Zephyr'
    const voiceName = voice || "Kore";
    const toneInstruction = tone || "Recite in an elegant, theatrical Elizabethan stage cadence with deep resonance";

    const prompt = `${toneInstruction}: "${text}"`;

    const response = await ai.models.generateContent({
      model: "gemini-3.1-flash-tts-preview",
      contents: [{ parts: [{ text: prompt }] }],
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName }
          }
        }
      }
    });

    const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    if (base64Audio) {
      res.json({ success: true, audioBase64: base64Audio, mimeType: "audio/pcm;rate=24000" });
    } else {
      res.status(500).json({ success: false, error: "No audio generated from TTS model" });
    }
  } catch (err: any) {
    console.error("Error in TTS endpoint:", err);
    res.status(500).json({ success: false, error: err?.message || "TTS generation failed" });
  }
});

// Vite & Static file serving setup
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Shakespeare Quote Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
