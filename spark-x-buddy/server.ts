/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from "express";
import path from "path";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

// Parse json requests
app.use(express.json());

// Initialize server-side Gemini client as instructed in skill guidelines
let aiClient: GoogleGenAI | null = null;

function getGeminiClient() {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key || key === "MY_GEMINI_API_KEY") {
      console.warn("MOCK_OR_MISSING: GEMINI_API_KEY env variable is missing or placeholder. Interactive AI elements will fall back to smart local tutor simulation.");
      return null;
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        }
      }
    });
  }
  return aiClient;
}

// 1. API: Custom AI tutor chat proxying server-side model calls securely
app.post("/api/chat", async (req, res) => {
  try {
    const { message, previousMessages } = req.body;
    if (!message) {
      res.status(400).json({ error: "Missing message payload" });
      return;
    }

    const ai = getGeminiClient();
    if (!ai) {
      // Fallback response when developer keys aren't provisioned yet in UI secrets
      const localAnswers: Record<string, string> = {
        "hello": "Hello there! I am Buddy, your AI EdTech coach! Ask me anything about prompts, neural loops, or Python variables!",
        "python": "Python is super popular for AI! It uses clean syntax. For example:\n```python\nprint('Hello Spark X Buddy!')\n```\nTry pasting that in the code editor on your dashboard!",
        "prompt": "Prompt engineering is a super power! To write a great prompt, specify:\n1. **Role**: 'Act like a Python tutor.'\n2. **Task**: 'Create a 3-question quiz.'\n3. **Context**: 'Keep vocabulary suited for Class 7.'",
        "neural": "Neural networks are modeled after the human brain! They take input coordinates (like image pixels), pass them through layered connection weights, and classify outputs (like identifying a cat!).",
        "default": "Great question! As your AI Buddy EdTech mentor, I recommend trying out our 'Prompt engineering Essentials' skill node! If you set up your direct AI Studio GEMINI_API_KEY, I can trigger live-mode brainstorming sessions. Keep building!"
      };

      const lc = message.toLowerCase();
      let reply = localAnswers.default;
      if (lc.includes("hello") || lc.includes("hi")) reply = localAnswers.hello;
      else if (lc.includes("python") || lc.includes("code")) reply = localAnswers.python;
      else if (lc.includes("prompt")) reply = localAnswers.prompt;
      else if (lc.includes("neural") || lc.includes("network")) reply = localAnswers.neural;

      setTimeout(() => {
        res.json({ text: reply, isMock: true });
      }, 500);
      return;
    }

    // Prepare content history
    const systemPrompt = `You are "Buddy", a friendly, energetic, and highly supportive AI Robot Coach for Spark X Buddy (an EdTech platform for kids in Class 6-12). 
Your objective is to empower students, parents, and schools with insights about AI, prompts, machine learning, Python scripting, and digital creation.
Keep your language motivational, jargon-free, clear, and safe. Supplement explanations with fun 2-line code blocks or analog examples where useful. 
Never ask for nor expose API keys or passwords. Mention the student's Active Level and encourage earning XP!`;

    // Package contents and execute standard general content generation call
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: [
        { role: "user", parts: [{ text: `Instruction: ${systemPrompt}` }] },
        ...(previousMessages || []).map((msg: any) => ({
          role: msg.sender === "user" ? "user" : "model",
          parts: [{ text: msg.text }]
        })),
        { role: "user", parts: [{ text: message }] }
      ]
    });

    const outputText = response.text || "I was unable to formulate a response chunk. Please try asking again, buddy!";
    res.json({ text: outputText, isMock: false });
  } catch (err: any) {
    console.error("Gemini server-side controller failed:", err);
    res.status(500).json({ error: err.message || "Generic backend exception" });
  }
});

// 2. API: Verify certificate code lookups
app.get("/api/verify/:code", (req, res) => {
  const code = req.params.code ? req.params.code.toUpperCase().trim() : "";
  
  const mockCertificates: Record<string, any> = {
    "SB-L1-XP500": {
      studentName: "Rahul Sharma",
      schoolName: "Delhi Public School, RK Puram",
      level: 1,
      badge: "AI Explorer",
      issuedAt: "2026-04-12",
      status: "Verified",
      grade: "A+ Distinction",
      xpEarned: "500 XP"
    },
    "SB-L2-XP1500": {
      studentName: "Arnav Goel",
      schoolName: "Modern School, Barakhamba Road",
      level: 2,
      badge: "AI Builder",
      issuedAt: "2026-05-02",
      status: "Verified",
      grade: "Outstanding High-Honor",
      xpEarned: "1,500 XP"
    },
    "SB-L3-XP5000": {
      studentName: "Meera Nair",
      schoolName: "NPS International, Bangalore",
      level: 3,
      badge: "AI Innovator",
      issuedAt: "2026-05-20",
      status: "Verified",
      grade: "Ecosystem Champion",
      xpEarned: "5,000 XP"
    }
  };

  const cert = mockCertificates[code];
  if (cert) {
    res.json({ verified: true, certificate: cert });
  } else {
    res.status(404).json({ verified: false, error: "Universal credential not found in master records." });
  }
});

// 3. API: Submit schools partner request demo form
app.post("/api/schools/demo", (req, res) => {
  const { name, school, role, city, email, phone, message } = req.body;
  if (!name || !school || !email) {
    res.status(400).json({ error: "Missing required contact details." });
    return;
  }
  // Simulate active DB persistence and email trigger
  res.json({ 
    success: true, 
    message: "Thank you! Your school partnership query is documented. A customized program brochure and coordinator calendar invite has been dispatched to " + email 
  });
});

// Mount Vite middleware for dev setup or static production assets next
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    // Mount Vite dev middleware after our API definitions, allowing standard single-page routing
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Spark X Buddy Full-Stack Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
