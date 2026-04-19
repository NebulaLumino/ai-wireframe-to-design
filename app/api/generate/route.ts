import OpenAI from "openai";
import { NextRequest, NextResponse } from "next/server";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
  baseURL: "https://api.deepseek.com/v1",
});

export async function POST(request: NextRequest) {
  try {
    const { prompt } = await request.json();
    if (!prompt?.trim()) {
      return NextResponse.json({ error: "Prompt is required" }, { status: 400 });
    }
    const completion = await client.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        { role: "system", content: `You are an expert UI/UX designer. Generate a comprehensive design specification from a wireframe description including: 1) Suggested design system (Material, Tailwind, Brutalist, Corporate), 2) Color palette with HEX codes, 3) Typography choices with specific fonts, 4) Component specifications (buttons, cards, forms, navigation), 5) Layout structure with spacing system, 6) Responsive behavior notes, 7) Figma-ready component library suggestions.` },
        { role: "user", content: prompt },
      ],
      max_tokens: 2048,
    });
    const result = completion.choices[0]?.message?.content || "No output.";
    return NextResponse.json({ result });
  } catch (err: any) {
    console.error("API error:", err);
    return NextResponse.json({ error: err.message || "Generation failed" }, { status: 500 });
  }
}
