"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { PRIMARY_CTA_HREF } from "@/lib/site"
import { User } from "lucide-react"

const doctors = [
  {
    name: "Dr. Ana Lisa Carr",
    credentials: "St. George's University, School of Medicine",
  },
  {
    name: "Dr. Kelly Tenbrink",
    credentials: "American Board of Emergency Medicine",
  },
]

export function DoctorsSection() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold text-navy sm:text-4xl">
            {"Meet the incredible doctors we've partnered with."}
          </h2>
          <p className="mx-auto max-w-2xl text-gray-600">
            {"MetaSlim physicians are here to guide you every step of the way, bringing both their expertise and genuine care to keep you supported."}
          </p>
        </div>
        
        <div className="mb-8 text-center">
          <Button
            asChild
            size="lg"
            className="bg-teal hover:bg-teal-dark text-white px-8 font-semibold"
          >
            <a href={PRIMARY_CTA_HREF}>Take the assessment</a>
          </Button>
        </div>
        
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {doctors.map((doctor) => (
            <Card key={doctor.name} className="bg-gray-50 border-gray-200">
              <CardContent className="p-6 text-center">
                <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-navy/10">
                  <User className="h-10 w-10 text-navy" />
                </div>
                <h3 className="mb-1 font-semibold text-navy">{doctor.name}</h3>
                <p className="text-sm text-gray-600">{doctor.credentials}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
