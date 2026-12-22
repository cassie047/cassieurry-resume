import { profile } from "@/content/profile";

export default function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-4xl flex-wrap gap-6 px-6 py-6">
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
    </footer>
  );
}
