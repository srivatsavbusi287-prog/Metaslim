import { LegalPage } from "@/components/legal-page"

export default function PrivacyPracticesPage() {
  return (
    <LegalPage
      title="Privacy Practices"
      body={[
        "MetaSlim limits personal-data use to account management, support, service delivery, and operational analytics.",
        "Operational partners receive only the data needed to perform their role and are expected to handle it appropriately.",
        "Where required, additional consent should be collected before using personal information for new purposes.",
      ]}
    />
  )
}
