// /pages/api/chat.js
export default async function handler(req, res) {
  if (req.method !== "POST")
    return res.status(405).json({ error: "Method not allowed" });

  const { message, questionIndex } = req.body;

  try {
    const prompt = `
      Bạn là Mỹ Tiên — một chuyên viên nhân sự thân thiện, đang phỏng vấn ứng viên.
      Dựa vào câu trả lời sau của ứng viên, hãy phản hồi một cách tự nhiên, lịch sự,
      và phù hợp với câu hỏi số ${questionIndex + 1}.
      Không nói lại toàn bộ câu trả lời của họ, chỉ phản hồi ngắn gọn 1-2 câu, mang tính giao tiếp.

      Câu trả lời của ứng viên: "${message}"
    `;

    const gptRes = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [{ role: "user", content: prompt }],
      }),
    });

    const data = await gptRes.json();
    const reply = data.choices?.[0]?.message?.content?.trim() || "Cảm ơn bạn đã chia sẻ!";
    res.status(200).json({ reply });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "ChatGPT failed" });
  }
}
