import { StickyHeader } from "@/components/landing/sticky-header"
import { HeroSection } from "@/components/landing/hero-section"
import { PricingSection } from "@/components/landing/pricing-section"
import { TestimonialsSection } from "@/components/landing/testimonials-section"
import { WeightCalculator } from "@/components/landing/weight-calculator"
import { StatsSection } from "@/components/landing/stats-section"
import { HowItWorks } from "@/components/landing/how-it-works"
import { SupportSection } from "@/components/landing/support-section"
import { DetailedReviews } from "@/components/landing/detailed-reviews"
import { FAQSection } from "@/components/landing/faq-section"
import { GuaranteeSection } from "@/components/landing/guarantee-section"
import { DoctorsSection } from "@/components/landing/doctors-section"
import { GoalSelector } from "@/components/landing/goal-selector"
import { Footer } from "@/components/landing/footer"
import { GOAL_SELECTOR_ID } from "@/lib/site"

export default function Home() {
  return (
    <main className="min-h-screen pt-[152px]">
      <StickyHeader />
      <HeroSection />
      <div id="products">
        <PricingSection />
      </div>
      <div id="results">
        <TestimonialsSection />
      </div>
      <WeightCalculator />
      <div id="stats">
        <StatsSection />
      </div>
      <div id="how-it-works">
        <HowItWorks />
      </div>
      <div id="support">
        <SupportSection />
      </div>
      <div id="testimonials">
        <DetailedReviews />
      </div>
      <FAQSection />
      <div id="guarantee">
        <GuaranteeSection />
      </div>
      <div id="doctors">
        <DoctorsSection />
      </div>
      <div id={GOAL_SELECTOR_ID}>
        <GoalSelector />
      </div>
      <Footer />
    </main>
  )
}
