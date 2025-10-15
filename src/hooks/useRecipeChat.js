import { useState } from "react";

export function useRecipeChat() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  async function sendMessage(ingredients) {
    setLoading(true);
    const userMessage = {
      role: "user",
      content: `Create a breakfast recipe using: ${ingredients.join(", ")}`,
    };

    setMessages((prev) => [...prev, userMessage]);

    const res = await fetch("http://localhost:5000/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        messages: [userMessage],
        model: "gemini-1.5-flash",
      }),
    })

    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    let fullResponse = "";

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      fullResponse += decoder.decode(value, { stream: true });
    }

    // 🧹 Clean up any stray characters, line breaks, or extra JSON
    const cleaned = fullResponse
      .replace(/^data:\s*/gm, "")
      .replace(/\\n/g, "")
      .replace(/\r/g, "")
      .trim();

    let recipe;
    try {
      // Find first and last curly braces to isolate valid JSON
      const jsonStart = cleaned.indexOf("{");
      const jsonEnd = cleaned.lastIndexOf("}") + 1;
      const jsonString = cleaned.slice(jsonStart, jsonEnd);
      recipe = JSON.parse(jsonString);

      setMessages((prev) => [...prev, { role: "assistant", content: recipe }]);
      return recipe;
    } catch (err) {
      console.error("Failed to parse recipe:", err);
      console.log("Raw response:", cleaned);
      return null;
    } finally {
      setLoading(false);
    }
  }

  return { messages, sendMessage, loading };
}
