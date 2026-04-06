import { LegalPage } from "@/components/legal-page"

export default function MedicalConsentPage() {
  return (
    <LegalPage
      title="Medical Consent"
      body={[
        "By submitting medical information through MetaSlim, you consent to its review by authorized clinical personnel when required for care decisions.",
        "You understand that treatment recommendations depend on the completeness and accuracy of the information you provide.",
        "If prescribed, medication use should follow the directions supplied by your clinician and dispensing pharmacy.",
      ]}
    />
  )
}
