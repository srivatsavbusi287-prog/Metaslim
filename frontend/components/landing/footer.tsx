"use client"

import Link from "next/link"
import { Mail, Phone, MapPin } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-navy-light py-12 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col items-center gap-6 sm:flex-row sm:justify-center">
          <a
            href="mailto:support@metaslim.in"
            className="flex items-center gap-2 text-sm text-gray-400 hover:text-white"
          >
            <Mail className="h-4 w-4" />
            support@metaslim.in
          </a>
          <a
            href="tel:+911800123456"
            className="flex items-center gap-2 text-sm text-gray-400 hover:text-white"
          >
            <Phone className="h-4 w-4" />
            1800-123-4567 (Toll Free)
          </a>
          <div className="flex items-center gap-2 text-sm text-gray-400">
            <MapPin className="h-4 w-4" />
            Mumbai, Maharashtra, India
          </div>
        </div>
        
        <div className="mb-8 border-t border-white/10 pt-8">
          <p className="mx-auto max-w-4xl text-center text-xs text-gray-500 leading-relaxed">
            *The assessment made available on the MetaSlim website does not create a doctor-patient relationship. Results may vary based on starting weight and program adherence. Medication prescriptions are at the discretion of medical providers. Consult a healthcare professional before using medication or starting any weight loss program.
          </p>
        </div>
        
        <div className="flex flex-wrap justify-center gap-4 text-xs text-gray-500">
          <Link href="/terms" className="hover:text-white">Terms & Conditions</Link>
          <Link href="/privacy" className="hover:text-white">Privacy Policy</Link>
          <Link href="/privacy-practices" className="hover:text-white">Privacy Practices</Link>
          <Link href="/refund-policy" className="hover:text-white">Refund Policy</Link>
          <Link href="/medical-consent" className="hover:text-white">Medical Consent</Link>
        </div>
        
        <div className="mt-8 text-center text-xs text-gray-600">
          © {new Date().getFullYear()} MetaSlim India. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
