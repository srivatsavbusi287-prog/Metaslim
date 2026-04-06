"use client"

import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"

import { useAuth } from "@/components/auth-provider"
import { Button } from "@/components/ui/button"

export default function DashboardPage() {
  const router = useRouter()
  const { user, loading, logout } = useAuth()
  const [loggingOut, setLoggingOut] = useState(false)

  useEffect(() => {
    if (!loading && !user) {
      router.replace("/login")
    }
  }, [loading, router, user])

  const handleLogout = async () => {
    setLoggingOut(true)
    try {
      await logout()
      router.push("/login")
    } finally {
      setLoggingOut(false)
    }
  }

  if (loading || !user) {
    return (
      <main className="min-h-screen bg-gray-50 py-20">
        <div className="mx-auto max-w-3xl px-4 text-sm text-gray-600">
          Loading your account...
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-gray-50 py-20">
      <div className="mx-auto max-w-3xl px-4">
        <div className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-black/5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.2em] text-teal">
                Dashboard
              </p>
              <h1 className="mt-2 text-3xl font-bold text-navy">Welcome back</h1>
            </div>
            <Button
              onClick={handleLogout}
              disabled={loggingOut}
              variant="outline"
              className="border-navy text-navy hover:bg-gray-50"
            >
              {loggingOut ? "Signing out..." : "Logout"}
            </Button>
          </div>

          <div className="mt-8 grid gap-4 rounded-2xl bg-gray-50 p-6 text-sm text-gray-700">
            <div>
              <span className="font-semibold text-navy">Email:</span> {user.email}
            </div>
            <div>
              <span className="font-semibold text-navy">Phone:</span>{" "}
              {user.phone_number || "Not provided"}
            </div>
            <div>
              <span className="font-semibold text-navy">Role:</span> {user.role}
            </div>
            <div>
              <span className="font-semibold text-navy">Account created:</span>{" "}
              {new Date(user.created_at).toLocaleDateString()}
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
