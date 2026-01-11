export async function processWord(word, apiKey, model = "xiaomi/mimo-v2-flash:free") {
    if (!word || !apiKey) return { error: "Missing word or API key" };

    try {
        const { VOCAB_PROMPT } = require('./prompt');

        const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${apiKey}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                model: model,
                messages: [
                    { role: "system", content: VOCAB_PROMPT },
                    { role: "user", content: word }
                ],
                response_format: { type: "json_object" }
            })
        });

        if (!response.ok) {
            const errorText = await response.text();
            return { error: `API Error: ${response.status} - ${errorText}` };
        }

        const data = await response.json();
        const content = data.choices[0].message.content;

        // Handle the specific "***************" case for invalid/ambiguous input
        if (content.includes("***************")) {
            return { error: "Ambiguous or invalid German word", raw: content };
        }

        try {
            return JSON.parse(content);
        } catch (e) {
            return { error: "Failed to parse JSON response", raw: content };
        }
    } catch (err) {
        return { error: err.message };
    }
}
