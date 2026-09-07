"use client"

import { useEffect, useState } from "react"
import { MoodChart } from "@/components/dashboard/mood-chart"
import { InsightsPanel } from "@/components/dashboard/insights-panel"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Brain, Heart, BookOpen, Plus, UserIcon, LogOut } from "lucide-react"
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
    fetchUserData()
  }, [])

  const fetchUserData = async () => {
    try {
      const token = localStorage.getItem("token")
      if (!token) {
        window.location.href = "/login"
        return
      }

      // Fetch user info, mood entries, and journal entries
      const [userRes, moodRes, journalRes] = await Promise.all([
        fetch("/api/user", { headers: { Authorization: `Bearer ${token}` } }),
        fetch("/api/mood", { headers: { Authorization: `Bearer ${token}` } }),
        fetch("/api/journal", { headers: { Authorization: `Bearer ${token}` } }),
      ])

      if (userRes.ok) {
        const userData = await userRes.json()
        setUserData(userData)
      }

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
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 to-rose-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-slate-200 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Brain className="w-5 h-5 text-primary-foreground" />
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
          <h1 className="text-3xl font-bold mb-2">
            {getGreeting()}, {userData?.name?.split(" ")[0] || "there"}!
          </h1>
          <p className="text-muted-foreground">
            Welcome to your mental health dashboard. Track your progress and gain insights into your wellbeing.
          </p>
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-2 gap-4 mb-8">
          <Link href="/mood">
            <Card className="hover:shadow-md transition-shadow cursor-pointer">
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
            <Card className="hover:shadow-md transition-shadow cursor-pointer">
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
            <InsightsPanel moodEntries={moodEntries} journalEntries={journalEntries} />
          </div>
        </div>
      </div>
    </div>
  )
}
