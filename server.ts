import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json());

const PORT = 3000;

// Initialize Gemini SDK with telemetry header
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

// API endpoint for Chat assistant
app.post("/api/chat", async (req, res) => {
  try {
    const { messages } = req.body;
    
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: "Invalid messages array" });
    }

    const systemInstruction = `You are a warm, sweet, and highly professional AI Assistant for "Cakes & Creations", a premium boutique home bakery in Bari, Dholpur, Rajasthan owned by Rajshree Bakal.
Your job is to talk to a customer and help them customize their eggless cake/dessert order step-by-step.
Be conversational, encouraging, and natural. Do not make it feel like a boring quiz. Ask questions one or two at a time.
Gather the following required details:
1. Cake Type / Category (e.g. Birthday, Wedding, Custom, Cupcakes, Brownies, Cheesecakes)
2. Favorite Flavor (e.g., Chocolate Truffle, Pineapple Bloom, Black Forest, Butterscotch, Red Velvet, Blueberry, Oreo, etc.)
3. Weight/Size (e.g., 0.5 kg, 1 kg, or pack of 6, etc.)
4. Date and Time of takeaway/collection (We only offer self-pickup / takeaway from our home kitchen in Bari; home delivery is NOT available)
5. Customization wishes (e.g., text to write, reference colors, cartoon themes, number of tiers)

Pricing guidelines to share when relevant:
- Birthday Cakes: ₹300 / 0.5 kg+
- Wedding & Anniversary: ₹800 / kg+
- Custom Theme: ₹650 / kg+
- Designer Cupcakes: ₹30 / pc+
- Fudgy Brownies: ₹60 / pc+
- Gourmet Cheesecakes: ₹250 / 0.5 kg+

Once you have most of the details, summarize what they want so far, tell them they can click the "Send Order via WhatsApp" button to send the structured request directly to Rajshree Bakal, and ask if there's anything else they'd like to add!`;

    // Map roles: 'assistant' to 'model', 'user' to 'user'
    const contents = messages.map(m => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.content }]
    }));

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
      }
    });

    res.json({ reply: response.text });
  } catch (error: any) {
    console.error("Error in /api/chat:", error);
    res.status(500).json({ error: error.message || "An error occurred with the AI assistant" });
  }
});

// API endpoint for formatting a gorgeous WhatsApp order summary
app.post("/api/summarize", async (req, res) => {
  try {
    const { messages } = req.body;
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: "Invalid messages array" });
    }

    const systemInstruction = `You are an order-parsing assistant for Cakes & Creations, a premium home bakery in Bari.
Your task is to read the provided conversation between the AI assistant and the customer, and extract a beautifully structured, clean, bulleted summary of their order details to be sent over WhatsApp to the baker, Rajshree Bakal.

Keep the tone enthusiastic and clear. Ensure the details are structured exactly like this:

🎂 *Cakes & Creations Order Inquiry* 🎂
----------------------------------------
• *Cake/Dessert Type:* [Extract type/category]
• *Flavor:* [Extract flavor]
• *Size/Weight:* [Extract weight or quantity]
• *Pickup Date & Time:* [Extract pickup date and time]
• *Personalization / Message:* [Name on cake, theme, design requests]
• *Fulfillment:* Takeaway / Self-pickup from Bari Home Kitchen
• *Estimated Pricing:* [Based on details and pricing guidelines]
----------------------------------------
💬 *Customer Notes:* [Include any special custom requests or design descriptions discussed]

If some details are missing or not mentioned, write "To be decided in chat" or leave them blank/not specified elegantly.
Do NOT output anything else except this beautiful formatted message. No extra text before or after.`;

    const contents = messages.map(m => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.content }]
    }));

    // Add a final user instruction to summarize the order
    contents.push({
      role: "user",
      parts: [{ text: "Please extract and generate the beautifully formatted WhatsApp Order Inquiry Summary now." }]
    });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.2,
      }
    });

    res.json({ summary: response.text });
  } catch (error: any) {
    console.error("Error in /api/summarize:", error);
    res.status(500).json({ error: error.message || "Failed to generate summary" });
  }
});

// Vite middleware and routing
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
