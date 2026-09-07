"use client"

import { useEffect, useState } from "react"
import { MoodSelector } from "@/components/mood/mood-selector"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Brain, ArrowLeft, Calendar, TrendingUp } from "lucide-react"
import Link from "next/link"

interface MoodEntry {
  id: string
  mood: number
  energy: number
  anxiety: number
  notes?: string
  createdAt: string
}

export default function MoodPage() {
  const [recentEntries, setRecentEntries] = useState<MoodEntry[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    fetchRecentEntries()
  }, [])

  const fetchRecentEntries = async () => {
    try {
      const token = localStorage.getItem("token")
      const response = await fetch("/api/mood", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      if (response.ok) {
        const entries = await response.json()
        setRecentEntries(entries.slice(0, 5)) // Show last 5 entries
      }
    } catch (error) {
      console.error("Error fetching mood entries:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleMoodSaved = () => {
    fetchRecentEntries() // Refresh the list
  }

  const getMoodEmoji = (mood: number) => {
    const emojis = ["😢", "😔", "😐", "🙂", "😊", "😄", "🤩", "😍", "🥰", "🤗"]
    return emojis[mood - 1] || "😐"
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 to-rose-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-slate-200 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/dashboard">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
            </Link>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Brain className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-semibold">MindMosaic</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">
              {new Date().toLocaleDateString("en-US", {
                weekday: "long",
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </span>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Mood Selector */}
          <div className="lg:col-span-2">
            <MoodSelector onSave={handleMoodSaved} />
          </div>

          {/* Recent Entries Sidebar */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5" />
                  Recent Entries
                </CardTitle>
                <CardDescription>Your mood tracking history</CardDescription>
              </CardHeader>
              <CardContent>
                {isLoading ? (
                  <div className="space-y-3">
                    {[...Array(3)].map((_, i) => (
                      <div key={i} className="animate-pulse">
                        <div className="h-4 bg-slate-200 rounded w-3/4 mb-2"></div>
                        <div className="h-3 bg-slate-200 rounded w-1/2"></div>
                      </div>
                    ))}
                  </div>
                ) : recentEntries.length > 0 ? (
                  <div className="space-y-4">
                    {recentEntries.map((entry) => (
                      <div key={entry.id} className="border-b border-slate-100 pb-3 last:border-b-0">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-2xl">{getMoodEmoji(entry.mood)}</span>
                          <span className="text-xs text-muted-foreground">
                            {new Date(entry.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                        <div className="text-sm text-muted-foreground">
                          Mood: {entry.mood}/10 • Energy: {entry.energy}/10
                        </div>
                        {entry.notes && <p className="text-sm text-slate-600 mt-1 line-clamp-2">{entry.notes}</p>}
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground text-center py-4">
                    No mood entries yet. Start tracking your mood today!
                  </p>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Quick Tips</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground space-y-2">
                <p>• Track your mood daily for better insights</p>
                <p>• Be honest about how you're feeling</p>
                <p>• Add notes to remember what influenced your mood</p>
                <p>• Look for patterns over time</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
