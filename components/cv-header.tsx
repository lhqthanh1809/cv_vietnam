import { Sms, Call, Location, Link } from "iconsax-react"
import type { ContactInfo } from "@/types/cv"

interface CVHeaderProps {
  contactInfo: ContactInfo
}

export function CVHeader({ contactInfo }: CVHeaderProps) {
  return (
    <div className="bg-slate-800 text-white p-8">
      <h1 className="text-4xl font-bold mb-4">{contactInfo.name}</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
        <div className="flex items-center gap-2">
          <Location size="16" color="#ffffff" />
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contactInfo.address)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
          >
            {contactInfo.address}
          </a>
        </div>
        <div className="flex items-center gap-2">
          <Call size="16" color="#ffffff" />
          <a href={`tel:${contactInfo.phone}`} className="hover:underline">
            {contactInfo.phone}
          </a>
        </div>
        <div className="flex items-center gap-2">
          <Sms size="16" color="#ffffff" />
          <a href={`mailto:${contactInfo.email}`} className="hover:underline">
            {contactInfo.email}
          </a>
        </div>
        <div className="flex items-center gap-2">
          <Link size="16" color="#ffffff" />
          <a href={contactInfo.github} className="hover:underline">
            {contactInfo.github}
          </a>
        </div>
      </div>
    </div>
  )
}
