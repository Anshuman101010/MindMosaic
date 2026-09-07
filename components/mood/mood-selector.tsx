"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"

const moodEmojis = [
  { value: 1, emoji: "😢", label: "Very Sad" },
  { value: 2, emoji: "😔", label: "Sad" },
  { value: 3, emoji: "😐", label: "Neutral" },
  { value: 4, emoji: "🙂", label: "Good" },
  { value: 5, emoji: "😊", label: "Happy" },
  { value: 6, emoji: "😄", label: "Very Happy" },
  { value: 7, emoji: "🤩", label: "Excited" },
  { value: 8, emoji: "😍", label: "Joyful" },
  { value: 9, emoji: "🥰", label: "Blissful" },
  { value: 10, emoji: "🤗", label: "Euphoric" },
]

interface MoodSelectorProps {
  onSave?: (moodData: {
    mood: number
    energy: number
    anxiety: number
    notes: string
  }) => void
}

export function MoodSelector({ onSave }: MoodSelectorProps) {
  const [selectedMood, setSelectedMood] = useState(5)
  const [energy, setEnergy] = useState([5])
  const [anxiety, setAnxiety] = useState([5])
  const [notes, setNotes] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const handleSave = async () => {
    setIsLoading(true)

    const moodData = {
      mood: selectedMood,
      energy: energy[0],
      anxiety: anxiety[0],
      notes,
    }

    try {
      const token = localStorage.getItem("token")
      const response = await fetch("/api/mood", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(moodData),
      })

      if (!response.ok) {
        throw new Error("Failed to save mood entry")
      }

      // Reset form
      setSelectedMood(5)
      setEnergy([5])
      setAnxiety([5])
      setNotes("")

      onSave?.(moodData)
    } catch (error) {
      console.error("Error saving mood:", error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="text-2xl font-bold text-center">How are you feeling today?</CardTitle>
        <CardDescription className="text-center">Take a moment to check in with yourself</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Mood Selection */}
        <div className="space-y-4">
          <Label className="text-lg font-medium">Overall Mood</Label>
          <div className="grid grid-cols-5 gap-2">
            {moodEmojis.map((mood) => (
              <button
                key={mood.value}
                onClick={() => setSelectedMood(mood.value)}
                className={`p-3 rounded-lg border-2 transition-all hover:scale-105 ${
                  selectedMood === mood.value
                    ? "border-primary bg-primary/10 shadow-md"
                    : "border-border hover:border-primary/50"
                }`}
              >
                <div className="text-2xl mb-1">{mood.emoji}</div>
                <div className="text-xs text-muted-foreground">{mood.label}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Energy Level */}
        <div className="space-y-3">
          <Label className="text-lg font-medium">Energy Level</Label>
          <div className="px-3">
            <Slider value={energy} onValueChange={setEnergy} max={10} min={1} step={1} className="w-full" />
            <div className="flex justify-between text-sm text-muted-foreground mt-1">
              <span>Low Energy</span>
              <span className="font-medium">{energy[0]}/10</span>
              <span>High Energy</span>
            </div>
          </div>
        </div>

        {/* Anxiety Level */}
        <div className="space-y-3">
          <Label className="text-lg font-medium">Anxiety Level</Label>
          <div className="px-3">
            <Slider value={anxiety} onValueChange={setAnxiety} max={10} min={1} step={1} className="w-full" />
            <div className="flex justify-between text-sm text-muted-foreground mt-1">
              <span>Calm</span>
              <span className="font-medium">{anxiety[0]}/10</span>
              <span>Anxious</span>
            </div>
          </div>
        </div>

        {/* Notes */}
        <div className="space-y-3">
          <Label htmlFor="notes" className="text-lg font-medium">
            Additional Notes (Optional)
          </Label>
          <Textarea
            id="notes"
            placeholder="What's on your mind? Any specific thoughts or events affecting your mood today?"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="min-h-[100px] resize-none"
          />
        </div>

        <Button onClick={handleSave} className="w-full bg-primary hover:bg-primary/90" disabled={isLoading}>
          {isLoading ? "Saving..." : "Save Mood Entry"}
        </Button>
      </CardContent>
    </Card>
  )
}
