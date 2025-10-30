// /pages/api/tts.js
export default async function handler(req, res) {
  if (req.method !== "POST")
    return res.status(405).json({ error: "Method not allowed" });

  const { text } = req.body;
  if (!text) return res.status(400).json({ error: "Missing text" });

  try {
    const r = await fetch("https://api.fpt.ai/hmi/tts/v5", {
      method: "POST",
      headers: {
        "api_key": process.env.FPT_API_KEY,
        "voice": "banmai",
        "speed": "0",
        "format": "mp3",
        "Content-Type": "text/plain",
      },
      body: text,
    });
    const data = await r.json();
    const audioUrl = data.async || data.url;
    res.status(200).json({ audioUrl });
  } catch (e) {
    res.status(500).json({ error: "TTS failed" });
  }
}
