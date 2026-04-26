import type { AdditionalInfo } from "@/types/cv"

interface CVAdditionalInfoProps {
  additionalInfo: AdditionalInfo
}

export function CVAdditionalInfo({ additionalInfo }: CVAdditionalInfoProps) {
  return (
    <section>
      <h2 className="text-2xl font-bold text-slate-800 mb-4 border-b-2 border-slate-200 pb-2">
        ADDITIONAL INFORMATION
      </h2>

      <div className="space-y-3">
        <div>
          <span className="font-medium text-slate-700">Programming Languages: </span>
          <span className="text-gray-700">{additionalInfo.programmingLanguages}</span>
        </div>

        <div>
          <span className="font-medium text-slate-700">Frameworks, Libraries and CMS: </span>
          <span className="text-gray-700">{additionalInfo.frameworks}</span>
        </div>

        <div>
          <span className="font-medium text-slate-700">Networking: </span>
          <span className="text-gray-700">{additionalInfo.networking}</span>
        </div>

        <div>
          <span className="font-medium text-slate-700">Languages: </span>
          <span className="text-gray-700">{additionalInfo.languages}</span>
        </div>

        <div>
          <span className="font-medium text-slate-700">Certifications: </span>
          <span className="text-gray-700">{additionalInfo.certifications}</span>
        </div>

        <div>
          <span className="font-medium text-slate-700">Awards/Activities: </span>
          <span className="text-gray-700">{additionalInfo.awards}</span>
        </div>
      </div>
    </section>
  )
}
