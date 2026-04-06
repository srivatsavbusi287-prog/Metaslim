"use client"

import { Button } from "@/components/ui/button"
import { PRIMARY_CTA_HREF } from "@/lib/site"
import { Check, Shield, Truck, CreditCard } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative bg-navy pt-20 pb-16 text-white">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute right-0 top-0 h-full w-1/2 opacity-10">
          <div className="absolute right-0 top-1/4 h-96 w-96 rounded-full bg-teal blur-3xl" />
        </div>
      </div>
      
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-teal/20 px-4 py-2 text-sm">
          <span className="font-medium text-teal">APRIL Promo!</span>
          <span>Generic GLP-1 from just ₹1,290/month + Free Shipping</span>
        </div>
        
        <p className="mb-4 text-sm text-gray-400">
          Join 1,00,000+ MetaSlim patients in India
        </p>
        
        <h1 className="mb-8 max-w-3xl text-4xl font-bold leading-tight text-balance sm:text-5xl lg:text-6xl">
          Finally serious about weight loss? Shed Fat by Summer with personalized care and GLP-1 medication
        </h1>
        
        <div className="mb-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <BenefitItem icon={Check} text="Lose kilos of fat every week" />
          <BenefitItem icon={Shield} text="Weight Loss Money Back Guarantee" />
          <BenefitItem icon={CreditCard} text="No membership or hidden fees!" />
          <BenefitItem icon={Truck} text="Start from ₹1,290/month, free shipping" />
        </div>
        
        <div className="mb-8 inline-flex items-center gap-2 rounded-lg bg-teal/10 px-4 py-2 text-sm text-teal">
          <CreditCard className="h-4 w-4" />
          <span className="font-medium">All Major Payment Methods Accepted!</span>
        </div>
        
        <div>
          <Button
            asChild
            size="lg"
            className="bg-teal hover:bg-teal-dark text-white px-8 py-6 text-lg font-semibold"
          >
            <a href={PRIMARY_CTA_HREF}>Am I Qualified?</a>
          </Button>
        </div>
      </div>
    </section>
  )
}

function BenefitItem({ icon: Icon, text }: { icon: React.ElementType; text: string }) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-teal/20">
        <Icon className="h-4 w-4 text-teal" />
      </div>
      <span className="text-sm text-gray-300">{text}</span>
    </div>
  )
}
