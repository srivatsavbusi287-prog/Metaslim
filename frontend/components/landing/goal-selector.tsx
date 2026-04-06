"use client"

import Link from "next/link"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Check, Shield, Truck, Stethoscope, CreditCard } from "lucide-react"

const goals = [
  "Losing 1-10 kg",
  "Losing 10-25 kg",
  "Losing 25+ kg",
  "Not sure, I just want to lose the weight",
]

const benefits = [
  { icon: Shield, text: "MetaSlim money back guarantee" },
  { icon: Truck, text: "Free, expedited delivery" },
  { icon: Stethoscope, text: "Doctor-led plans & coaching" },
  { icon: CreditCard, text: "No hidden fees" },
]

export function GoalSelector() {
  const [selectedGoal, setSelectedGoal] = useState<string | null>(null)

  return (
    <section className="bg-navy py-20 text-white">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 text-center">
          <h2 className="mb-4 text-3xl font-bold sm:text-4xl">
            {"What's your weight loss goal?"}
          </h2>
        </div>
        
        <div className="mb-8 grid gap-3">
          {goals.map((goal) => (
            <button
              key={goal}
              onClick={() => setSelectedGoal(goal)}
              className={`flex items-center justify-between rounded-xl border-2 px-6 py-4 text-left transition-all ${
                selectedGoal === goal
                  ? "border-teal bg-teal/10"
                  : "border-white/20 hover:border-white/40"
              }`}
            >
              <span className="font-medium">{goal}</span>
              {selectedGoal === goal && (
                <Check className="h-5 w-5 text-teal" />
              )}
            </button>
          ))}
        </div>
        
        <Button
          asChild
          size="lg"
          className="w-full bg-teal hover:bg-teal-dark text-white font-semibold py-6 text-lg"
        >
          <Link href="/register">Continue</Link>
        </Button>
        
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {benefits.map((benefit) => (
            <div key={benefit.text} className="flex flex-col items-center gap-2 text-center">
              <benefit.icon className="h-5 w-5 text-teal" />
              <span className="text-xs text-gray-400">{benefit.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
