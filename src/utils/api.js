// src/utils/api.js
export async function sendToOpenAI(prompt) {
    try {
        const response = await fetch("https://api.openai.com/v1/chat/completions", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${import.meta.env.VITE_OPENAI_API_KEY}`,
            },
            body: JSON.stringify({
                model: "gpt-3.5-turbo",
                messages: [{ role: "user", content: prompt }],
            }),
        });

        const data = await response.json();

        if (!response.ok) {
            console.error("🚨 OpenAI API Error:", data); // 👈 This shows real error in terminal
            return "⚠️ OpenAI error: " + data?.error?.message;
        }

        return data.choices?.[0]?.message?.content || "⚠️ AI gave no response.";
    } catch (err) {
        console.error("💥 Network or code error:", err); // 👈 Will show in terminal if network fails
        return "⚠️ Network or internal error.";
    }
}
