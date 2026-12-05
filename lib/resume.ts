import { existsSync } from "node:fs";
import path from "node:path";
import { resumeConfig } from "@/config/resume";

export type ResumeSources = { embed: string; open: string; download: string; local: boolean };

/** public/resume.pdf wins when present; otherwise the Google Drive file. */
export function getResumeSources(): ResumeSources {
  const hasLocalPdf = existsSync(
    path.join(/*turbopackIgnore: true*/ process.cwd(), "public", resumeConfig.localPdfPath),
  );
  if (hasLocalPdf) {
    return {
      embed: `${resumeConfig.localPdfPath}#view=FitH`,
      open: resumeConfig.localPdfPath,
      download: resumeConfig.localPdfPath,
      local: true,
    };
  }
  const id = resumeConfig.googleDriveFileId;
  return {
    embed: `https://drive.google.com/file/d/${id}/preview`,
    open: `https://drive.google.com/file/d/${id}/view`,
    download: `https://drive.google.com/uc?export=download&id=${id}`,
    local: false,
  };
}
