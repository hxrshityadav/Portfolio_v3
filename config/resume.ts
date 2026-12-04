/**
 * The resume shown on /resume.
 *
 * To update it, either:
 * - replace the file in Google Drive (same file ID, sharing "Anyone with the
 *   link"), or upload a new one and paste its ID below; or
 * - put the PDF at public/resume.pdf. When that file exists, the site serves
 *   it directly and ignores the Drive file.
 */
export const resumeConfig = {
  title: "Harshit Yadav — Resume",
  /** From https://drive.google.com/file/d/<ID>/view */
  googleDriveFileId: "131zSQtJTWvrqifvv15cZJDqtKsVEpUEu",
  localPdfPath: "/resume.pdf",
  fileName: "Harshit-Yadav-Resume.pdf",
};
