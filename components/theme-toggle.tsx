"use client"

import { useEffect, useState } from "react"
import { useTheme } from "next-themes"
import { Sun, Moon, Monitor } from "lucide-react"
import { Button } from "@/components/ui/button"

export function ThemeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <Button
        variant="outline"
        size="icon"
        className={`h-9 w-9 rounded-lg border-border bg-card text-muted-foreground ${className || ""}`}
        aria-label="Toggle theme"
        disabled
      >
        <Sun className="h-4 w-4 opacity-50" />
      </Button>
    )
  }

  const isDark = resolvedTheme === "dark"

  const toggleTheme = () => {
    setTheme(isDark ? "light" : "dark")
  }

  return (
    <Button
      variant="outline"
      size="icon"
      onClick={toggleTheme}
      className={`relative h-9 w-9 rounded-lg border-border bg-card hover:bg-muted hover:border-primary/40 text-foreground transition-all duration-200 shadow-2xs ${className || ""}`}
      title={isDark ? "Switch to light theme" : "Switch to dark theme"}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
    >
      <Sun className="h-4 w-4 rotate-0 scale-100 transition-all duration-300 dark:-rotate-90 dark:scale-0 text-amber-500" />
      <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all duration-300 dark:rotate-0 dark:scale-100 text-sky-400" />
      <span className="sr-only">Toggle theme</span>
    </Button>
  )
}

export function ThemeSegmentedToggle({ className }: { className?: string }) {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <div className={`flex items-center gap-1 p-1 rounded-lg border border-border bg-muted/40 ${className || ""}`}>
        <div className="h-7 w-20 bg-muted rounded-md animate-pulse" />
      </div>
    )
  }

  const options: { value: "light" | "dark" | "system"; label: string; icon: typeof Sun }[] = [
    { value: "light", label: "Light", icon: Sun },
    { value: "dark", label: "Dark", icon: Moon },
    { value: "system", label: "System", icon: Monitor },
  ]

  return (
    <div
      role="radiogroup"
      aria-label="Theme selection"
      className={`inline-flex items-center gap-1 p-1 rounded-lg border border-border bg-muted/50 ${className || ""}`}
    >
      {options.map(({ value, label, icon: Icon }) => {
        const isActive = theme === value
        return (
          <button
            key={value}
            type="button"
            role="radio"
            aria-checked={isActive}
            onClick={() => setTheme(value)}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-md font-mono text-xs font-medium transition-all duration-150 ${
              isActive
                ? "bg-card text-foreground border border-border shadow-xs"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Icon className={`h-3.5 w-3.5 ${value === "dark" && isActive ? "text-sky-400" : value === "light" && isActive ? "text-amber-500" : ""}`} />
            <span>{label}</span>
          </button>
        )
      })}
    </div>
  )
}
