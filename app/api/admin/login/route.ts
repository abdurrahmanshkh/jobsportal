import { type NextRequest, NextResponse } from "next/server"
import { verifyPassword, createToken, checkRateLimit, resetRateLimit } from "@/lib/auth"
import { loginSchema } from "@/lib/validations"

export async function POST(request: NextRequest) {
  try {
    const ip = request.headers.get("x-forwarded-for") || "unknown"

    // Rate limiting
    const rateCheck = checkRateLimit(ip)
    if (!rateCheck.allowed) {
      return NextResponse.json(
        { error: "Too many login attempts. Please try again later.", remainingAttempts: 0 },
        { status: 429 },
      )
    }

    const body = await request.json()

    // Validate input
    const validation = loginSchema.safeParse(body)
    if (!validation.success) {
      return NextResponse.json(
        { error: validation.error.errors[0].message, remainingAttempts: rateCheck.remainingAttempts },
        { status: 400 },
      )
    }

    const { name, phone, password } = validation.data

    // Verify password
    const isValid = await verifyPassword(password)
    if (!isValid) {
      return NextResponse.json(
        { error: "Invalid password", remainingAttempts: rateCheck.remainingAttempts },
        { status: 401 },
      )
    }

    // Reset rate limit on successful login
    resetRateLimit(ip)

    // Create JWT token
    const token = await createToken({ name, phone })

    return NextResponse.json({
      ok: true,
      token,
      name,
      phone,
    })
  } catch (error) {
    console.error("Login error:", error)
    return NextResponse.json({ error: "An error occurred during login" }, { status: 500 })
  }
}
