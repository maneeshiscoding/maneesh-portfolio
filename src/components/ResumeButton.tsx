import { Download, FileText } from "lucide-react";
import { existsSync } from "node:fs";
import path from "node:path";
import { profile } from "@/data/profile";
import { Button } from "./Button";

const hasResume = existsSync(path.join(process.cwd(), "public", "documents", profile.resumeFile));

/** Downloads the resume. Until the PDF is in public/documents, it opens an email asking for it instead of a broken link. */
export function ResumeButton({ look }: { look?: "ink" | "white" | "sun" }) {
  if (hasResume) {
    return (
      <Button href={`/documents/${profile.resumeFile}`} look={look} download>
        <Download aria-hidden="true" /> Download Resume
      </Button>
    );
  }
  return (
    <Button href={`mailto:${profile.email}?subject=${encodeURIComponent("Resume request")}`} look={look}>
      <FileText aria-hidden="true" /> Request Resume
    </Button>
  );
}
