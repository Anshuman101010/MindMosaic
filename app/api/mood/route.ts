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

    const { mood, energy, anxiety, notes } = await request.json()

    if (!mood || !energy || !anxiety) {
      return NextResponse.json({ error: "Mood, energy, and anxiety levels are required" }, { status: 400 })
    }

    const moodEntry = await prisma.moodEntry.create({
      data: {
        userId: decoded.userId,
        mood: Number.parseInt(mood),
        energy: Number.parseInt(energy),
        anxiety: Number.parseInt(anxiety),
        notes: notes || null,
      },
    })

    return NextResponse.json(moodEntry)
  } catch (error) {
    console.error("Mood entry error:", error)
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

    const moodEntries = await prisma.moodEntry.findMany({
      where: {
        userId: decoded.userId,
      },
      orderBy: {
        createdAt: "desc",
      },
      take: 30, // Last 30 entries
    })

    return NextResponse.json(moodEntries)
  } catch (error) {
    console.error("Fetch mood entries error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
