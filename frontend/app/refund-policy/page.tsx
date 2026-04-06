import { LegalPage } from "@/components/legal-page"

export default function RefundPolicyPage() {
  return (
    <LegalPage
      title="Refund Policy"
      body={[
        "Refund eligibility depends on the product, service state, and whether medical review or fulfillment has already begun.",
        "Approved refunds are returned to the original payment method after confirmation by the support or billing team.",
        "If you believe you qualify for a refund, contact MetaSlim support with your order or account details for review.",
      ]}
    />
  )
}
