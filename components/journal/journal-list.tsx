"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Sparkles, Calendar, Eye, EyeOff } from "lucide-react"

interface JournalEntry {
  id: string
  title?: string
  content: string
  aiInsights?: string
  sentiment?: string
  createdAt: string
  updatedAt: string
}

interface JournalListProps {
  refreshTrigger?: number
}

export function JournalList({ refreshTrigger }: JournalListProps) {
  const [entries, setEntries] = useState<JournalEntry[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [expandedEntries, setExpandedEntries] = useState<Set<string>>(new Set())

  useEffect(() => {
    fetchEntries()
  }, [refreshTrigger])

  const fetchEntries = async () => {
    try {
      const token = localStorage.getItem("token")
      const response = await fetch("/api/journal", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      if (response.ok) {
        const data = await response.json()
        setEntries(data)
      }
    } catch (error) {
      console.error("Error fetching journal entries:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const toggleExpanded = (entryId: string) => {
    const newExpanded = new Set(expandedEntries)
    if (newExpanded.has(entryId)) {
      newExpanded.delete(entryId)
    } else {
      newExpanded.add(entryId)
    }
    setExpandedEntries(newExpanded)
  }

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment?.toLowerCase()) {
      case "positive":
        return "bg-green-100 text-green-800 border-green-200"
      case "negative":
        return "bg-red-100 text-red-800 border-red-200"
      default:
        return "bg-blue-100 text-blue-800 border-blue-200"
    }
  }

  const truncateText = (text: string, maxLength: number) => {
    if (text.length <= maxLength) return text
    return text.substring(0, maxLength) + "..."
  }

  if (isLoading) {
    return (
      <div className="space-y-4">
        {[...Array(3)].map((_, i) => (
          <Card key={i} className="animate-pulse">
            <CardHeader>
              <div className="h-4 bg-slate-200 rounded w-1/3"></div>
              <div className="h-3 bg-slate-200 rounded w-1/4"></div>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="h-3 bg-slate-200 rounded"></div>
                <div className="h-3 bg-slate-200 rounded w-5/6"></div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    )
  }

  if (entries.length === 0) {
    return (
      <Card>
        <CardContent className="text-center py-12">
          <div className="text-muted-foreground mb-4">
            <Calendar className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <p className="text-lg font-medium">No journal entries yet</p>
            <p className="text-sm">Start writing to track your thoughts and feelings</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-4">
      {entries.map((entry) => {
        const isExpanded = expandedEntries.has(entry.id)
        return (
          <Card key={entry.id} className="overflow-hidden rounded-2xl border-white/80 bg-white/85 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-cyan-900/[0.06]">
            <CardHeader className="px-5 py-5 sm:px-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="text-lg">{entry.title || "Untitled Entry"}</CardTitle>
                  <CardDescription className="flex items-center gap-2 mt-1">
                    <Calendar className="w-4 h-4" />
                    {new Date(entry.createdAt).toLocaleDateString("en-US", {
                      weekday: "long",
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                    {entry.sentiment && <Badge className={getSentimentColor(entry.sentiment)}>{entry.sentiment}</Badge>}
                  </CardDescription>
                </div>
                <Button variant="ghost" size="sm" onClick={() => toggleExpanded(entry.id)} className="gap-2">
                  {isExpanded ? (
                    <>
                      <EyeOff className="w-4 h-4" />
                      Collapse
                    </>
                  ) : (
                    <>
                      <Eye className="w-4 h-4" />
                      Expand
                    </>
                  )}
                </Button>
              </div>
            </CardHeader>
            <CardContent className="px-5 pb-5 sm:px-6 sm:pb-6">
              <div className="space-y-4">
                <div className="prose prose-sm max-w-none">
                  <p className="text-slate-700 leading-relaxed whitespace-pre-wrap">
                    {isExpanded ? entry.content : truncateText(entry.content, 200)}
                  </p>
                </div>

                {entry.aiInsights && isExpanded && (
                  <Card className="bg-gradient-to-r from-cyan-50 to-rose-50 border-cyan-200">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-base flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-cyan-600" />
                        AI Insights
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-slate-700 text-sm leading-relaxed">{entry.aiInsights}</p>
                    </CardContent>
                  </Card>
                )}
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
