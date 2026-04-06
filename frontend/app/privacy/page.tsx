import { LegalPage } from "@/components/legal-page"

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      body={[
        "MetaSlim collects account, contact, and service usage information needed to deliver the experience described on this site.",
        "We use reasonable safeguards to protect personal information and restrict access to authorized personnel and service providers.",
        "You can contact support to request updates or corrections to the information associated with your account.",
      ]}
    />
  )
}
