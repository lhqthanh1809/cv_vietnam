import { CVHeader } from "@/components/cv-header";
import { CVSummary } from "@/components/cv-summary";
import { CVWorkExperience } from "@/components/cv-work-experience";
import { CVEducation } from "@/components/cv-education";
import { CVPersonalProjects } from "@/components/cv-personal-projects";
import { CVAdditionalInfo } from "@/components/cv-additional-info";
import { PDFExportButton } from "@/components/pdf-export-button";
import {
  contactInfo,
  summary,
  workExperience,
  education,
  personalProjects,
  additionalInfo,
  sectionLabels,
} from "@/data/cv-data";
import { forwardRef } from "react";

const CVContent = forwardRef<HTMLDivElement>((_, ref) => {
  return (
    <div
      ref={ref}
      id="cv-content"
      className="max-w-4xl mx-auto bg-white shadow-lg rounded-lg overflow-hidden cv-container"
    >
      <CVHeader contactInfo={contactInfo} />

      <div className="p-8">
        <CVSummary summary={summary} label={sectionLabels.summary} />
        <CVWorkExperience workExperience={workExperience} label={sectionLabels.workExperience} />
        <CVEducation education={education} label={sectionLabels.education} />
        {/* <CVPersonalProjects projects={personalProjects} labels={{
          title: sectionLabels.personalProjects,
          technologies: sectionLabels.technologies,
          description: sectionLabels.description,
          keyImprovements: sectionLabels.keyImprovements,
        }} /> */}
        <CVAdditionalInfo additionalInfo={additionalInfo} labels={{
          title: sectionLabels.additionalInfo,
          programmingLanguages: sectionLabels.programmingLanguages,
          frameworks: sectionLabels.frameworks,
          networking: sectionLabels.networking,
          languages: sectionLabels.languages,
          certifications: sectionLabels.certifications,
          awards: sectionLabels.awards,
        }} />
      </div>
    </div>
  );
});

export default CVContent;
