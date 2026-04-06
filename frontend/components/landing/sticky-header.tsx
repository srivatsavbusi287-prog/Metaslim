"use client"

import Link from "next/link"
import { useEffect, useRef, useState } from "react"

import { useAuth } from "@/components/auth-provider"
import { Button } from "@/components/ui/button"
import { PRIMARY_CTA_HREF } from "@/lib/site"
import { Menu, X, ChevronRight } from "lucide-react"

const navItems = [
  { label: "Our Products", href: "#products" },
  { label: "Real Results", href: "#results" },
  { label: "The Numbers", href: "#stats" },
  { label: "What To Expect", href: "#how-it-works" },
  { label: "24/7 Support", href: "#support" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Refund Policy", href: "#guarantee" },
  { label: "Our Doctors", href: "#doctors" },
]

export function StickyHeader() {
  const { user, loading } = useAuth()
  const [isVisible, setIsVisible] = useState(true)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const lastScrollYRef = useRef(0)

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY
      setIsVisible(currentScrollY < lastScrollYRef.current || currentScrollY < 100)
      lastScrollYRef.current = currentScrollY
    }
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
    return () => {
      document.body.style.overflow = ""
    }
  }, [isMenuOpen])

  return (
    <>
      {/* Promo Bar */}
      <div
        className={`fixed top-0 left-0 right-0 z-50 bg-teal text-white transition-transform duration-300 ${
          isVisible ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <div className="mx-auto flex items-center justify-center gap-4 px-4 py-3">
          <span className="rounded-full bg-white/20 px-3 py-1 text-sm font-medium">
            APRIL Discount Applied!
          </span>
          <span className="hidden text-sm font-semibold sm:inline">
            Starting at just ₹1,290/month + Free Shipping
          </span>
        </div>
        <div className="bg-teal-dark py-2 text-center text-sm">
          + Fully backed by our weight loss guarantee!
        </div>
      </div>

      {/* Main Header */}
      <header
        className={`fixed left-0 right-0 z-40 bg-white shadow-sm transition-all duration-300 ${
          isVisible ? "top-[88px]" : "top-0"
        }`}
      >
        <div className="mx-auto flex items-center justify-between px-4 py-4 max-w-7xl">
          <div className="text-2xl font-bold text-navy">
            Meta<span className="text-teal">Slim</span>
          </div>
          
          <div className="flex items-center gap-3">
            <Button
              asChild
              size="sm"
              className="bg-teal text-white hover:bg-teal-dark font-semibold"
            >
              <a href={PRIMARY_CTA_HREF}>Get Started</a>
            </Button>
            {!loading && (
              <Button
                asChild
                size="sm"
                variant="outline"
                className="border-navy text-navy hover:bg-gray-50"
              >
                <Link href={user ? "/dashboard" : "/login"}>
                  {user ? "Dashboard" : "Login"}
                </Link>
              </Button>
            )}
            <button
              onClick={() => setIsMenuOpen(true)}
              className="p-2 rounded-full bg-navy text-white hover:bg-navy-light transition-colors"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <div
        className={`fixed inset-0 z-[60] transition-opacity duration-300 ${
          isMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-black/50"
          onClick={() => setIsMenuOpen(false)}
        />
        
        {/* Drawer */}
        <div
          className={`absolute right-0 top-0 h-full w-full max-w-sm bg-white shadow-xl transition-transform duration-300 ${
            isMenuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          {/* Drawer Header */}
          <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
            <div className="text-2xl font-bold text-navy">
              Meta<span className="text-teal">Slim</span>
            </div>
            <button
              onClick={() => setIsMenuOpen(false)}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              aria-label="Close menu"
            >
              <X className="h-6 w-6 text-gray-600" />
            </button>
          </div>
          
          {/* Navigation Links */}
          <nav className="py-4">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center justify-between px-6 py-4 text-navy hover:bg-gray-50 transition-colors"
              >
                <span className="font-medium">{item.label}</span>
                <ChevronRight className="h-5 w-5 text-gray-400" />
              </a>
            ))}
            <Link
              href={user ? "/dashboard" : "/login"}
              onClick={() => setIsMenuOpen(false)}
              className="flex items-center justify-between px-6 py-4 text-navy hover:bg-gray-50 transition-colors"
            >
              <span className="font-medium">{user ? "Dashboard" : "Login"}</span>
              <ChevronRight className="h-5 w-5 text-gray-400" />
            </Link>
          </nav>
        </div>
      </div>
    </>
  )
}
