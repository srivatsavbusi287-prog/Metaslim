"use client"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    question: "How much does the program cost?",
    answer:
      "With the recent patent expiry, generic GLP-1 medications now start from just ₹1,290/month (Natco, Glenmark). Our program includes physician consultation, personalized plan, 1:1 guidance, and medication delivered to your door. Premium branded options like Wegovy start from ₹8,800/month.",
  },
  {
    question: "Will this work for me?",
    answer:
      "Our providers will explore prescribing compounded GLP-1 medications for you, if appropriate - with effective, GLP-1 ingredients. Compounded medication can provide incredible results for you, using active GLP-1 ingredients that help you reach your goals.",
  },
  {
    question: "Do you ship across India?",
    answer:
      "Yes! We deliver to all major cities and towns across India. Shipping is free and typically takes 3-5 business days. We ship via trusted courier partners with tracking available.",
  },
  {
    question: "What can I expect after I sign up?",
    answer:
      "After you complete your online consultation, our medical providers will review your answers and determine whether treatment may be right for you. If appropriate, you will be prescribed medication which will be shipped right from the pharmacy to your door.",
  },
]

export function FAQSection() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold text-navy sm:text-4xl">
            Frequently Asked Questions
          </h2>
        </div>
        
        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger className="text-left text-navy hover:text-teal">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-gray-600">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
