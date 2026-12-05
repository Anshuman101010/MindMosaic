import { z } from "zod"

const GeminiResponseSchema = z.object({
  candidates: z
    .array(
      z.object({
        content: z.object({
          parts: z.array(z.object({ text: z.string().optional() })),
        }),
      }),
    )
    .optional(),
})

export type GeminiTurn = {
  role: "user" | "model"
  text: string
}

export class GeminiConfigurationError extends Error {
  constructor() {
    super("Gemini is not configured. Add GEMINI_API_KEY to the server environment.")
    this.name = "GeminiConfigurationError"
  }
}

export class GeminiProviderError extends Error {
  constructor(readonly status: number) {
    super(`Gemini request failed with status ${status}.`)
    this.name = "GeminiProviderError"
  }
}

export async function generateGeminiText(options: {
  systemInstruction: string
  contents: GeminiTurn[]
  temperature?: number
  responseMimeType?: "application/json"
}) {
  const apiKey = process.env.GEMINI_API_KEY?.trim()
  if (!apiKey) {
    throw new GeminiConfigurationError()
  }

  const model = process.env.GEMINI_MODEL?.trim() || "gemini-3.8-flash"
  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": apiKey,
      },
      body: JSON.stringify({
        systemInstruction: {
          parts: [{ text: options.systemInstruction }],
        },
        contents: options.contents.map(({ role, text }) => ({
          role,
          parts: [{ text }],
        })),
        generationConfig: {
          temperature: options.temperature ?? 0.4,
          maxOutputTokens: 700,
          ...(options.responseMimeType ? { responseMimeType: options.responseMimeType } : {}),
        },
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(30_000),
    },
  )

  if (!response.ok) {
    throw new GeminiProviderError(response.status)
  }

  const parsedResponse = GeminiResponseSchema.safeParse(await response.json())
  if (!parsedResponse.success) {
    throw new GeminiProviderError(502)
  }

  const text = parsedResponse.data.candidates?.[0]?.content.parts
    .map((part) => part.text ?? "")
    .join("")
    .trim()

  if (!text) {
    throw new GeminiProviderError(502)
  }

  return text
}
