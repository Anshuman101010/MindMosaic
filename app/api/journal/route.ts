import { type NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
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

    const { title, content, aiInsights, sentiment } = await request.json()

    if (!content) {
      return NextResponse.json({ error: "Content is required" }, { status: 400 })
    }

    const journalEntry = await prisma.journalEntry.create({
      data: {
        userId: decoded.userId,
        title: title || null,
        content,
        aiInsights: aiInsights || null,
        sentiment: sentiment || null,
      },
    })

    return NextResponse.json(journalEntry)
  } catch (error) {
    console.error("Journal entry error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function GET(request: NextRequest) {
  try {
    const token = request.headers.get("authorization")?.replace("Bearer ", "")

    if (!token) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const decoded = verifyToken(token)
    if (!decoded) {
      return NextResponse.json({ error: "Invalid token" }, { status: 401 })
    }

    const journalEntries = await prisma.journalEntry.findMany({
      where: {
        userId: decoded.userId,
      },
      orderBy: {
        createdAt: "desc",
      },
    })

    return NextResponse.json(journalEntries)
  } catch (error) {
    console.error("Fetch journal entries error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
