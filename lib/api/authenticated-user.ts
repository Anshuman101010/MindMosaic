import type { NextRequest } from "next/server"
import { verifyToken } from "@/lib/auth"

export function getAuthenticatedUserId(request: NextRequest) {
  const authorization = request.headers.get("authorization")
  if (!authorization?.startsWith("Bearer ")) {
    return null
  }

  return verifyToken(authorization.slice("Bearer ".length))?.userId ?? null
}
