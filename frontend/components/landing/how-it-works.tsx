"use client"

import { Button } from "@/components/ui/button"
import { PRIMARY_CTA_HREF } from "@/lib/site"
import { ClipboardCheck, Stethoscope, Package } from "lucide-react"

const steps = [
  {
    icon: ClipboardCheck,
    title: "Get Approved",
    description:
      "Complete a quick online evaluation to determine if GLP-1 medication is right for you. Our team of licensed professionals will review your information and provide approval in no time.",
  },
  {
    icon: Stethoscope,
    title: "Get Prescribed",
    description:
      "Once approved, you'll receive personalized care and a prescription to support your weight loss and health goals. Your care plan is designed to help you achieve lasting results safely and effectively.",
  },
  {
    icon: Package,
    title: "Receive your Rx",
    description:
      "Your medication will be shipped directly to your door for maximum convenience. With MetaSlim, starting your treatment is as simple as opening your package and following our easy-to-use instructions.",
  },
]

export function HowItWorks() {
  return (
    <section className="bg-gray-50 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold text-navy sm:text-4xl">
            Begin your weight loss journey with MetaSlim.
          </h2>
          <p className="mx-auto max-w-2xl text-gray-600">
            {"Start your transformation today with MetaSlim's easy, personalized process for accessing GLP-1 medications."}
          </p>
        </div>
        
        <div className="mb-8 text-center">
          <Button
            asChild
            size="lg"
            className="bg-teal hover:bg-teal-dark text-white px-8 font-semibold"
          >
            <a href={PRIMARY_CTA_HREF}>Get Started</a>
          </Button>
        </div>
        
        <div className="grid gap-8 lg:grid-cols-3">
          {steps.map((step, index) => (
            <div
              key={step.title}
              className="relative rounded-2xl bg-white p-8 shadow-sm"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-teal/10">
                <step.icon className="h-6 w-6 text-teal" />
              </div>
              <div className="absolute right-6 top-6 text-4xl font-bold text-gray-100">
                {index + 1}
              </div>
              <h3 className="mb-3 text-xl font-semibold text-navy">{step.title}</h3>
              <p className="text-gray-600">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
