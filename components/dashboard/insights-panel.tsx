"use client"

import { useState } from "react"
import { Brain, Loader2, MessageCircleHeart, RefreshCw, Sparkles } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

interface WeeklyReview {
  summary: string
  patterns: string[]
  reflectionQuestion: string
  gentleExperiment: string
}

interface InsightsPanelProps {
  hasData: boolean
}

export function InsightsPanel({ hasData }: InsightsPanelProps) {
  const [review, setReview] = useState<WeeklyReview | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")

  const generateReview = async () => {
    const token = localStorage.getItem("token")
    if (!token) {
      window.location.href = "/login"
      return
    }

    setIsLoading(true)
    setError("")
    try {
      const response = await fetch("/api/ai/weekly-review", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
      })
      const result = (await response.json()) as { review?: WeeklyReview | null; error?: string }
      if (!response.ok) {
        throw new Error(result.error || "Your reflection could not be generated.")
      }

      setReview(result.review ?? null)
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Your reflection could not be generated.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Card className="overflow-hidden border-teal-100/80 bg-white/90 shadow-lg shadow-slate-900/5">
      <div className="h-1.5 bg-gradient-to-r from-teal-500 via-cyan-500 to-rose-400" />
      <CardHeader>
        <div className="flex items-start justify-between gap-3">
          <div>
            <CardTitle className="flex items-center gap-2 text-lg">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-50 text-teal-800">
                <Brain className="h-5 w-5" />
              </span>
              Your week, reflected
            </CardTitle>
            <CardDescription className="mt-2">A gentle perspective on your recent check-ins</CardDescription>
          </div>
          {review && (
            <Badge variant="secondary" className="gap-1 bg-teal-50 text-teal-800">
              <Sparkles className="h-3 w-3" />
              Gemini
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {!hasData ? (
          <div className="rounded-2xl bg-slate-50 p-4 text-sm leading-6 text-slate-600">
            Add a mood check-in or journal entry to start a reflection on your week.
          </div>
        ) : review ? (
          <>
            <p className="text-sm leading-6 text-slate-700">{review.summary}</p>
            {review.patterns.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {review.patterns.map((pattern) => (
                  <Badge key={pattern} variant="outline" className="whitespace-normal border-teal-100 bg-teal-50/60 text-teal-900">
                    {pattern}
                  </Badge>
                ))}
              </div>
            )}
            <div className="rounded-2xl border border-cyan-100 bg-cyan-50/60 p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-cyan-900">A question to sit with</p>
              <p className="mt-1 text-sm leading-6 text-slate-700">{review.reflectionQuestion}</p>
            </div>
            <div className="rounded-2xl border border-rose-100 bg-rose-50/50 p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-rose-900">A gentle experiment</p>
              <p className="mt-1 text-sm leading-6 text-slate-700">{review.gentleExperiment}</p>
            </div>
          </>
        ) : (
          <div className="rounded-2xl bg-slate-50 p-4 text-sm leading-6 text-slate-600">
            Your recent entries stay private until you choose to generate a reflection.
          </div>
        )}

        {error && (
          <p role="alert" className="rounded-xl bg-rose-50 px-3 py-2 text-sm text-rose-800">
            {error}
          </p>
        )}

        {hasData && (
          <div className="space-y-3">
            <Button onClick={generateReview} disabled={isLoading} className="w-full gap-2 rounded-xl bg-teal-700 hover:bg-teal-800">
              {isLoading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : review ? (
                <RefreshCw className="h-4 w-4" />
              ) : (
                <MessageCircleHeart className="h-4 w-4" />
              )}
              {isLoading ? "Reflecting…" : review ? "Refresh reflection" : "Generate weekly reflection"}
            </Button>
            <p className="text-xs leading-5 text-slate-500">
              When you request this, recent mood check-ins and journal excerpts are sent to Google Gemini. This is a
              reflection aid, not a diagnosis.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
