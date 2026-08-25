"use client"

import * as React from "react"
import { Button } from "~/components/ui/button"
import { MoonStarIcon, SunIcon } from "lucide-react"
import { useTheme } from "next-themes"

export const ThemeToggleButton = () => {
  const { resolvedTheme, setTheme } = useTheme()
  const isDark = resolvedTheme === "dark"

  return (
    <Button
      variant="outline"
      size="icon-sm"
      className="relative"
      onClick={() =>
        setTheme(isDark ? "light" : "dark")
      }
      aria-label={
        isDark ? "Switch to light mode" : "Switch to dark mode"
      }
    >
      <SunIcon className="size-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
      <MoonStarIcon className="absolute size-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
    </Button>
  )
}
