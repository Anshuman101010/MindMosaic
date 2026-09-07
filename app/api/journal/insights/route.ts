import { type NextRequest, NextResponse } from "next/server"
import { verifyToken } from "@/lib/auth"

export async function POST(request: NextRequest) {
  try {
    const token = request.headers.get("authorization")?.replace("Bearer ", "")

    if (!token) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const decoded = verifyToken(token)
    if (!decoded) {
      return NextResponse.json({ error: "Invalid token" }, { status: 401 })
    }

    const { content } = await request.json()

    if (!content) {
      return NextResponse.json({ error: "Content is required" }, { status: 400 })
    }

    // Simple AI insights simulation (replace with actual AI service)
    const insights = generateSimpleInsights(content)
    const sentiment = analyzeSentiment(content)

    return NextResponse.json({
      insights,
      sentiment,
    })
  } catch (error) {
    console.error("AI insights error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

function generateSimpleInsights(content: string): string {
  const lowerContent = content.toLowerCase()

  // Simple keyword-based insights
  const insights = []

  if (lowerContent.includes("stress") || lowerContent.includes("anxious") || lowerContent.includes("worried")) {
    insights.push(
      "I notice you're experiencing some stress or anxiety. Consider practicing deep breathing exercises or mindfulness techniques.",
    )
  }

  if (lowerContent.includes("happy") || lowerContent.includes("joy") || lowerContent.includes("excited")) {
    insights.push(
      "It's wonderful to see positive emotions in your writing! These moments of joy are important to acknowledge and celebrate.",
    )
  }

  if (lowerContent.includes("tired") || lowerContent.includes("exhausted") || lowerContent.includes("sleep")) {
    insights.push(
      "Your energy levels seem to be a concern. Prioritizing good sleep hygiene and rest might be beneficial.",
    )
  }

  if (lowerContent.includes("work") || lowerContent.includes("job") || lowerContent.includes("career")) {
    insights.push(
      "Work-related thoughts are prominent in your entry. Consider setting boundaries between work and personal time.",
    )
  }

  if (lowerContent.includes("friend") || lowerContent.includes("family") || lowerContent.includes("relationship")) {
    insights.push(
      "Relationships play an important role in your thoughts. Nurturing these connections can positively impact your wellbeing.",
    )
  }

  if (insights.length === 0) {
    insights.push(
      "Thank you for sharing your thoughts. Regular journaling can help you process emotions and identify patterns in your mental health journey.",
    )
  }

  return insights.join(" ")
}

function analyzeSentiment(content: string): string {
  const lowerContent = content.toLowerCase()

  const positiveWords = [
    "happy",
    "joy",
    "excited",
    "grateful",
    "love",
    "amazing",
    "wonderful",
    "great",
    "good",
    "positive",
    "blessed",
    "thankful",
  ]
  const negativeWords = [
    "sad",
    "angry",
    "frustrated",
    "depressed",
    "anxious",
    "worried",
    "stress",
    "terrible",
    "awful",
    "bad",
    "negative",
    "upset",
  ]

  let positiveCount = 0
  let negativeCount = 0

  positiveWords.forEach((word) => {
    if (lowerContent.includes(word)) positiveCount++
  })

  negativeWords.forEach((word) => {
    if (lowerContent.includes(word)) negativeCount++
  })

  if (positiveCount > negativeCount) return "positive"
  if (negativeCount > positiveCount) return "negative"
  return "neutral"
}
