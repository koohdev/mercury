"use client"

import * as React from "react"

interface PrivacyContextType {
  isPrivacyMode: boolean
  togglePrivacyMode: () => void
  setPrivacyMode: (val: boolean) => void
  maskName: (name: string | null | undefined, fallback?: string) => string
  maskEmail: (email: string | null | undefined) => string
  maskInitials: (initials: string | null | undefined) => string
}

const PrivacyContext = React.createContext<PrivacyContextType>({
  isPrivacyMode: false,
  togglePrivacyMode: () => {},
  setPrivacyMode: () => {},
  maskName: (name, fallback = "*") => name || fallback,
  maskEmail: (email) => email || "",
  maskInitials: (initials) => initials || "",
})

const STORAGE_KEY = "clocky_privacy_mode"

export function PrivacyProvider({ children }: { children: React.ReactNode }) {
  const [isPrivacyMode, setIsPrivacyModeState] = React.useState<boolean>(false)
  const [mounted, setMounted] = React.useState<boolean>(false)

  React.useEffect(() => {
    setMounted(true)
    try {
      const stored = localStorage.getItem(STORAGE_KEY) === "true"
      setIsPrivacyModeState(stored)
      if (stored) {
        document.documentElement.classList.add("privacy-mode")
      } else {
        document.documentElement.classList.remove("privacy-mode")
      }
    } catch {
      // Ignore localStorage errors
    }

    const handleStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) {
        const val = e.newValue === "true"
        setIsPrivacyModeState(val)
        if (val) {
          document.documentElement.classList.add("privacy-mode")
        } else {
          document.documentElement.classList.remove("privacy-mode")
        }
      }
    }

    window.addEventListener("storage", handleStorage)
    return () => window.removeEventListener("storage", handleStorage)
  }, [])

  const setPrivacyMode = React.useCallback((val: boolean) => {
    setIsPrivacyModeState(val)
    try {
      localStorage.setItem(STORAGE_KEY, val ? "true" : "false")
      if (val) {
        document.documentElement.classList.add("privacy-mode")
      } else {
        document.documentElement.classList.remove("privacy-mode")
      }
      // Dispatch custom event for immediate same-page updates
      window.dispatchEvent(new Event("privacy-mode-change"))
    } catch {
      // Ignore localStorage errors
    }
  }, [])

  const togglePrivacyMode = React.useCallback(() => {
    setPrivacyMode(!isPrivacyMode)
  }, [isPrivacyMode, setPrivacyMode])

  const maskName = React.useCallback(
    (name: string | null | undefined, fallback: string = "*") => {
      const value = name || fallback
      if (mounted && isPrivacyMode) {
        return value.replace(/[^\s]/g, "*")
      }
      return value
    },
    [mounted, isPrivacyMode]
  )

  const maskEmail = React.useCallback(
    (email: string | null | undefined) => {
      if (mounted && isPrivacyMode) {
        return "*@*.*"
      }
      return email || ""
    },
    [mounted, isPrivacyMode]
  )

  const maskInitials = React.useCallback(
    (initials: string | null | undefined) => {
      const value = initials || ""
      if (mounted && isPrivacyMode) {
        return value.replace(/[^\s]/g, "*")
      }
      return value
    },
    [mounted, isPrivacyMode]
  )

  return (
    <PrivacyContext.Provider
      value={{
        isPrivacyMode: mounted && isPrivacyMode,
        togglePrivacyMode,
        setPrivacyMode,
        maskName,
        maskEmail,
        maskInitials,
      }}
    >
      {children}
    </PrivacyContext.Provider>
  )
}

export function usePrivacy() {
  return React.useContext(PrivacyContext)
}
