"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { PRIMARY_CTA_HREF } from "@/lib/site"

const plans = [
  {
    name: "Generic GLP-1 Injection",
    price: "₹1,290",
    originalPrice: "₹5,000",
    description: "Affordable semaglutide generic. One simple injection per week.",
    popular: true,
    brands: "Natco, Glenmark",
  },
  {
    name: "Oral GLP-1 Tablets",
    price: "₹10,000",
    originalPrice: "₹14,000",
    description: "Daily oral semaglutide tablet. No injections needed.",
    popular: false,
    brands: "Rybelsus",
  },
  {
    name: "Premium Branded",
    price: "₹8,800",
    originalPrice: "₹26,000",
    description: "Imported innovator brands. Premium quality assured.",
    popular: false,
    brands: "Wegovy, Mounjaro",
  },
]

export function PricingSection() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold text-navy sm:text-4xl">
            Trusted by experts, priced for you.
          </h2>
          <p className="mx-auto max-w-2xl text-gray-600">
            Find the right GLP-1 medication with the confidence that comes from knowing it is doctor-approved and budget-friendly.
          </p>
        </div>
        
        <div className="grid gap-6 md:grid-cols-3">
          {plans.map((plan) => (
            <Card
              key={plan.name}
              className={`relative overflow-hidden ${
                plan.popular ? "border-2 border-teal ring-2 ring-teal/20" : "border-gray-200"
              }`}
            >
              {plan.popular && (
                <div className="absolute right-4 top-4">
                  <Badge className="bg-teal text-white">Popular</Badge>
                </div>
              )}
              <CardHeader className="pb-4">
                <div className="text-sm text-gray-500">Starting at</div>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-bold text-navy">{plan.price}</span>
                  <span className="text-lg text-gray-400 line-through">{plan.originalPrice}</span>
                </div>
                <div className="text-xs text-gray-500">/month</div>
              </CardHeader>
              <CardContent>
                <h3 className="mb-2 text-xl font-semibold text-navy">{plan.name}</h3>
                <p className="mb-2 text-sm text-gray-600">{plan.description}</p>
                <p className="mb-6 text-xs text-teal font-medium">Brands: {plan.brands}</p>
                <Button
                  asChild
                  className={`w-full ${
                    plan.popular
                      ? "bg-teal hover:bg-teal-dark text-white"
                      : "bg-navy hover:bg-navy-light text-white"
                  }`}
                >
                  <a href={PRIMARY_CTA_HREF}>Get Started</a>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
