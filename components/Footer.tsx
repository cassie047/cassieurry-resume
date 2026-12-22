import Link from "next/link";
import { pages } from "@/content/navigation";
import { profile } from "@/content/profile";

const linkStyle = "py-1 underline-offset-4 hover:text-accent hover:underline";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="page-column flex flex-col gap-x-8 gap-y-2 py-5 md:flex-row md:items-center md:justify-between">
        <nav aria-label="Footer" className="flex flex-wrap gap-x-6">
          <Link href="/" className={linkStyle}>
            Home
          </Link>
          {pages.map((page) => (
            <Link key={page.href} href={page.href} className={linkStyle}>
              {page.name}
            </Link>
          ))}
        </nav>
        <div className="flex flex-wrap gap-x-6">
          <a href={`mailto:${profile.email}`} className={linkStyle}>
            {profile.email}
          </a>
          <a href={profile.github} className={linkStyle}>
            GitHub
          </a>
        </div>
        <p className="text-sm text-muted">© 2026 {profile.name}</p>
      </div>
    </footer>
  );
}
