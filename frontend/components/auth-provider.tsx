"use client"

import {
  createContext,
  startTransition,
  useContext,
  useEffect,
  useState,
} from "react"

import type { AuthUser } from "@/lib/api"
import { getCurrentUser, logout as logoutRequest } from "@/lib/api"

type AuthContextValue = {
  user: AuthUser | null
  loading: boolean
  refresh: () => Promise<void>
  logout: () => Promise<void>
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null)
  const [loading, setLoading] = useState(true)

  const refresh = async () => {
    setLoading(true)

    try {
      const nextUser = await getCurrentUser()
      startTransition(() => {
        setUser(nextUser)
      })
    } catch {
      startTransition(() => {
        setUser(null)
      })
    } finally {
      setLoading(false)
    }
  }

  const logout = async () => {
    await logoutRequest()
    setUser(null)
    setLoading(false)
  }

  useEffect(() => {
    let active = true

    const loadCurrentUser = async () => {
      try {
        const nextUser = await getCurrentUser()
        if (!active) {
          return
        }
        startTransition(() => {
          setUser(nextUser)
        })
      } catch {
        if (!active) {
          return
        }
        startTransition(() => {
          setUser(null)
        })
      } finally {
        if (active) {
          setLoading(false)
        }
      }
    }

    void loadCurrentUser()

    return () => {
      active = false
    }
  }, [])

  return (
    <AuthContext.Provider value={{ user, loading, refresh, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === null) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
