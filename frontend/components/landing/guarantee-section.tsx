"use client"

import { Button } from "@/components/ui/button"
import { PRIMARY_CTA_HREF } from "@/lib/site"
import { Shield } from "lucide-react"

export function GuaranteeSection() {
  return (
    <section className="bg-teal py-20 text-white">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <div className="mb-6 flex justify-center">
          <div className="rounded-full bg-white/20 p-4">
            <Shield className="h-12 w-12" />
          </div>
        </div>
        
        <div className="mb-2 text-sm font-medium uppercase tracking-wider opacity-80">
          MetaSlim Guarantee
        </div>
        
        <h2 className="mb-6 text-3xl font-bold sm:text-4xl">
          {"The only thing you'll lose is extra weight."}
        </h2>
        
        <p className="mb-8 text-lg opacity-90">
          {"We're so confident in our personalized program, we guarantee you'll lose weight or your money back. It's that simple."}
        </p>
        
        <Button
          asChild
          size="lg"
          className="bg-white text-teal hover:bg-white/90 px-8 font-semibold"
        >
          <a href={PRIMARY_CTA_HREF}>Continue with confidence</a>
        </Button>
      </div>
    </section>
  )
}
