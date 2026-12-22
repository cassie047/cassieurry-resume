import { profile } from "@/content/profile";

export default function Footer() {
  return (
    <footer className="cat-space">
      <div className="page-column py-6">
        <div className="flex w-fit flex-wrap gap-6 rounded-lg border border-border bg-card px-4 py-2">
          <a
            href={`mailto:${profile.email}`}
            className="text-accent underline underline-offset-4"
          >
            {profile.email}
          </a>
          <a
            href={profile.github}
            className="text-accent underline underline-offset-4"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
