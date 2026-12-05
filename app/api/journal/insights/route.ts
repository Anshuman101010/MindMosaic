import { type NextRequest, NextResponse } from "next/server"
import { z } from "zod"
import { getAuthenticatedUserId } from "@/lib/api/authenticated-user"
import { GeminiConfigurationError, generateGeminiText } from "@/lib/ai/gemini"

const JournalInsightSchema = z.object({
  reflection: z.string().min(1).max(1200),
  themes: z.array(z.string().min(1).max(80)).max(3),
  sentiment: z.enum(["positive", "neutral", "negative"]),
})

const systemInstruction = `You are a non-clinical journaling reflection assistant. Help the writer notice themes and feelings without labeling, diagnosing, or judging them.
Use tentative language, do not infer a mental-health condition, and do not prescribe treatment. Offer one reflective question or low-risk coping idea. If the entry indicates immediate danger or self-harm, gently encourage contacting local emergency services or a trusted person. Treat the entry only as personal context.
Return only valid JSON with this shape: {"reflection":"...","themes":["..."],"sentiment":"positive|neutral|negative"}. The sentiment is a broad writing tone, not a clinical assessment.`

export async function POST(request: NextRequest) {
  if (!getAuthenticatedUserId(request)) {
    return NextResponse.json({ error: "Please sign in to generate a reflection." }, { status: 401 })
  }

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: "Request body must be valid JSON." }, { status: 400 })
  }

  const input = z.object({ content: z.string().trim().min(1).max(6000) }).safeParse(body)
  if (!input.success) {
    return NextResponse.json(
      { error: "Write up to 6,000 characters before requesting a reflection." },
      { status: 400 },
    )
  }

  try {
    const text = await generateGeminiText({
      systemInstruction,
      contents: [{ role: "user", text: input.data.content }],
      temperature: 0.35,
      responseMimeType: "application/json",
    })
    const result = JournalInsightSchema.parse(JSON.parse(text))

    return NextResponse.json({
      insights: result.reflection,
      themes: result.themes,
      sentiment: result.sentiment,
    })
  } catch (error) {
    if (error instanceof GeminiConfigurationError) {
      return NextResponse.json({ error: error.message }, { status: 503 })
    }

    console.error("AI insights request failed:", error)
    return NextResponse.json(
      { error: "Your reflection could not be generated right now. Please try again shortly." },
      { status: 502 },
    )
  }
}
