import type { Metadata } from "next";
import Image from "next/image";
import { profile } from "@/content/profile";

export const metadata: Metadata = {
  title: `Resume | ${profile.name}`,
  description: `View or download the resume of ${profile.name}.`,
};

export default function ResumePage() {
  return (
    <div className="mx-auto max-w-4xl">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-4xl font-semibold tracking-tight">Resume</h1>
        <a
          href={profile.resume}
          download
          className="rounded-md bg-accent px-4 py-2 font-medium text-background hover:opacity-90"
        >
          Download resume
        </a>
      </div>

      {/* The preview is a picture of the PDF. Remake it when the PDF changes. */}
      <a href={profile.resume} className="mt-8 block">
        <Image
          src="/images/resume-preview.png"
          alt={`Preview of ${profile.name}’s resume. Open the full PDF.`}
          width={1700}
          height={2200}
          sizes="(min-width: 896px) 848px, 100vw"
          loading="eager"
          className="h-auto w-full rounded-lg border border-border"
        />
      </a>
      <p className="mt-4 text-muted">Select the preview to open the full PDF.</p>
    </div>
  );
}
