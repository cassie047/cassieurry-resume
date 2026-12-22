import { profile } from "@/content/profile";

export default function Home() {
  return (
    <>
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
    </>
  );
}
