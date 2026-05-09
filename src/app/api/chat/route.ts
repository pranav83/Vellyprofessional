import { buildSystemPrompt } from "@/lib/ai-knowledge";

export const dynamic = "force-dynamic";

// Models tried in order — skips to next on 429/404
const FREE_MODELS = [
  "minimax/minimax-m2.5:free",
  "liquid/lfm-2.5-1.2b-instruct:free",
  "nvidia/nemotron-3-super-120b-a12b:free",
  "google/gemma-4-31b-it:free",
];

export async function POST(request: Request) {
  const { messages } = await request.json();

  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) {
    return Response.json({ error: "OpenRouter API key not configured" }, { status: 500 });
  }

  const body = {
    messages: [
      { role: "system", content: buildSystemPrompt() },
      ...messages,
    ],
    stream: true,
    max_tokens: 600,
    temperature: 0.7,
  };

  for (const model of FREE_MODELS) {
    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "HTTP-Referer": "https://vellypro.co.uk",
        "X-Title": "Velly Pro AI Assistant",
      },
      body: JSON.stringify({ ...body, model }),
    });

    if (response.status === 429 || response.status === 404) {
      const err = await response.text();
      console.warn(`[chat] model ${model} unavailable (${response.status}), trying next. ${err}`);
      continue;
    }

    if (!response.ok) {
      const err = await response.text();
      console.error(`[chat] OpenRouter error ${response.status}:`, err);
      return Response.json({ error: err }, { status: response.status });
    }

    return new Response(response.body, {
      headers: {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
        Connection: "keep-alive",
      },
    });
  }

  return Response.json({ error: "All AI models are currently rate-limited. Please try again in a minute." }, { status: 503 });
}
