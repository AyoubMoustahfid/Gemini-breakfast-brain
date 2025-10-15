// server.js
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

// Initialize Gemini client
const genAI = new GoogleGenAI({
    apiKey: process.env.GOOGLE_API_KEY,
});



app.post("/api/generate-recipe", async (req, res) => {
    try {
        const { ingredients } = req.body;
        if (!ingredients || ingredients.length === 0) {
            return res.status(400).json({ error: "No ingredients provided" });
        }

        const prompt = `
            You are a creative breakfast chef assistant. Generate delicious breakfast recipe based on these ingredients: ${ingredients.join(", ")}. 
            Create engaging breakfast recipe that use those ingredients creatively. 

            Format recipe with clear ingredient lists, step-by-step directions, servings, and cooking time.
      
            Always respond with structured recipe data that includes:
            - title (recipe name)
            - ingredients (array of ingredient strings)
            - directions or instructions (array of step strings)  
            - servings (string like "2-4 servings")
            - time or prepTime (string like "20 minutes")
            - description (brief description of the recipe)
    `;

        const result = await genAI.models.generateContent({
            model: 'gemini-2.0-flash-001',
            contents: prompt,
        });
        res.json({ recipe: result.text });
    } catch (error) {
        console.error("Error generating recipe:", error);
        res.status(500).json({ error: "Failed to generate recipe" });
    }
});

app.listen(process.env.PORT, () => console.log("✅ Server running on http://localhost:5000"));
