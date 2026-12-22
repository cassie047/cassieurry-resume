import Link from "next/link";
import Cat from "@/components/Cat";
import { profile } from "@/content/profile";

export default function Home() {
  return (
    <div className="flex flex-col gap-8 sm:flex-row-reverse sm:justify-between">
      <Cat name="cat-face" className="h-auto w-32 shrink-0 self-start sm:w-48" />
      <div>
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
          {profile.name}
        </h1>
        <p className="mt-4 max-w-prose text-xl">{profile.intro}</p>
        <div className="mt-8 space-y-1 text-muted">
          <p>
            {profile.degree}, {profile.school}
          </p>
          <p>Expected graduation: {profile.graduation}</p>
          <p>Looking for: {profile.lookingFor}</p>
          <p>{profile.location}</p>
        </div>
        <div className="mt-8 flex flex-wrap gap-4">
          <a
            href={profile.resume}
            download
            className="rounded-md bg-accent px-4 py-2 font-medium text-background hover:opacity-90"
          >
            Download resume
          </a>
          <Link
            href="/projects"
            className="rounded-md border border-accent px-4 py-2 font-medium text-accent hover:bg-accent hover:text-background"
          >
            See projects
          </Link>
        </div>
      </div>
    </div>
  );
}
