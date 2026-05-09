import Anthropic from "@anthropic-ai/sdk";
import { buildSystemPrompt } from "@/lib/ai-knowledge";

export const dynamic = "force-dynamic";

// OpenRouter free models — tried in order, skips on 429/404
const FREE_MODELS = [
  "minimax/minimax-m2.5:free",
  "liquid/lfm-2.5-1.2b-instruct:free",
  "nvidia/nemotron-3-super-120b-a12b:free",
  "google/gemma-4-31b-it:free",
];

async function callAnthropic(messages: { role: string; content: string }[]): Promise<string> {
  const client = new Anthropic();
  const response = await client.messages.create({
    model: "claude-haiku-4-5",
    max_tokens: 600,
    system: buildSystemPrompt(),
    messages: messages as Anthropic.MessageParam[],
  });
  return response.content[0].type === "text" ? response.content[0].text : "";
}

async function callOpenRouter(
  messages: { role: string; content: string }[],
  apiKey: string
): Promise<string> {
  const body = {
    messages: [{ role: "system", content: buildSystemPrompt() }, ...messages],
    stream: false,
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
      throw new Error(`OpenRouter ${response.status}: ${err}`);
    }

    const data = await response.json();
    return data.choices?.[0]?.message?.content ?? "";
  }

  throw new Error("All OpenRouter models are currently rate-limited. Please try again in a minute.");
}

export async function POST(request: Request) {
  const { messages } = await request.json();

  const anthropicKey = process.env.ANTHROPIC_API_KEY;
  const openrouterKey = process.env.OPENROUTER_API_KEY;

  if (!anthropicKey && !openrouterKey) {
    return Response.json({ error: "No AI API key configured" }, { status: 500 });
  }

  try {
    let content: string;

    if (anthropicKey) {
      content = await callAnthropic(messages);
    } else {
      content = await callOpenRouter(messages, openrouterKey!);
    }

    return Response.json({ content });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    console.error("[chat] error:", message);
    return Response.json({ error: message }, { status: 500 });
  }
}
