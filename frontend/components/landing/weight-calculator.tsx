"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { PRIMARY_CTA_HREF } from "@/lib/site"

export function WeightCalculator() {
  const [weight, setWeight] = useState([90])
  const potentialLoss = Math.round(weight[0] * 0.23)

  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold text-navy sm:text-4xl">
            Want to reach your goal weight fast?
          </h2>
          <p className="mx-auto max-w-2xl text-gray-600">
            {"It's not magic—it's metabolic science. GLP-1 is a naturally occurring hormone that regulates appetite and blood sugar, improving your metabolism and knocking out cravings."}
          </p>
        </div>
        
        <div className="mx-auto max-w-xl">
          <div className="rounded-2xl bg-gray-50 p-8">
            <div className="mb-8">
              <label className="mb-4 block text-sm font-medium text-gray-700">
                Select your current weight:
              </label>
              <Slider
                value={weight}
                onValueChange={setWeight}
                min={45}
                max={180}
                step={1}
                className="[&_[data-slot=slider-thumb]]:bg-teal [&_[data-slot=slider-thumb]]:border-teal [&_[data-slot=slider-range]]:bg-teal"
              />
              <div className="mt-4 flex items-end justify-center gap-2">
                <span className="text-5xl font-bold text-navy">{weight[0]}</span>
                <span className="mb-2 text-xl text-gray-500">kg</span>
              </div>
            </div>
            
            <div className="border-t border-gray-200 pt-6">
              <div className="mb-2 text-sm text-gray-500">Weight loss potential:</div>
              <div className="flex items-end justify-center gap-2">
                <span className="text-5xl font-bold text-teal">{potentialLoss}</span>
                <span className="mb-2 text-xl text-gray-500">kg</span>
              </div>
            </div>
            
            <Button
              asChild
              size="lg"
              className="mt-6 w-full bg-teal hover:bg-teal-dark text-white font-semibold"
            >
              <a href={PRIMARY_CTA_HREF}>Get Started</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
