import Link from "next/link"
import { ArrowLeft, HeartHandshake, LifeBuoy, ShieldCheck, Sparkles } from "lucide-react"
import { AiCompanion } from "@/components/support/ai-companion"

export default function SupportPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-teal-50 via-slate-50 to-rose-50">
      <header className="sticky top-0 z-30 border-b border-white/70 bg-white/75 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <Link href="/dashboard" className="inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-teal-800">
            <ArrowLeft className="h-4 w-4" />
            Dashboard
          </Link>
          <Link href="/" className="flex items-center gap-2 font-semibold text-slate-900">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-teal-700 text-white">
              <HeartHandshake className="h-4 w-4" />
            </span>
            MindMosaic
          </Link>
        </div>
      </header>

      <div className="pointer-events-none absolute -left-20 top-28 h-72 w-72 rounded-full bg-teal-200/30 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 top-[30rem] h-80 w-80 rounded-full bg-rose-200/30 blur-3xl" />

      <section className="relative mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
        <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-teal-200 bg-white/70 px-3 py-1 text-xs font-medium text-teal-800 shadow-sm">
              <Sparkles className="h-3.5 w-3.5" />
              AI-guided reflection
            </div>
            <h1 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
              A little space to untangle things.
            </h1>
            <p className="mt-3 max-w-xl text-sm leading-6 text-slate-600 sm:text-base">
              Share what is on your mind at your own pace. The companion can help you reflect and explore a small next step.
            </p>
          </div>
          <div className="flex items-start gap-2 rounded-2xl border border-slate-200/80 bg-white/70 p-3 text-xs leading-5 text-slate-600 shadow-sm sm:max-w-xs">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" />
            Your message and recent chat context are sent to Google Gemini to generate replies. This is not therapy, diagnosis, or emergency care.
          </div>
        </div>

        <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_280px]">
          <AiCompanion />
          <aside className="space-y-4">
            <div className="rounded-3xl border border-white/80 bg-white/75 p-5 shadow-lg shadow-slate-900/5 backdrop-blur">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-2xl bg-rose-50 text-rose-700">
                <LifeBuoy className="h-5 w-5" />
              </div>
              <h2 className="font-semibold text-slate-900">Need immediate support?</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                If you may hurt yourself or someone else, contact local emergency services or someone you trust now.
              </p>
              <a
                href="https://findahelpline.com/"
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-flex text-sm font-medium text-teal-800 underline decoration-teal-300 underline-offset-4 hover:text-teal-950"
              >
                Find a local crisis line
              </a>
            </div>
            <div className="rounded-3xl border border-teal-100 bg-teal-50/70 p-5 text-sm leading-6 text-teal-950">
              <p className="font-semibold">You are in control</p>
              <p className="mt-1 text-teal-900/80">
                The conversation is kept in this browser session and is not saved to your journal. Share only what you feel comfortable sending to Gemini.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </main>
  )
}
