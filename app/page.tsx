import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Brain, Heart, BookOpen, BarChart3, ShieldCheck, Sparkles, MessageCircleHeart } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Brain className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-semibold text-foreground">MindMosaic</span>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <Link href="#features" className="text-muted-foreground hover:text-foreground transition-colors">
              Features
            </Link>
            <Link href="#how-it-works" className="text-muted-foreground hover:text-foreground transition-colors">
              How It Works
            </Link>
            <Link href="#companion" className="text-muted-foreground hover:text-foreground transition-colors">
              AI Companion
            </Link>
          </nav>
          <div className="flex items-center gap-3">
            <Link href="/login">
              <Button variant="ghost" size="sm">
                Sign In
              </Button>
            </Link>
            <Link href="/signup">
              <Button size="sm">Get Started</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative isolate overflow-hidden px-4 py-24 sm:py-32">
        <div className="pointer-events-none absolute -left-24 top-8 -z-10 h-80 w-80 animate-float rounded-full bg-teal-200/50 blur-3xl" />
        <div className="pointer-events-none absolute -right-20 top-28 -z-10 h-96 w-96 animate-float rounded-full bg-rose-200/40 blur-3xl [animation-delay:1.5s]" />
        <div className="container mx-auto max-w-5xl text-center">
          <Badge variant="secondary" className="mb-6 animate-fade-up border border-teal-100 bg-white/70 px-4 py-2 text-teal-900 shadow-sm">
            <Sparkles className="mr-2 h-4 w-4" />
            A thoughtful AI companion, on your terms
          </Badge>
          <h1 className="animate-fade-up text-balance text-5xl font-semibold tracking-tight text-slate-950 sm:text-6xl lg:text-7xl">
            Make room for <span className="bg-gradient-to-r from-teal-700 via-cyan-700 to-rose-600 bg-clip-text text-transparent">how you feel.</span>
          </h1>
          <p className="mx-auto mb-9 mt-6 max-w-2xl animate-fade-up text-pretty text-lg leading-8 text-slate-600 [animation-delay:120ms] sm:text-xl">
            Check in with your mood, write without judgment, and use Gemini-powered reflections to notice patterns and
            explore a gentle next step.
          </p>
          <div className="flex animate-fade-up flex-col justify-center gap-3 [animation-delay:220ms] sm:flex-row">
            <Link href="/signup">
              <Button size="lg" className="h-12 rounded-xl bg-teal-700 px-7 text-base shadow-lg shadow-teal-900/15 hover:bg-teal-800">
                Begin a check-in
              </Button>
            </Link>
            <Link href="#how-it-works">
              <Button variant="outline" size="lg" className="h-12 rounded-xl border-slate-300 bg-white/70 px-7 text-base">
                See how it works
              </Button>
            </Link>
          </div>
          <div className="mx-auto mt-12 grid max-w-3xl gap-3 text-left sm:grid-cols-3">
            {[
              { label: "Check in", detail: "Track mood, energy, and calm", icon: Heart },
              { label: "Reflect", detail: "Get gentle AI-generated prompts", icon: Sparkles },
              { label: "Choose", detail: "Keep what helps; skip what doesn't", icon: ShieldCheck },
            ].map((item, index) => (
              <div
                key={item.label}
                className="animate-fade-up rounded-2xl border border-white/80 bg-white/65 p-4 shadow-sm backdrop-blur transition duration-300 hover:-translate-y-1 hover:shadow-md"
                style={{ animationDelay: `${300 + index * 90}ms` }}
              >
                <item.icon className="mb-3 h-5 w-5 text-teal-700" />
                <p className="font-semibold text-slate-900">{item.label}</p>
                <p className="mt-1 text-sm text-slate-500">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Everything You Need for Mental Wellness</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Comprehensive tools designed to support your mental health journey with privacy and care.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            <Card className="border-white/80 bg-white/80 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Heart className="w-6 h-6 text-primary" />
                </div>
                <CardTitle>Daily Mood Tracking</CardTitle>
                <CardDescription>
                  A quick daily check-in for mood, energy, and anxiety, with room for context.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-white/80 bg-white/80 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
              <CardHeader>
                <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-4">
                  <BookOpen className="w-6 h-6 text-secondary" />
                </div>
                <CardTitle>AI-Enhanced Journaling</CardTitle>
                <CardDescription>
                  Write privately, then request a Gemini-generated reflection and themes when you choose.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-white/80 bg-white/80 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
              <CardHeader>
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                  <BarChart3 className="w-6 h-6 text-accent" />
                </div>
                <CardTitle>Personalized Analytics</CardTitle>
                <CardDescription>
                  See your self-reported mood and energy trends over time without clinical labels.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card id="companion" className="border-white/80 bg-white/80 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Brain className="w-6 h-6 text-primary" />
                </div>
                <CardTitle>Weekly AI Reflection</CardTitle>
                <CardDescription>
                  Request a short summary of recent patterns, a reflection question, and one optional small experiment.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-white/80 bg-white/80 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
              <CardHeader>
                <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-4">
                  <ShieldCheck className="w-6 h-6 text-secondary" />
                </div>
                <CardTitle>Privacy First</CardTitle>
                <CardDescription>
                  Chat is not saved to your journal. Journal and mood data are sent to Gemini only when you request AI help.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-white/80 bg-white/80 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
              <CardHeader>
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                  <MessageCircleHeart className="w-6 h-6 text-accent" />
                </div>
                <CardTitle>Supportive Conversation</CardTitle>
                <CardDescription>
                  Talk through a moment, try a grounding exercise, or find words for what is on your mind.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Simple Steps to Better Mental Health</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Small, flexible practices can make reflection feel more approachable.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-primary-foreground">1</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">Track Your Mood</h3>
              <p className="text-muted-foreground">
                Add a quick mood and energy check-in. Your scores are personal reflections, not clinical measurements.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-secondary-foreground">2</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">Journal Your Thoughts</h3>
              <p className="text-muted-foreground">
                Write in your own words. Request an AI reflection only when you want one.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-accent-foreground">3</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">Gain Insights</h3>
              <p className="text-muted-foreground">
                Explore possible patterns and choose a small next step that feels right for you.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4 py-20">
        <div className="container mx-auto text-center max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-6">Start with one honest moment.</h2>
          <p className="text-xl text-muted-foreground mb-8">
            No streaks to keep and no perfect answers. Just a calm place to check in, reflect, and begin again.
          </p>
          <Link href="/signup">
            <Button size="lg" className="rounded-xl bg-teal-700 px-8 text-lg hover:bg-teal-800">
              Create your space
            </Button>
          </Link>
          <p className="mt-4 text-sm text-muted-foreground">MindMosaic supports reflection; it does not provide therapy or crisis care.</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12 px-4">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center gap-2 mb-4 md:mb-0">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Brain className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-semibold">MindMosaic</span>
            </div>
            <div className="flex gap-6 text-sm text-muted-foreground">
              <Link href="/privacy" className="hover:text-foreground transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-foreground transition-colors">
                Terms of Service
              </Link>
              <Link href="/support" className="hover:text-foreground transition-colors">
                Support
              </Link>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-border text-center text-sm text-muted-foreground">
            © 2026 MindMosaic. Built with care for your wellbeing journey.
          </div>
        </div>
      </footer>
    </div>
  )
}
