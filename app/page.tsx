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
      </div>
    </div>
  );
}
