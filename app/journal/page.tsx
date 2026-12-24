"use client"

import { useState } from "react"
import { JournalEditor } from "@/components/journal/journal-editor"
import { JournalList } from "@/components/journal/journal-list"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ArrowLeft, BookOpen, Brain, CalendarDays, Heart, List, Sparkles } from "lucide-react"
import Link from "next/link"

export default function JournalPage() {
  const [refreshTrigger, setRefreshTrigger] = useState(0)

  const handleEntrySaved = () => {
    setRefreshTrigger((prev) => prev + 1)
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-[linear-gradient(135deg,#f0fbfc_0%,#f8f6ff_48%,#fff5f4_100%)]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="animate-float absolute -right-24 top-32 h-72 w-72 rounded-full bg-cyan-200/30 blur-3xl" />
        <div className="animate-float absolute -left-28 top-[34rem] h-80 w-80 rounded-full bg-rose-200/25 blur-3xl [animation-delay:1.5s]" />
      </div>

      <header className="sticky top-0 z-50 border-b border-white/70 bg-white/75 backdrop-blur-xl">
        <div className="container mx-auto flex items-center justify-between px-4 py-3.5">
          <div className="flex items-center gap-3 sm:gap-5">
            <Link href="/dashboard" aria-label="Back to dashboard">
              <Button variant="ghost" size="sm" className="rounded-full text-slate-600 hover:bg-cyan-50 hover:text-cyan-900">
                <ArrowLeft className="mr-1.5 h-4 w-4" />
                <span className="hidden sm:inline">Dashboard</span>
              </Button>
            </Link>
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 to-teal-600 shadow-md shadow-cyan-900/15">
                <Brain className="h-5 w-5 text-white" />
              </div>
              <span className="text-lg font-semibold tracking-tight text-slate-800">MindMosaic</span>
            </div>
          </div>
          <div className="hidden items-center gap-2 rounded-full border border-cyan-100 bg-cyan-50/80 px-3 py-1.5 text-sm font-medium text-cyan-800 sm:flex">
            <Sparkles className="h-4 w-4" />
            A mindful moment, just for you
          </div>
        </div>
      </header>

      <main className="relative container mx-auto px-4 pb-16 pt-8 sm:pt-12">
        <section className="animate-fade-up mx-auto mb-9 max-w-4xl">
          <div className="relative overflow-hidden rounded-[2rem] border border-white/80 bg-white/75 px-6 py-8 shadow-xl shadow-cyan-900/[0.06] backdrop-blur-sm sm:px-10 sm:py-10">
            <div aria-hidden="true" className="absolute -right-12 -top-16 h-48 w-48 rounded-full bg-gradient-to-br from-cyan-200/70 to-violet-200/40 blur-2xl" />
            <div className="relative flex flex-col justify-between gap-7 sm:flex-row sm:items-end">
              <div className="max-w-xl">
                <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-rose-100 bg-rose-50/80 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-rose-700">
                  <Heart className="h-3.5 w-3.5" />
                  Your personal journal
                </div>
                <h1 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
                  Make space for <span className="bg-gradient-to-r from-cyan-700 to-violet-600 bg-clip-text text-transparent">your thoughts.</span>
                </h1>
                <p className="mt-3 max-w-lg text-sm leading-6 text-slate-600 sm:text-base">
                  A gentle place to pause, reflect, and notice how far you&apos;ve come. Start wherever you are.
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-3 rounded-2xl border border-slate-100 bg-white/80 px-4 py-3 shadow-sm">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-50 to-violet-50 text-cyan-700">
                  <CalendarDays className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-500">A fresh page</p>
                  <p className="text-sm font-semibold text-slate-800">
                    {new Date().toLocaleDateString("en-US", {
                      weekday: "long",
                      month: "short",
                      day: "numeric",
                      timeZone: "UTC",
                    })}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Tabs defaultValue="write" className="mx-auto w-full max-w-5xl">
          <TabsList className="mx-auto mb-8 grid h-auto w-full max-w-sm grid-cols-2 rounded-2xl border border-white/80 bg-white/70 p-1.5 shadow-lg shadow-slate-900/[0.04] backdrop-blur">
            <TabsTrigger value="write" className="gap-2 rounded-xl py-2.5 text-sm data-[state=active]:bg-gradient-to-r data-[state=active]:from-cyan-600 data-[state=active]:to-teal-600 data-[state=active]:text-white data-[state=active]:shadow-md">
              <BookOpen className="h-4 w-4" />
              Write
            </TabsTrigger>
            <TabsTrigger value="entries" className="gap-2 rounded-xl py-2.5 text-sm data-[state=active]:bg-gradient-to-r data-[state=active]:from-cyan-600 data-[state=active]:to-teal-600 data-[state=active]:text-white data-[state=active]:shadow-md">
              <List className="h-4 w-4" />
              My Entries
            </TabsTrigger>
          </TabsList>

          <TabsContent value="write" className="animate-fade-up space-y-6">
            <JournalEditor onSave={handleEntrySaved} />
          </TabsContent>

          <TabsContent value="entries" className="animate-fade-up space-y-6">
            <div className="mx-auto max-w-4xl">
              <div className="mb-6">
                <h2 className="mb-2 text-2xl font-semibold tracking-tight text-slate-900">Your journal entries</h2>
                <p className="text-slate-600">
                  Reflect on your past thoughts and discover patterns in your mental health journey.
                </p>
              </div>
              <JournalList refreshTrigger={refreshTrigger} />
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
