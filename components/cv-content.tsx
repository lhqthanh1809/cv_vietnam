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
} from "@/data/cv-data.vi";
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
        <CVSummary summary={summary} />
        <CVWorkExperience workExperience={workExperience} />
        <CVEducation education={education} />
        <CVPersonalProjects projects={personalProjects} />
        <CVAdditionalInfo additionalInfo={additionalInfo} />
      </div>
    </div>
  );
});

export default CVContent;
