import Link from "next/link";
import Card from "@/components/Card";
import { profile } from "@/content/profile";

export default function Home() {
  return (
    <Card>
      <div className="max-w-3xl lg:py-8">
        <h1 className="text-5xl font-semibold tracking-tight sm:text-7xl">
          {profile.name}
        </h1>
        <p className="mt-6 text-xl leading-relaxed sm:text-2xl sm:leading-relaxed">
          {profile.intro}
        </p>
        <p className="mt-6 text-muted">
          Looking for a {profile.lookingFor} · Graduating {profile.graduation} ·{" "}
          {profile.location}
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <a
            href={profile.resume}
            download
            className="rounded-md bg-accent px-5 py-3 font-medium text-background hover:opacity-90"
          >
            Download resume
          </a>
          <Link
            href="/projects"
            className="rounded-md border border-accent px-5 py-3 font-medium text-accent hover:bg-accent hover:text-background"
          >
            See projects
          </Link>
        </div>
      </div>
    </Card>
  );
}
