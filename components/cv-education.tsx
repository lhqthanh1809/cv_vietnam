import type { Education } from "@/types/cv"

interface CVEducationProps {
  education: Education
  label: string
}

export function CVEducation({ education, label }: CVEducationProps) {
  return (
    <section className="mb-8">
      {/* EDUCATION */}
      <h2 className="text-2xl font-bold text-slate-800 mb-4 border-b-2 border-slate-200 pb-2">{label}</h2>

      <div className="mb-4">
        <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-2">
          <h3 className="text-lg font-semibold text-slate-800">{education.institution}</h3>
          <span className="text-sm text-gray-600 font-medium">{education.period}</span>
        </div>
        <div className="ml-4">
          <p className="text-gray-700 mb-2">{education.major}</p>
          <p className="text-gray-700">{education.gpa}</p>
        </div>
      </div>
    </section>
  )
}
