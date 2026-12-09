import { SignJWT, jwtVerify } from "jose"

const JWT_SECRET = new TextEncoder().encode(process.env.JWT_SECRET || "referly-secret-key-change-in-production")
const ADMIN_PASSWORD =  process.env.ADMIN_PASSWORD

export async function verifyPassword(password: string): Promise<boolean> {
  return password === ADMIN_PASSWORD
}

export async function createToken(payload: { name: string; phone: string }): Promise<string> {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("180d")
    .sign(JWT_SECRET)
}

export async function verifyToken(token: string): Promise<{ name: string; phone: string } | null> {
  try {
    const { payload } = await jwtVerify(token, JWT_SECRET)
    return payload as { name: string; phone: string }
  } catch {
    return null
  }
}

// Rate limiting store (in-memory for simplicity)
const loginAttempts = new Map<string, { count: number; resetAt: number }>()

export function checkRateLimit(ip: string): { allowed: boolean; remainingAttempts: number } {
  const now = Date.now()
  const hourInMs = 60 * 60 * 1000
  const maxAttempts = 5

  const attempt = loginAttempts.get(ip)

  if (!attempt || now > attempt.resetAt) {
    loginAttempts.set(ip, { count: 1, resetAt: now + hourInMs })
    return { allowed: true, remainingAttempts: maxAttempts - 1 }
  }

  if (attempt.count >= maxAttempts) {
    return { allowed: false, remainingAttempts: 0 }
  }

  attempt.count++
  return { allowed: true, remainingAttempts: maxAttempts - attempt.count }
}

export function resetRateLimit(ip: string): void {
  loginAttempts.delete(ip)
}
