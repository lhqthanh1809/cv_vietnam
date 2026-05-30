import { Link, Code, Global } from "iconsax-react"
import type { Project } from "@/types/cv"

interface CVPersonalProjectsProps {
  projects: Project[]
  labels: {
    title: string
    technologies: string
    description: string
    keyImprovements: string
  }
}

export function CVPersonalProjects({ projects, labels }: CVPersonalProjectsProps) {
  const getIconForLabel = (label: string) => {
    const lowerLabel = label.toLowerCase()
    if (lowerLabel.includes("demo") || lowerLabel.includes("live")) {
      return <Global size="14" color="currentColor" />
    }
    if (lowerLabel.includes("frontend") || lowerLabel.includes("backend") || lowerLabel.includes("api")) {
      return <Code size="14" color="currentColor" />
    }
    return <Link size="14" color="currentColor" />
  }

  return (
    <section className="mb-8">
      {/* PERSONAL PROJECTS */}
      <h2 className="text-2xl font-bold text-slate-800 mb-4 border-b-2 border-slate-200 pb-2">{labels.title}</h2>

      <div className="space-y-8">
        {projects.map((project, index) => (
          <div key={index} className="bg-gray-50 rounded-lg p-6 border-l-4 border-slate-400">
            <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
              <h3 className="text-lg font-semibold text-slate-800">{project.name}</h3>
              <span className="text-sm text-slate-600 font-medium bg-white px-3 py-1 rounded-md mt-2 md:mt-0">
                {project.role}
              </span>
            </div>

            <div className="mb-4">
              {/* Technologies: */}
              <span className="text-sm font-medium text-slate-700">{labels.technologies} </span>
              <span className="text-sm text-gray-600">{project.technologies}</span>
            </div>

            <div className="mb-4">
              {/* Description: */}
              <h4 className="text-sm font-medium text-slate-700 mb-2">{labels.description}</h4>
              <p className="text-gray-700 leading-relaxed text-justify">{project.description}</p>
            </div>

            <div className="mb-4">
              {/* Key Improvements: */}
              <h4 className="text-sm font-medium text-slate-700 mb-2">{labels.keyImprovements}</h4>
              <ul className="space-y-1">
                {project.keyImprovements.map((improvement, improvementIndex) => (
                  <li key={improvementIndex} className="flex items-start">
                    <div className="w-2 h-2 bg-slate-400 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <span className="text-gray-700 leading-relaxed text-sm">{improvement}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-3">
              {project.sourceLinks.map((source, sourceIndex) => (
                <a
                  key={sourceIndex}
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-sm text-blue-600 hover:text-blue-800 hover:underline transition-colors bg-white px-3 py-1.5 rounded-md border border-blue-200 hover:border-blue-300"
                >
                  <span className="mr-2">{getIconForLabel(source.label)}</span>
                  {source.label}
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
