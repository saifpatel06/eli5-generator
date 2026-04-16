export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ result: 'Method not allowed' });
  }

  const { text, mode } = req.body;

  if (!text) {
    return res.status(400).json({ result: 'Text is required' });
  }

  try {
    const prompt = `
You are an expert at simplifying text.

User Input:
"${text}"

Mode: ${mode}

Instructions:

If mode is "eli5":
- Explain like a 5-year-old
- Use very simple words
- Use short sentences
- Add a real-life analogy

If mode is "normal":
- Simplify language
- Keep meaning accurate
- Keep it professional

If mode is "summary":
- Give short summary in 1-2 lines

Rules:
- Do NOT repeat input
- Output only final answer
`;

    const apiRes = await fetch(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${process.env.GROQ_API_KEY}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model: "llama-3.3-70b-versatile",
          messages: [{ role: "user", content: prompt }],
          temperature: 0.7
        })
      }
    );

    const data = await apiRes.json();

    console.log("Groq Response:", data);

    if (!apiRes.ok) {
      console.error("Groq Error:", data);
      return res.status(500).json({
        result: data?.error?.message || "API Error"
      });
    }

    const result =
      data?.choices?.[0]?.message?.content ||
      "No response";

    res.status(200).json({ result });

  } catch (error) {
    console.error("Server Error:", error);
    res.status(500).json({ result: "Server error" });
  }
}