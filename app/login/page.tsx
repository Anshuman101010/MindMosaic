import { LoginForm } from "@/components/auth/login-form"
import Link from "next/link"

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 to-rose-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center">
          <Link href="/" className="text-2xl font-bold text-slate-800">
            MindMosaic
          </Link>
        </div>

        <LoginForm />

        <div className="text-center text-sm text-slate-600">
          Don't have an account?{" "}
          <Link href="/signup" className="text-cyan-600 hover:text-cyan-700 font-medium">
            Sign up
          </Link>
        </div>
      </div>
    </div>
  )
}
