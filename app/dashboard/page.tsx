"use client"

import { useEffect, useState } from "react"
import { MoodChart } from "@/components/dashboard/mood-chart"
import { InsightsPanel } from "@/components/dashboard/insights-panel"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Brain, Heart, BookOpen, Plus, UserIcon, LogOut, MessageCircleHeart, Sparkles } from "lucide-react"
import Link from "next/link"

interface MoodEntry {
  id: string
  mood: number
  energy: number
  anxiety: number
  createdAt: string
}

interface JournalEntry {
  id: string
  title?: string
  sentiment?: string
  createdAt: string
}

interface UserData {
  id: string
  name?: string
  email: string
}

export default function DashboardPage() {
  const [userData, setUserData] = useState<UserData | null>(null)
  const [moodEntries, setMoodEntries] = useState<MoodEntry[]>([])
  const [journalEntries, setJournalEntries] = useState<JournalEntry[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const handlePageShow = (event: PageTransitionEvent) => {
      if (event.persisted) {
        setIsLoading(true)
        fetchUserData()
      }
    }

    window.addEventListener("pageshow", handlePageShow)
    fetchUserData()

    return () => {
      window.removeEventListener("pageshow", handlePageShow)
    }
  }, [])

  const fetchUserData = async () => {
    try {
      const token = localStorage.getItem("token")
      if (!token) {
        window.location.replace("/login")
        return
      }

      // Fetch user info, mood entries, and journal entries
      const userRes = await fetch("/api/user", {
        headers: { Authorization: `Bearer ${token}` },
      })

      if (userRes.status === 401) {
        localStorage.removeItem("token")
        window.location.replace("/login")
        return
      }

      if (!userRes.ok) {
        throw new Error("Unable to verify your session")
      }

      const [userData, moodRes, journalRes] = await Promise.all([
        userRes.json(),
        fetch("/api/mood", { headers: { Authorization: `Bearer ${token}` } }),
        fetch("/api/journal", { headers: { Authorization: `Bearer ${token}` } }),
      ])

      setUserData(userData)

      if (moodRes.ok) {
        const moodData = await moodRes.json()
        setMoodEntries(moodData)
      }

      if (journalRes.ok) {
        const journalData = await journalRes.json()
        setJournalEntries(journalData)
      }
    } catch (error) {
      console.error("Error fetching user data:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem("token")
    window.location.href = "/"
  }

  const getGreeting = () => {
    const hour = new Date().getHours()
    if (hour < 12) return "Good morning"
    if (hour < 18) return "Good afternoon"
    return "Good evening"
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-cyan-50 to-rose-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center mx-auto mb-4">
            <Brain className="w-5 h-5 text-primary-foreground animate-pulse" />
          </div>
          <p className="text-muted-foreground">Loading your dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-teal-50 via-slate-50 to-rose-50">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-white/70 bg-white/75 backdrop-blur-xl">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-700 text-white shadow-sm shadow-teal-900/20">
              <Brain className="h-5 w-5" />
            </div>
            <span className="text-xl font-semibold">MindMosaic</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <UserIcon className="w-4 h-4" />
              {userData?.name || userData?.email}
            </div>
            <Button variant="ghost" size="sm" onClick={handleLogout}>
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-teal-200 bg-white/70 px-3 py-1 text-xs font-medium text-teal-800 shadow-sm">
            <Sparkles className="h-3.5 w-3.5" />
            Your personal wellbeing space
          </div>
          <h1 className="mb-2 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
            {getGreeting()}, {userData?.name?.split(" ")[0] || "there"}!
          </h1>
          <p className="max-w-2xl text-slate-600">
            Make space for a check-in, notice what matters, and choose one gentle next step.
          </p>
        </div>

        {/* Quick Actions */}
        <div className="mb-8 grid gap-4 md:grid-cols-3">
          <Link href="/mood">
            <Card className="h-full cursor-pointer border-white/80 bg-white/80 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Heart className="w-5 h-5 text-primary" />
                  Track Your Mood
                </CardTitle>
                <CardDescription>Log how you're feeling today</CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="w-full gap-2">
                  <Plus className="w-4 h-4" />
                  Add Mood Entry
                </Button>
              </CardContent>
            </Card>
          </Link>

          <Link href="/journal">
            <Card className="h-full cursor-pointer border-white/80 bg-white/80 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <BookOpen className="w-5 h-5 text-secondary" />
                  Write in Journal
                </CardTitle>
                <CardDescription>Reflect on your thoughts and feelings</CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="outline" className="w-full gap-2 bg-transparent">
                  <Plus className="w-4 h-4" />
                  New Journal Entry
                </Button>
              </CardContent>
            </Card>
          </Link>

          <Link href="/support">
            <Card className="h-full cursor-pointer border-teal-100 bg-gradient-to-br from-white to-teal-50/80 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <MessageCircleHeart className="h-5 w-5 text-teal-700" />
                  Talk it through
                </CardTitle>
                <CardDescription>Reflect with your AI wellbeing companion</CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="w-full gap-2 rounded-xl bg-teal-700 hover:bg-teal-800">
                  <Sparkles className="h-4 w-4" />
                  Open companion
                </Button>
              </CardContent>
            </Card>
          </Link>
        </div>

        {/* Main Dashboard Content */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Charts and Analytics */}
          <div className="lg:col-span-2 space-y-6">
            <MoodChart entries={moodEntries} />

            {/* Stats Cards */}
            <div className="grid md:grid-cols-3 gap-4">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Total Mood Entries</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{moodEntries.length}</div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Journal Entries</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{journalEntries.length}</div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Days Tracked</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    {new Set(moodEntries.map((entry) => new Date(entry.createdAt).toDateString())).size}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Insights Sidebar */}
          <div>
            <InsightsPanel hasData={moodEntries.length > 0 || journalEntries.length > 0} />
          </div>
        </div>
      </div>
    </div>
  )
}
