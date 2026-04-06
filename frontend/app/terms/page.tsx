import { LegalPage } from "@/components/legal-page"

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      body={[
        "By using MetaSlim, you agree to provide accurate information during registration and any health-related intake flow.",
        "MetaSlim content is informational and does not replace medical advice, diagnosis, or treatment from a licensed professional.",
        "Eligibility, prescriptions, and treatment plans remain subject to clinician review and applicable law.",
      ]}
    />
  )
}
