"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { AlertCircle, CheckCircle2, Sparkles, Save, Loader2, ShieldCheck } from "lucide-react"

interface JournalEditorProps {
  onSave?: (entry: {
    title: string
    content: string
    aiInsights?: string
    sentiment?: string
  }) => void
}

export function JournalEditor({ onSave }: JournalEditorProps) {
  const [title, setTitle] = useState("")
  const [content, setContent] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [isGeneratingInsights, setIsGeneratingInsights] = useState(false)
  const [aiInsights, setAiInsights] = useState("")
  const [sentiment, setSentiment] = useState("")
  const [themes, setThemes] = useState<string[]>([])
  const [error, setError] = useState("")
  const [saved, setSaved] = useState(false)

  const generateInsights = async () => {
    if (!content.trim()) return

    setIsGeneratingInsights(true)
    setError("")
    setSaved(false)
    try {
      const token = localStorage.getItem("token")
      if (!token) {
        window.location.href = "/login"
        return
      }

      const response = await fetch("/api/journal/insights", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ content }),
      })

      const data = (await response.json()) as {
        insights?: string
        sentiment?: string
        themes?: string[]
        error?: string
      }
      if (!response.ok || !data.insights) {
        throw new Error(data.error || "Your reflection could not be generated. Please try again.")
      }

      setAiInsights(data.insights)
      setSentiment(data.sentiment || "")
      setThemes(data.themes || [])
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Your reflection could not be generated.")
    } finally {
      setIsGeneratingInsights(false)
    }
  }

  const handleSave = async () => {
    if (!content.trim()) return

    setIsLoading(true)
    setError("")
    setSaved(false)
    try {
      const token = localStorage.getItem("token")
      if (!token) {
        window.location.href = "/login"
        return
      }

      const response = await fetch("/api/journal", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title: title || "Untitled Entry",
          content,
          aiInsights,
          sentiment,
        }),
      })

      const result = (await response.json()) as { id?: string; error?: string }
      if (!response.ok) {
        throw new Error(result.error || "Your journal entry could not be saved.")
      }

      onSave?.({
        title: title || "Untitled Entry",
        content,
        aiInsights,
        sentiment,
      })
      setTitle("")
      setContent("")
      setAiInsights("")
      setSentiment("")
      setThemes([])
      setSaved(true)
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Your journal entry could not be saved.")
    } finally {
      setIsLoading(false)
    }
  }

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment.toLowerCase()) {
      case "positive":
        return "bg-green-100 text-green-800 border-green-200"
      case "negative":
        return "bg-red-100 text-red-800 border-red-200"
      default:
        return "bg-blue-100 text-blue-800 border-blue-200"
    }
  }

  return (
    <Card className="w-full max-w-4xl mx-auto">
      <CardHeader>
        <CardTitle className="text-2xl font-bold">Journal Entry</CardTitle>
        <CardDescription>
          Write freely, then ask Gemini for a gentle reflection. You choose when to share an entry for AI processing.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Title Input */}
        <div className="space-y-2">
          <Label htmlFor="title">Title (Optional)</Label>
          <Input
            id="title"
            placeholder="Give your entry a title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="text-lg"
          />
        </div>

        {/* Content Textarea */}
        <div className="space-y-2">
          <Label htmlFor="content">Your Thoughts</Label>
          <Textarea
            id="content"
            placeholder="How are you feeling today? What's on your mind? Write freely about your thoughts, experiences, or anything you'd like to reflect on..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="min-h-[300px] text-base leading-relaxed resize-none"
          />
          <div className="flex justify-between items-center text-sm text-muted-foreground">
            <span>{content.length} characters</span>
            <Button
              variant="outline"
              size="sm"
              onClick={generateInsights}
              disabled={!content.trim() || isGeneratingInsights || isLoading}
              className="gap-2 bg-transparent"
            >
              {isGeneratingInsights ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
              Generate AI Insights
            </Button>
          </div>
          <div className="flex items-start gap-2 rounded-xl border border-slate-200 bg-slate-50/80 px-3 py-2 text-xs leading-5 text-slate-600">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" />
            When you request a reflection, this entry is sent to Google Gemini. Avoid including details you do not want
            processed by the provider.
          </div>
        </div>

        {/* AI Insights */}
        {aiInsights && (
          <Card className="bg-gradient-to-r from-cyan-50 to-rose-50 border-cyan-200">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-cyan-600" />
                AI reflection
                {sentiment && <Badge className={getSentimentColor(sentiment)}>Tone: {sentiment}</Badge>}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-slate-700 leading-relaxed">{aiInsights}</p>
              {themes.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {themes.map((theme) => (
                    <Badge key={theme} variant="outline" className="border-teal-200 bg-white/70 text-teal-900">
                      {theme}
                    </Badge>
                  ))}
                </div>
              )}
              <p className="mt-4 text-xs leading-5 text-slate-500">
                This is a reflection aid, not a diagnosis or substitute for professional care.
              </p>
            </CardContent>
          </Card>
        )}

        {error && (
          <div role="alert" className="flex items-start gap-2 rounded-xl bg-rose-50 px-3 py-2 text-sm text-rose-800">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            {error}
          </div>
        )}
        {saved && (
          <div role="status" className="flex items-center gap-2 rounded-xl bg-emerald-50 px-3 py-2 text-sm text-emerald-800">
            <CheckCircle2 className="h-4 w-4" />
            Your entry is saved to your journal.
          </div>
        )}

        {/* Save Button */}
        <div className="flex justify-end gap-3">
          <Button
            variant="outline"
            disabled={isLoading || isGeneratingInsights}
            onClick={() => {
              setTitle("")
              setContent("")
              setAiInsights("")
              setSentiment("")
              setThemes([])
              setError("")
              setSaved(false)
            }}
          >
            Clear
          </Button>
          <Button
            onClick={handleSave}
            disabled={!content.trim() || isLoading || isGeneratingInsights}
            className="gap-2"
          >
            {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            Save Entry
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
