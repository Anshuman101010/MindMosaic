"use client"

import { FormEvent, KeyboardEvent, useEffect, useRef, useState } from "react"
import { ArrowUp, Bot, Loader2, RotateCcw, Sparkles, UserRound } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"

type Message = {
  role: "user" | "assistant"
  text: string
}

const starters = [
  "I feel overwhelmed and don't know where to start",
  "Help me reflect on something that happened today",
  "Can you guide me through a grounding exercise?",
]

export function AiCompanion() {
  const [messages, setMessages] = useState<Message[]>([])
  const [draft, setDraft] = useState("")
  const [isSending, setIsSending] = useState(false)
  const [error, setError] = useState("")
  const endOfMessagesRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    endOfMessagesRef.current?.scrollIntoView({ behavior: "smooth", block: "end" })
  }, [messages, isSending])

  const sendMessage = async (value: string) => {
    const text = value.trim()
    if (!text || isSending) return

    const token = localStorage.getItem("token")
    if (!token) {
      window.location.href = "/login"
      return
    }

    const recentMessages = messages.slice(-10)
    const historyMessages = recentMessages[0]?.role === "assistant" ? recentMessages.slice(1) : recentMessages
    const history = historyMessages.map(({ role, text: messageText }) => ({ role, text: messageText }))
    const nextMessages = [...messages, { role: "user" as const, text }]
    setMessages(nextMessages)
    setDraft("")
    setError("")
    setIsSending(true)

    try {
      const response = await fetch("/api/ai/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ message: text, history }),
      })
      const result = (await response.json()) as { reply?: string; error?: string }
      if (!response.ok || !result.reply) {
        throw new Error(result.error || "The companion could not respond. Please try again.")
      }

      const reply = result.reply
      setMessages((current) => [...current, { role: "assistant", text: reply }])
    } catch (sendError) {
      setMessages(messages)
      setDraft(text)
      setError(sendError instanceof Error ? sendError.message : "The companion could not respond. Please try again.")
    } finally {
      setIsSending(false)
    }
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    void sendMessage(draft)
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault()
      void sendMessage(draft)
    }
  }

  return (
    <Card className="overflow-hidden border-white/70 bg-white/90 shadow-xl shadow-slate-900/5 backdrop-blur">
      <CardContent className="p-0">
        <div className="flex h-[min(68vh,680px)] min-h-[440px] flex-col">
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-500 to-cyan-600 text-white shadow-md shadow-teal-600/20">
                <Bot className="h-5 w-5" />
              </div>
              <div>
                <p className="font-semibold text-slate-900">MindMosaic companion</p>
                <p className="text-xs text-slate-500">A reflective space, powered by Gemini</p>
              </div>
            </div>
            {messages.length > 0 && (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="gap-2 text-slate-500"
                onClick={() => {
                  setMessages([])
                  setError("")
                }}
                disabled={isSending}
              >
                <RotateCcw className="h-4 w-4" />
                <span className="hidden sm:inline">New conversation</span>
              </Button>
            )}
          </div>

          <div className="flex-1 space-y-5 overflow-y-auto px-4 py-6 sm:px-6" aria-live="polite">
            {messages.length === 0 ? (
              <div className="mx-auto flex h-full max-w-xl flex-col justify-center">
                <div className="mb-6 text-center">
                  <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-3xl bg-teal-50 text-teal-700">
                    <Sparkles className="h-7 w-7" />
                  </div>
                  <h2 className="text-xl font-semibold text-slate-900">What would feel helpful right now?</h2>
                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    You can talk things through, pause for a grounding exercise, or simply put a feeling into words.
                  </p>
                </div>
                <div className="grid gap-2">
                  {starters.map((starter) => (
                    <button
                      key={starter}
                      type="button"
                      onClick={() => setDraft(starter)}
                      className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-left text-sm text-slate-600 transition hover:border-teal-300 hover:bg-teal-50/70 hover:text-teal-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
                    >
                      {starter}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              messages.map((message, index) => (
                <div
                  key={`${message.role}-${index}`}
                  className={`flex gap-3 ${message.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  {message.role === "assistant" && (
                    <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-teal-100 text-teal-800">
                      <Bot className="h-4 w-4" />
                    </div>
                  )}
                  <div
                    className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-3 text-sm leading-6 ${
                      message.role === "user"
                        ? "rounded-br-md bg-slate-900 text-white"
                        : "rounded-bl-md border border-teal-100 bg-teal-50/80 text-slate-700"
                    }`}
                  >
                    {message.text}
                  </div>
                  {message.role === "user" && (
                    <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-600">
                      <UserRound className="h-4 w-4" />
                    </div>
                  )}
                </div>
              ))
            )}

            {isSending && (
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-teal-100 text-teal-800">
                  <Bot className="h-4 w-4" />
                </div>
                <div className="flex items-center gap-2 rounded-2xl rounded-bl-md border border-teal-100 bg-teal-50/80 px-4 py-3 text-sm text-slate-500">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Taking a moment to reflect…
                </div>
              </div>
            )}
            <div ref={endOfMessagesRef} />
          </div>

          <div className="border-t border-slate-100 bg-white/80 p-4 sm:px-6">
            {error && (
              <p role="alert" className="mb-3 rounded-xl bg-rose-50 px-3 py-2 text-sm text-rose-800">
                {error}
              </p>
            )}
            <form onSubmit={handleSubmit} className="flex items-end gap-3">
              <Textarea
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Share whatever feels comfortable…"
                aria-label="Message the AI companion"
                maxLength={2000}
                className="max-h-36 min-h-12 resize-y rounded-2xl border-slate-200 bg-white py-3"
                disabled={isSending}
              />
              <Button
                type="submit"
                size="icon"
                aria-label="Send message"
                disabled={!draft.trim() || isSending}
                className="h-12 w-12 shrink-0 rounded-2xl bg-teal-700 hover:bg-teal-800"
              >
                {isSending ? <Loader2 className="h-5 w-5 animate-spin" /> : <ArrowUp className="h-5 w-5" />}
              </Button>
            </form>
            <p className="mt-2 text-center text-xs text-slate-400">
              Enter to send · Shift + Enter for a new line · Avoid sharing identifying details
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
