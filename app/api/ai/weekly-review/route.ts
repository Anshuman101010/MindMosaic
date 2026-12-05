import { type NextRequest, NextResponse } from "next/server"
import { z } from "zod"
import { getAuthenticatedUserId } from "@/lib/api/authenticated-user"
import { GeminiConfigurationError, generateGeminiText } from "@/lib/ai/gemini"
import { prisma } from "@/lib/prisma"

const WeeklyReviewSchema = z.object({
  summary: z.string().min(1).max(1200),
  patterns: z.array(z.string().min(1).max(200)).max(3),
  reflectionQuestion: z.string().min(1).max(240),
  gentleExperiment: z.string().min(1).max(300),
})

const systemInstruction = `You are a non-clinical wellbeing reflection assistant. Use only the supplied self-reported mood ratings and journal excerpts.
Do not diagnose, infer a disorder, or treat ratings as clinical measurements. Be tentative and compassionate; distinguish observations from guesses and avoid implying causation. Offer one small, optional, low-risk self-care experiment. If the records indicate immediate danger or self-harm, prioritize encouraging local emergency help and support from a trusted person.
Return only valid JSON with this shape: {"summary":"...","patterns":["..."],"reflectionQuestion":"...","gentleExperiment":"..."}. Use up to three short patterns.`

async function loadWeeklyEntries(userId: string, since: Date) {
  return Promise.all([
    prisma.moodEntry.findMany({
      where: { userId, createdAt: { gte: since } },
      orderBy: { createdAt: "asc" },
      take: 30,
      select: { mood: true, energy: true, anxiety: true, createdAt: true },
    }),
    prisma.journalEntry.findMany({
      where: { userId, createdAt: { gte: since } },
      orderBy: { createdAt: "asc" },
      take: 7,
      select: { content: true, createdAt: true },
    }),
  ])
}

export async function POST(request: NextRequest) {
  const userId = getAuthenticatedUserId(request)
  if (!userId) {
    return NextResponse.json({ error: "Please sign in to view your weekly reflection." }, { status: 401 })
  }

  const since = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
  let entries: Awaited<ReturnType<typeof loadWeeklyEntries>>
  try {
    entries = await loadWeeklyEntries(userId, since)
  } catch (error) {
    console.error("Weekly review data could not be loaded:", error)
    return NextResponse.json({ error: "Your recent entries could not be loaded." }, { status: 500 })
  }
  const [moodEntries, journalEntries] = entries

  if (moodEntries.length === 0 && journalEntries.length === 0) {
    return NextResponse.json({ review: null })
  }

  const prompt = JSON.stringify({
    period: "The last seven days",
    moodEntries: moodEntries.map((entry) => ({
      mood: entry.mood,
      energy: entry.energy,
      anxiety: entry.anxiety,
      day: entry.createdAt.toISOString().slice(0, 10),
    })),
    journalEntries: journalEntries.map((entry) => ({
      day: entry.createdAt.toISOString().slice(0, 10),
      excerpt: entry.content.slice(0, 700),
    })),
  })

  try {
    const text = await generateGeminiText({
      systemInstruction,
      contents: [{ role: "user", text: prompt }],
      temperature: 0.35,
      responseMimeType: "application/json",
    })
    const review = WeeklyReviewSchema.parse(JSON.parse(text))

    return NextResponse.json({ review })
  } catch (error) {
    if (error instanceof GeminiConfigurationError) {
      return NextResponse.json({ error: error.message }, { status: 503 })
    }

    console.error("Weekly AI reflection failed:", error)
    return NextResponse.json(
      { error: "Your reflection could not be generated right now. Please try again shortly." },
      { status: 502 },
    )
  }
}
