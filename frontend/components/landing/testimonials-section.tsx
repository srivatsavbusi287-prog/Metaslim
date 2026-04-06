"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { PRIMARY_CTA_HREF } from "@/lib/site"

const transformations = [
  {
    name: "Priya S.",
    weightLost: "54 kg",
    duration: "13 months",
    benefits: ["Taken off BP meds", "60% increased energy"],
  },
  {
    name: "Ananya K.",
    weightLost: "19 kg",
    duration: "4 months",
    benefits: ["Improved Cognition", "65% less cravings"],
  },
  {
    name: "Rahul M.",
    weightLost: "22 kg",
    duration: "5 months",
    benefits: ["17% increased muscle", "55% sleep improvement"],
  },
  {
    name: "Deepika R.",
    weightLost: "38 kg",
    duration: "7 months",
    benefits: ["Drastically improved life", "Increased deep sleep"],
  },
]

const reviews = [
  "Very easy and convenient for a very busy working lady.",
  "...the weight vanished!",
  "Everyone I have come in contact with has been so kind and helpful!",
  "Very nice and informative Dr. Quick and easy!",
  "The company, staff, and doctors are amazing.",
  "Every person I have contact with shows compassion.",
]

export function TestimonialsSection() {
  return (
    <section className="bg-gray-50 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold text-navy sm:text-4xl">
            The results speak for themselves.
          </h2>
          <p className="mx-auto max-w-2xl text-gray-600">
            Sometimes you have to see it to believe it. GLP-1 medication can be life-changing and improves mood, sleep, energy and longevity.
          </p>
        </div>
        
        {/* Transformation Cards */}
        <div className="mb-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {transformations.map((item) => (
            <Card key={item.name} className="bg-white border-gray-200 overflow-hidden">
              <div className="bg-navy p-4">
                <div className="text-teal text-2xl font-bold">Lost {item.weightLost}</div>
              </div>
              <CardContent className="p-4">
                <h4 className="mb-2 font-semibold text-navy">{item.name}</h4>
                <p className="mb-3 text-sm text-gray-500">
                  {item.weightLost} lost in {item.duration}
                </p>
                <ul className="space-y-1">
                  {item.benefits.map((benefit) => (
                    <li key={benefit} className="flex items-center gap-2 text-sm text-gray-600">
                      <div className="h-1.5 w-1.5 rounded-full bg-teal" />
                      {benefit}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="mb-8 text-center">
          <Button
            asChild
            size="lg"
            className="bg-teal hover:bg-teal-dark text-white px-8 font-semibold"
          >
            <a href={PRIMARY_CTA_HREF}>{"I'm ready, Let's Go"}</a>
          </Button>
        </div>
        
        {/* Customer Reviews */}
        <div className="mt-16">
          <div className="mb-8 text-center">
            <div className="mb-2 text-2xl font-bold text-navy">10,000+ Patients in India Agree</div>
            <p className="text-gray-600">{'"When nothing else worked, MetaSlim did"'}</p>
          </div>
          
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {reviews.map((review, index) => (
              <Card key={index} className="bg-white border-gray-200">
                <CardContent className="p-4">
                  <div className="mb-2 flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <svg
                        key={i}
                        className="h-4 w-4 fill-yellow-400 text-yellow-400"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <p className="mb-2 text-sm text-gray-700">{review}</p>
                  <p className="text-xs text-gray-500">Verified MetaSlim Customer</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
