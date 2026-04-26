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

export interface Project {
  name: string
  technologies: string
  role: string
  description: string
  sourceLink: string
}

export interface Education {
  institution: string
  period: string
  major: string
  gpa: string
  projects: Project[]
}

export interface AdditionalInfo {
  programmingLanguages: string
  frameworks: string
  languages: string
  certifications: string
  awards: string
}
