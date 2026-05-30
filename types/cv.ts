export interface ContactInfo {
  name: string
  address: string
  phone: string
  email: string
  github: string
}

export interface WorkPosition {
  title: string
  period: string
  responsibilities: string[]
}

export interface WorkExperience {
  company: string
  period: string
  positions: WorkPosition[]
}

export interface SourceLink {
  label: string
  url: string
}

export interface Project {
  name: string
  technologies: string
  role: string
  description: string
  keyImprovements: string[]
  sourceLinks: SourceLink[]
}

export interface Education {
  institution: string
  period: string
  major: string
  gpa: string
}

export interface AdditionalInfo {
  programmingLanguages: string
  frameworks: string
  networking: string
  languages: string
  certifications: string
  awards: string
}

export interface SectionLabels {
  summary: string
  workExperience: string
  education: string
  personalProjects: string
  additionalInfo: string
  // Project sub-labels
  technologies: string
  description: string
  keyImprovements: string
  // Additional info sub-labels
  programmingLanguages: string
  frameworks: string
  networking: string
  languages: string
  certifications: string
  awards: string
}
