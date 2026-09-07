"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { TrendingUp, TrendingDown, Minus, Brain, Heart, Zap } from "lucide-react"

interface MoodEntry {
  id: string
  mood: number
  energy: number
  anxiety: number
  createdAt: string
}

interface JournalEntry {
  id: string
  sentiment?: string
  createdAt: string
}

interface InsightsPanelProps {
  moodEntries: MoodEntry[]
  journalEntries: JournalEntry[]
}

export function InsightsPanel({ moodEntries, journalEntries }: InsightsPanelProps) {
  // Calculate insights
  const recentEntries = moodEntries.slice(0, 7) // Last 7 days
  const olderEntries = moodEntries.slice(7, 14) // Previous 7 days

  const avgMood =
    recentEntries.length > 0 ? recentEntries.reduce((sum, entry) => sum + entry.mood, 0) / recentEntries.length : 0
  const avgEnergy =
    recentEntries.length > 0 ? recentEntries.reduce((sum, entry) => sum + entry.energy, 0) / recentEntries.length : 0
  const avgAnxiety =
    recentEntries.length > 0 ? recentEntries.reduce((sum, entry) => sum + entry.anxiety, 0) / recentEntries.length : 0

  const prevAvgMood =
    olderEntries.length > 0 ? olderEntries.reduce((sum, entry) => sum + entry.mood, 0) / olderEntries.length : avgMood
  const prevAvgEnergy =
    olderEntries.length > 0
      ? olderEntries.reduce((sum, entry) => sum + entry.energy, 0) / olderEntries.length
      : avgEnergy
  const prevAvgAnxiety =
    olderEntries.length > 0
      ? olderEntries.reduce((sum, entry) => sum + entry.anxiety, 0) / olderEntries.length
      : avgAnxiety

  const moodTrend = avgMood - prevAvgMood
  const energyTrend = avgEnergy - prevAvgEnergy
  const anxietyTrend = prevAvgAnxiety - avgAnxiety // Inverted because lower anxiety is better

  // Journal sentiment analysis
  const recentJournalEntries = journalEntries.slice(0, 7)
  const sentimentCounts = recentJournalEntries.reduce(
    (acc, entry) => {
      if (entry.sentiment) {
        acc[entry.sentiment] = (acc[entry.sentiment] || 0) + 1
      }
      return acc
    },
    {} as Record<string, number>,
  )

  const getTrendIcon = (trend: number) => {
    if (trend > 0.5) return <TrendingUp className="w-4 h-4 text-green-600" />
    if (trend < -0.5) return <TrendingDown className="w-4 h-4 text-red-600" />
    return <Minus className="w-4 h-4 text-gray-600" />
  }

  const getTrendColor = (trend: number) => {
    if (trend > 0.5) return "text-green-600"
    if (trend < -0.5) return "text-red-600"
    return "text-gray-600"
  }

  return (
    <div className="space-y-6">
      {/* Weekly Summary */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Brain className="w-5 h-5" />
            Weekly Summary
          </CardTitle>
          <CardDescription>Your mental health metrics for the past 7 days</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium flex items-center gap-2">
                  <Heart className="w-4 h-4 text-primary" />
                  Mood
                </span>
                <div className="flex items-center gap-1">
                  {getTrendIcon(moodTrend)}
                  <span className={`text-sm ${getTrendColor(moodTrend)}`}>
                    {moodTrend > 0 ? "+" : ""}
                    {moodTrend.toFixed(1)}
                  </span>
                </div>
              </div>
              <Progress value={(avgMood / 10) * 100} className="h-2" />
              <span className="text-xs text-muted-foreground">{avgMood.toFixed(1)}/10</span>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium flex items-center gap-2">
                  <Zap className="w-4 h-4 text-secondary" />
                  Energy
                </span>
                <div className="flex items-center gap-1">
                  {getTrendIcon(energyTrend)}
                  <span className={`text-sm ${getTrendColor(energyTrend)}`}>
                    {energyTrend > 0 ? "+" : ""}
                    {energyTrend.toFixed(1)}
                  </span>
                </div>
              </div>
              <Progress value={(avgEnergy / 10) * 100} className="h-2" />
              <span className="text-xs text-muted-foreground">{avgEnergy.toFixed(1)}/10</span>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium flex items-center gap-2">
                  <Brain className="w-4 h-4 text-accent" />
                  Calm Level
                </span>
                <div className="flex items-center gap-1">
                  {getTrendIcon(anxietyTrend)}
                  <span className={`text-sm ${getTrendColor(anxietyTrend)}`}>
                    {anxietyTrend > 0 ? "+" : ""}
                    {anxietyTrend.toFixed(1)}
                  </span>
                </div>
              </div>
              <Progress value={((10 - avgAnxiety) / 10) * 100} className="h-2" />
              <span className="text-xs text-muted-foreground">{(10 - avgAnxiety).toFixed(1)}/10</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Journal Insights */}
      {recentJournalEntries.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Journal Sentiment</CardTitle>
            <CardDescription>Emotional tone of your recent journal entries</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex gap-2 flex-wrap">
              {Object.entries(sentimentCounts).map(([sentiment, count]) => (
                <Badge
                  key={sentiment}
                  variant="secondary"
                  className={
                    sentiment === "positive"
                      ? "bg-green-100 text-green-800 border-green-200"
                      : sentiment === "negative"
                        ? "bg-red-100 text-red-800 border-red-200"
                        : "bg-blue-100 text-blue-800 border-blue-200"
                  }
                >
                  {sentiment} ({count})
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Personalized Recommendations */}
      <Card>
        <CardHeader>
          <CardTitle>Personalized Recommendations</CardTitle>
          <CardDescription>Based on your recent patterns</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {avgMood < 5 && (
              <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                <p className="text-sm text-blue-800">
                  Your mood has been lower recently. Consider engaging in activities that bring you joy or reaching out
                  to supportive friends.
                </p>
              </div>
            )}

            {avgEnergy < 4 && (
              <div className="p-3 bg-orange-50 border border-orange-200 rounded-lg">
                <p className="text-sm text-orange-800">
                  Your energy levels seem low. Prioritize good sleep, regular exercise, and consider if you're taking on
                  too much.
                </p>
              </div>
            )}

            {avgAnxiety > 7 && (
              <div className="p-3 bg-purple-50 border border-purple-200 rounded-lg">
                <p className="text-sm text-purple-800">
                  You've been experiencing higher anxiety. Try deep breathing exercises, meditation, or consider
                  speaking with a mental health professional.
                </p>
              </div>
            )}

            {moodTrend > 1 && (
              <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                <p className="text-sm text-green-800">
                  Great progress! Your mood has been improving. Keep up whatever positive changes you've been making.
                </p>
              </div>
            )}

            {recentEntries.length === 0 && (
              <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg">
                <p className="text-sm text-gray-800">
                  Start tracking your mood daily to receive personalized insights and recommendations.
                </p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
