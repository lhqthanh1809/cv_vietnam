import type { ContactInfo, WorkExperience, Education, AdditionalInfo, Project, SectionLabels } from "@/types/cv"


export const contactInfo: ContactInfo = {
  name: "Le Hoang Quoc Thanh",
  address: "04 Cau Ao 5, Dien Dien, Khanh Hoa",
  phone: "0935826194",
  email: "lhqthanh1809@gmail.com",
  github: "https://github.com/lhqthanh1809",
}

export const summary = `Software Engineering graduate with practical experience in enterprise environments. In addition to software development, gained exposure to system deployment and end-user support. Possess a solid foundation in computer networking, operating systems, and IT infrastructure. Eager to transition into an IT Officer role and further develop expertise in technical support, system operations, and IT infrastructure administration while contributing to the reliability and efficiency of organizational IT services.`

export const workExperience: WorkExperience[] = [
{
  company: "MENT AUTOMATION COMPANY LIMITED",
  period: "September 2025 - May 2026",
  positions: [
    {
      title: "Full-stack Developer",
      period: "September 2025 - May 2026",
      responsibilities: [
        "Analyzed business requirements from manufacturing clients and translated them into software solutions",
        "Developed and maintained production support applications to optimize manufacturing workflows and daily operations",
        "Designed and implemented reporting features to improve production monitoring and operational decision-making",
        "Participated in software deployment, user onboarding, and operational support activities",
        "Investigated and resolved software issues while providing enhancements based on customer feedback and business needs",
      ],
    },
  ],
},
{
  company: "CAPLIGO TECHNOLOGY AND COMMUNICATION COMPANY LIMITED",
  period: "November 2023 - January 2025",
  positions: [
    {
      title: "Backend Developer",
      period: "October 2024 - January 2025",
      responsibilities: [
        "Maintained and enhanced backend systems for a large-scale commercial application built with Laravel",
        "Developed new features and optimized existing modules to improve system performance and scalability",
        "Collaborated with cross-functional teams to analyze requirements and deliver reliable software solutions",
      ],
    },
    {
      title: "Software Development Collaborator",
      period: "March 2024 - September 2024",
      responsibilities: [
        "Collected and analyzed project data to support software development activities",
        "Contributed to the development and delivery of small and medium-scale software projects",
        "Coordinated project tasks to ensure quality standards and on-time delivery",
        "Designed user interfaces with a focus on usability and user experience",
      ],
    },
    {
      title: "Software Developer Intern",
      period: "November 2023 - February 2024",
      responsibilities: [
        "Performed bug fixing and code optimization to improve application stability and performance",
        "Assisted in developing and maintaining WordPress and PHP-based applications",
        "Supported testing and troubleshooting activities throughout the development lifecycle",
      ],
    },
  ],
  },
];

export const education: Education = {
  institution: "NHA TRANG UNIVERSITY",
  period: "October 2021 - June 2025",
  major: "Major in Software Engineering",
  gpa: "Maintained a solid academic standing with a GPA of 3.02",
}

export const personalProjects: Project[] = [
  {
    name: "Real-time Chat Application",
    technologies: "Next.js, Laravel, MySQL, Pusher, Tailwind CSS",
    role: "Full-stack Developer",
    description:
      "A full-stack web-based chat application developed entirely by myself. The project includes a React-based frontend built with Next.js and a Laravel backend API. It provides real-time messaging, user authentication, profile management, and message history features, enabling seamless communication between users.",
    keyImprovements: [
  "Designed the overall system architecture and database schema from scratch.",
  "Developed a secure RESTful API backend with Laravel, implementing JWT authentication and role-based access control.",
  "Built the frontend web application using Next.js and React, implementing real-time chat interface, user authentication, and profile management.",
  "Integrated frontend with backend API endpoints, ensuring smooth data flow and error handling.",
  "Implemented real-time messaging functionality using Pusher Service Realtime or similar technologies for instant communication.",
  "Managed environment configurations securely to prevent exposure of sensitive data.",
  "Wrote 100% of the source code independently, including frontend, backend, and API integration."
],
    sourceLinks: [
      {
        label: "Frontend (Next.js)",
        url: "https://github.com/ThanhThn/chat_app-font",
      },
      {
        label: "Backend (Laravel)",
        url: "https://github.com/ThanhThn/chat_app-back",
      },
    ],
  },
  {
    name: "Student Motel Management Mobile App",
    technologies: "React Native, Laravel, PostgreSQL, Redis, Expo, JWT",
    role: "Full-stack Developer (Solo Project)",
    description:
      "A mobile-based management system for student boarding houses, developed entirely by myself. The project includes a mobile app for tenants, an admin app for landlords, and a backend API service. It helps digitalize rental operations, payments, feedback handling, and real-time communication between tenants and landlords.",
    keyImprovements: [
      "Designed system architecture and relational database from scratch.",
      "Developed a RESTful API using Laravel with JWT authentication and role-based access control.",
      "Built the tenant mobile app: room browsing, contract tracking, in-app wallet payments, feedback submission, and real-time messaging.",
      "Built the landlord/admin mobile app: room/service/device management, invoice handling, contract management, tenant feedback, and statistics.",
      "Integrated and optimized frontend-backend communication via secure API.",
      "Wrote 100% of the source code (frontend, backend, API integration) independently."
    ],
    sourceLinks: [
      {
        label: "Mobile App (React Native)",
        url: "https://github.com/ThanhThn/DATN_font",
      },
      {
        label: "Backend API (Laravel)",
        url: "https://github.com/ThanhThn/DoAnTotNghiep",
      },
      {
        label: "Admin Dashboard App (React Native)",
        url: "https://github.com/ThanhThn/DATN_font_admin",
      },
    ],
  },
]

export const additionalInfo: AdditionalInfo = {
  programmingLanguages: "Proficient in PHP, JavaScript. Familiar with C++, SQL, Java, Python and other relevant tools.",
  frameworks:
    "Experienced with Laravel (Eloquent, Artisan, Queue, Cronjob, Middleware), Tailwind, and WordPress. Familiar with Next.js and React.js.",
  networking:
    "Basic understanding of computer networking concepts, including IP addressing, subnetting, VLAN. Familiar with RJ45 cable crimping, cable tracing, and basic network setup.",
  languages: "Vietnamese, English.",
  certifications: "Certificate of Participation in the School-Level MOSWCNTU2023 Competition.",
  awards: "Encouragement Award in the School-Level Olympic Informatics Competition 2023.",
}

export const sectionLabels: SectionLabels = {
  summary: "SUMMARY",
  workExperience: "WORK EXPERIENCE",
  education: "EDUCATION",
  personalProjects: "PERSONAL PROJECTS",
  additionalInfo: "ADDITIONAL INFORMATION",
  technologies: "Technologies:",
  description: "Description:",
  keyImprovements: "Key Improvements:",
  programmingLanguages: "Programming Languages:",
  frameworks: "Frameworks, Libraries and CMS:",
  networking: "Networking:",
  languages: "Languages:",
  certifications: "Certifications:",
  awards: "Awards/Activities:",
}
