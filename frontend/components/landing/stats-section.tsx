"use client"

import { Button } from "@/components/ui/button"
import { PRIMARY_CTA_HREF } from "@/lib/site"

const stats = [
  { value: "18", unit: "%", label: "Average weight loss" },
  { value: "9", unit: "/10", label: "Patients call it the most effective treatment" },
  { value: '6.5', unit: '"', label: "Potential waist reduction" },
  { value: "93", unit: "%", label: "Kept the weight off" },
]

export function StatsSection() {
  return (
    <section className="bg-navy py-20 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold sm:text-4xl">
            Why are so many patients signing up for MetaSlim? It works.
          </h2>
          <p className="mx-auto max-w-2xl text-gray-400">
            On average, patients in the MetaSlim program lose 15-20% of their body weight.
          </p>
        </div>
        
        <div className="mb-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="mb-2 flex items-baseline justify-center">
                <span className="text-5xl font-bold text-teal lg:text-6xl">{stat.value}</span>
                <span className="ml-1 text-2xl text-teal">{stat.unit}</span>
              </div>
              <p className="text-sm text-gray-400">{stat.label}</p>
            </div>
          ))}
        </div>
        
        <div className="text-center">
          <Button
            asChild
            size="lg"
            className="bg-teal hover:bg-teal-dark text-white px-8 font-semibold"
          >
            <a href={PRIMARY_CTA_HREF}>Get Started</a>
          </Button>
        </div>
      </div>
    </section>
  )
}
