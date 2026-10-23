"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { LoginForm } from "@/components/admin/login-form"

export default function AdminLoginPage() {
  const router = useRouter()

  useEffect(() => {
    const token = localStorage.getItem("adminToken")
    if (token) {
      router.push("/admin")
    }
  }, [router])

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />

      <main className="flex flex-1 items-center justify-center py-12 sm:py-16 px-4 bg-grid-pattern">
        <div className="w-full max-w-[480px]">
          <LoginForm />
        </div>
      </main>

      <Footer />
    </div>
  )
}

