import type { AdditionalInfo } from "@/types/cv"

interface CVAdditionalInfoProps {
  additionalInfo: AdditionalInfo
  labels: {
    title: string
    programmingLanguages: string
    frameworks: string
    networking: string
    languages: string
    certifications: string
    awards: string
  }
}

export function CVAdditionalInfo({ additionalInfo, labels }: CVAdditionalInfoProps) {
  return (
    <section>
      {/* ADDITIONAL INFORMATION */}
      <h2 className="text-2xl font-bold text-slate-800 mb-4 border-b-2 border-slate-200 pb-2">
        {labels.title}
      </h2>

      <div className="space-y-3">
        <div>
          {/* Programming Languages: */}
          <span className="font-medium text-slate-700">{labels.programmingLanguages} </span>
          <span className="text-gray-700">{additionalInfo.programmingLanguages}</span>
        </div>

        <div>
          {/* Frameworks, Libraries and CMS: */}
          <span className="font-medium text-slate-700">{labels.frameworks} </span>
          <span className="text-gray-700">{additionalInfo.frameworks}</span>
        </div>

        <div>
          {/* Networking: */}
          <span className="font-medium text-slate-700">{labels.networking} </span>
          <span className="text-gray-700">{additionalInfo.networking}</span>
        </div>

        <div>
          {/* Languages: */}
          <span className="font-medium text-slate-700">{labels.languages} </span>
          <span className="text-gray-700">{additionalInfo.languages}</span>
        </div>

        {/* <div> */}
        {/* Certifications: */}
        {/* <span className="font-medium text-slate-700">{labels.certifications} </span> */}
        {/* <span className="text-gray-700">{additionalInfo.certifications}</span> */}
        {/* </div> */}

        {/* <div> */}
        {/* Awards/Activities: */}
        {/* <span className="font-medium text-slate-700">{labels.awards} </span> */}
        {/* <span className="text-gray-700">{additionalInfo.awards}</span> */}
        {/* </div> */}
      </div>
    </section>
  )
}
