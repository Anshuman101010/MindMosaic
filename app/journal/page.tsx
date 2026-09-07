"use client"

import { useState } from "react"
import { JournalEditor } from "@/components/journal/journal-editor"
import { JournalList } from "@/components/journal/journal-list"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Brain, ArrowLeft, BookOpen, List } from "lucide-react"
import Link from "next/link"

export default function JournalPage() {
  const [refreshTrigger, setRefreshTrigger] = useState(0)

  const handleEntrySaved = () => {
    setRefreshTrigger((prev) => prev + 1)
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
          <div className="text-sm text-muted-foreground">AI-Enhanced Journaling</div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <Tabs defaultValue="write" className="w-full">
          <TabsList className="grid w-full grid-cols-2 max-w-md mx-auto mb-8">
            <TabsTrigger value="write" className="gap-2">
              <BookOpen className="w-4 h-4" />
              Write
            </TabsTrigger>
            <TabsTrigger value="entries" className="gap-2">
              <List className="w-4 h-4" />
              My Entries
            </TabsTrigger>
          </TabsList>

          <TabsContent value="write" className="space-y-6">
            <JournalEditor onSave={handleEntrySaved} />
          </TabsContent>

          <TabsContent value="entries" className="space-y-6">
            <div className="max-w-4xl mx-auto">
              <div className="mb-6">
                <h2 className="text-2xl font-bold mb-2">Your Journal Entries</h2>
                <p className="text-muted-foreground">
                  Reflect on your past thoughts and discover patterns in your mental health journey.
                </p>
              </div>
              <JournalList refreshTrigger={refreshTrigger} />
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
