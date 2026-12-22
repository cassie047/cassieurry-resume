import Link from "next/link";
import { profile } from "@/content/profile";

export default function Header() {
  return (
    <header className="border-b border-border">
      <div className="mx-auto flex max-w-4xl items-center justify-between px-6 py-4">
        <Link href="/" className="font-semibold hover:text-accent">
          {profile.name}
        </Link>
        <nav className="flex gap-4 sm:gap-6">
          <Link href="/about" className="hover:text-accent">
            About
          </Link>
          <Link href="/projects" className="hover:text-accent">
            Projects
          </Link>
          <a href={profile.resume} className="hover:text-accent">
            Resume
          </a>
        </nav>
      </div>
    </header>
  );
}
