"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { toast } from "sonner"
import { Loader2 } from "lucide-react"

export function LoginForm() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    password: "",
  })
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validate = () => {
    const newErrors: Record<string, string> = {}
    if (!formData.name || formData.name.length < 2) {
      newErrors.name = "Name must be at least 2 characters"
    }
    if (!formData.phone || formData.phone.length < 10) {
      newErrors.phone = "Phone must be at least 10 digits"
    }
    if (!formData.password) {
      newErrors.password = "Password is required"
    }
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return

    setIsLoading(true)
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })

      const data = await res.json()

      if (res.ok && data.ok) {
        // Store admin info in localStorage
        localStorage.setItem("adminName", formData.name)
        localStorage.setItem("adminPhone", formData.phone)
        localStorage.setItem("adminToken", data.token)
        toast.success("Login successful!")
        router.push("/admin")
      } else {
        toast.error(data.error || "Invalid credentials")
        if (data.remainingAttempts !== undefined) {
          toast.error(`${data.remainingAttempts} attempts remaining`)
        }
      }
    } catch {
      toast.error("An error occurred. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="studio-card w-full max-w-[480px] mx-auto p-5 sm:p-8 space-y-6">
      <div className="space-y-2 border-b border-border/80 pb-5">
        <div className="flex items-center gap-2">
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-primary">
            [ SECURE TELEMETRY CONSOLE ]
          </span>
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
        </div>
        <h2 className="font-heading text-2xl font-bold tracking-tight text-foreground">
          Operator Authentication
        </h2>
        <p className="font-sans text-xs text-muted-foreground">
          Authorized personnel only. Authenticate to manage verified job listings and applicant pipelines.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-1.5">
          <Label htmlFor="name" className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
            Operator Name
          </Label>
          <Input
            id="name"
            placeholder="e.g. John Doe"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="h-11 font-sans text-sm border-border bg-background focus-visible:ring-1 focus-visible:ring-primary"
          />
          {errors.name && <p className="font-mono text-xs text-destructive">{errors.name}</p>}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="phone" className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
            Contact Verification Phone
          </Label>
          <Input
            id="phone"
            type="tel"
            placeholder="10 digit phone number"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            className="h-11 font-sans text-sm border-border bg-background focus-visible:ring-1 focus-visible:ring-primary"
          />
          {errors.phone && <p className="font-mono text-xs text-destructive">{errors.phone}</p>}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="password" className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
            Security Access Passkey
          </Label>
          <Input
            id="password"
            type="password"
            placeholder="••••••••••••"
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            className="h-11 font-sans text-sm border-border bg-background focus-visible:ring-1 focus-visible:ring-primary"
          />
          {errors.password && <p className="font-mono text-xs text-destructive">{errors.password}</p>}
        </div>

        <Button 
          type="submit" 
          className="w-full h-11 font-mono text-xs uppercase tracking-wider bg-primary text-white hover:bg-primary/95 shadow-sm border-0 mt-2" 
          disabled={isLoading}
        >
          {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          Authenticate Session
        </Button>
      </form>
    </div>
  )
}

