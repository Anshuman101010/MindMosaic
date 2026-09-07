"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Sparkles, Save, Loader2 } from "lucide-react"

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

  const generateInsights = async () => {
    if (!content.trim()) return

    setIsGeneratingInsights(true)
    try {
      const token = localStorage.getItem("token")
      const response = await fetch("/api/journal/insights", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ content }),
      })

      if (response.ok) {
        const data = await response.json()
        setAiInsights(data.insights)
        setSentiment(data.sentiment)
      }
    } catch (error) {
      console.error("Error generating insights:", error)
    } finally {
      setIsGeneratingInsights(false)
    }
  }

  const handleSave = async () => {
    if (!content.trim()) return

    setIsLoading(true)
    try {
      const token = localStorage.getItem("token")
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

      if (response.ok) {
        const entry = await response.json()
        onSave?.(entry)

        // Reset form
        setTitle("")
        setContent("")
        setAiInsights("")
        setSentiment("")
      }
    } catch (error) {
      console.error("Error saving journal entry:", error)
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
          Write about your thoughts, feelings, and experiences. Our AI will help you gain insights.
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
              disabled={!content.trim() || isGeneratingInsights}
              className="gap-2 bg-transparent"
            >
              {isGeneratingInsights ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
              Generate AI Insights
            </Button>
          </div>
        </div>

        {/* AI Insights */}
        {aiInsights && (
          <Card className="bg-gradient-to-r from-cyan-50 to-rose-50 border-cyan-200">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-cyan-600" />
                AI Insights
                {sentiment && <Badge className={getSentimentColor(sentiment)}>{sentiment}</Badge>}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-slate-700 leading-relaxed">{aiInsights}</p>
            </CardContent>
          </Card>
        )}

        {/* Save Button */}
        <div className="flex justify-end gap-3">
          <Button
            variant="outline"
            onClick={() => {
              setTitle("")
              setContent("")
              setAiInsights("")
              setSentiment("")
            }}
          >
            Clear
          </Button>
          <Button onClick={handleSave} disabled={!content.trim() || isLoading} className="gap-2">
            {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            Save Entry
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
