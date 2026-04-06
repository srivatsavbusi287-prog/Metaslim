"use client"

import { Headphones, MessageCircle, Calendar } from "lucide-react"

const features = [
  {
    icon: Headphones,
    title: "24/7 Support",
    description: "Access to specialists around the clock",
  },
  {
    icon: Calendar,
    title: "Unlimited Appointments",
    description: "Schedule as many visits as you need",
  },
  {
    icon: MessageCircle,
    title: "Direct Messaging",
    description: "Chat with your care team anytime",
  },
]

export function SupportSection() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold text-navy sm:text-4xl">
            Unlimited 24/7 support included.
          </h2>
          <p className="mx-auto max-w-2xl text-gray-600">
            MetaSlim provides 24/7 access to a dedicated team of specialists, ensuring you have the support you need around the clock.
          </p>
        </div>
        
        <div className="grid gap-8 sm:grid-cols-3">
          {features.map((feature) => (
            <div key={feature.title} className="text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-teal/10">
                <feature.icon className="h-8 w-8 text-teal" />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-navy">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
