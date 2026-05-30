import type { WorkExperience } from "@/types/cv"

interface CVWorkExperienceProps {
  workExperience: WorkExperience[]
  label: string
}

export function CVWorkExperience({ workExperience, label }: CVWorkExperienceProps) {
  return (
    <section className="mb-8">
      {/* WORK EXPERIENCE */}
      <h2 className="text-2xl font-bold text-slate-800 mb-6 border-b-2 border-slate-200 pb-2">{label}</h2>

      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-slate-300"></div>

        {workExperience.map((work, workIndex) => (
          <div key={workIndex} className="mb-8">
            {/* Company header */}
            <div className="relative left-[0.97rem] flex items-start mb-4">
              {/* Timeline dot for company */}
              <div className="relative z-10 flex-shrink-0 w-5 h-5 bg-slate-800 rounded-full flex items-center justify-center mr-6">
                <div className="w-3 h-3 bg-white rounded-full" />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start gap-2">
                  <h3 className="text-lg font-semibold text-slate-800 leading-tight break-words">{work.company}</h3>
                  <span className="text-sm text-gray-600 font-medium mt-1 lg:mt-0 lg:ml-4 flex-shrink-0 whitespace-nowrap">
                    {work.period}
                  </span>
                </div>
              </div>
            </div>

            {/* Positions */}
            <div className="ml-12">
              {work.positions.map((position, posIndex) => (
                <div key={posIndex} className="relative mb-6 last:mb-0">
                  {/* Timeline dot for position */}
                  <div className="absolute -left-[1.95rem] top-2 w-4 h-4 bg-slate-400 rounded-full border-2 border-white shadow-sm"></div>

                  <div className="bg-gray-50 rounded-lg p-4 border-l-4 border-slate-400">
                    <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-3">
                      <h4 className="font-semibold text-slate-700 text-base">{position.title}</h4>
                      <span className="text-sm text-gray-600 bg-white px-2 py-1 rounded-md mt-1 md:mt-0">
                        {position.period}
                      </span>
                    </div>
                    <ul className="space-y-2">
                      {position.responsibilities.map((responsibility, respIndex) => (
                        <li key={respIndex} className="flex items-start">
                          <div className="w-2 h-2 bg-slate-400 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                          <span className="text-gray-700 leading-relaxed">{responsibility}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
