"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { PRIMARY_CTA_HREF } from "@/lib/site"

const reviews = [
  {
    name: "Arjun",
    review: "Dr. Sharma was great! She listened to my needs and provided details of the meds and any issues that may arise.",
  },
  {
    name: "Meera",
    review: "The provider was knowledgeable and helpful. She answered all my questions and made me feel as if this was not our first time meeting.",
  },
  {
    name: "Vikram",
    review: "The questions are to the point and easy to navigate. I'm able to voice my concerns if needed and ask questions. They are quick to respond.",
  },
  {
    name: "Sunita",
    review: "My experience is very positive. Slowly and surely reaching my goals with MetaSlim's help. They have provided me with all the resources to be successful.",
  },
  {
    name: "Kavita",
    review: "The staff has been so friendly and caring. I didn't expect that! If I call, I get an immediate answer from a real person!",
  },
  {
    name: "Neha",
    review: "The Physician was very knowledgeable and ready to answer all my concerns. She even told me about future checkups throughout my journey.",
  },
  {
    name: "Pooja",
    review: "Losing weight without a crazy diet, without cardio...it just felt like magic. I was a snacker, but not anymore. I feel so much better.",
    weightLost: "15 kg",
  },
  {
    name: "Rajesh",
    review: "I was ready to give up. Wow. I would pay 10x as much if I had to. Dieting days are over. Thanks to the team at MetaSlim for the metabolic fix - game changer.",
  },
]

export function DetailedReviews() {
  return (
    <section className="bg-gray-50 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold text-navy sm:text-4xl">
            {"There's a reason people are raving about us."}
          </h2>
          <p className="mx-auto max-w-2xl text-gray-600">
            Join the thousands of people who have trusted MetaSlim to help change their lives, achieving significant, lasting weight loss.
          </p>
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
        
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {reviews.map((review) => (
            <Card key={review.name} className="bg-white border-gray-200">
              <CardContent className="p-5">
                <div className="mb-3 flex items-center justify-between">
                  <span className="font-semibold text-navy">{review.name}</span>
                  {review.weightLost && (
                    <span className="rounded-full bg-teal/10 px-2 py-1 text-xs font-medium text-teal">
                      Lost {review.weightLost}
                    </span>
                  )}
                </div>
                <p className="text-sm text-gray-600">{`"${review.review}"`}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
