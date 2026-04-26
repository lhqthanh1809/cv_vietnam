import type { AdditionalInfo } from "@/types/cv"

interface CVAdditionalInfoProps {
  additionalInfo: AdditionalInfo
}

export function CVAdditionalInfo({ additionalInfo }: CVAdditionalInfoProps) {
  return (
    <section>
      {/* ADDITIONAL INFORMATION */}
      <h2 className="text-2xl font-bold text-slate-800 mb-4 border-b-2 border-slate-200 pb-2">
        THÔNG TIN BỔ SUNG
      </h2>

      <div className="space-y-3">
        <div>
          {/* Programming Languages: */}
          <span className="font-medium text-slate-700">Ngôn ngữ lập trình: </span>
          <span className="text-gray-700">{additionalInfo.programmingLanguages}</span>
        </div>

        <div>
          {/* Frameworks, Libraries and CMS: */}
          <span className="font-medium text-slate-700">Framework, Thư viện và CMS: </span>
          <span className="text-gray-700">{additionalInfo.frameworks}</span>
        </div>

        <div>
          {/* Networking: */}
          <span className="font-medium text-slate-700">Mạng máy tính: </span>
          <span className="text-gray-700">{additionalInfo.networking}</span>
        </div>

        <div>
          {/* Languages: */}
          <span className="font-medium text-slate-700">Ngoại ngữ: </span>
          <span className="text-gray-700">{additionalInfo.languages}</span>
        </div>

        <div>
          {/* Certifications: */}
          <span className="font-medium text-slate-700">Chứng chỉ: </span>
          <span className="text-gray-700">{additionalInfo.certifications}</span>
        </div>

        <div>
          {/* Awards/Activities: */}
          <span className="font-medium text-slate-700">Giải thưởng/Hoạt động: </span>
          <span className="text-gray-700">{additionalInfo.awards}</span>
        </div>
      </div>
    </section>
  )
}
