import Link from "next/link";
import { pages } from "@/content/navigation";
import { profile } from "@/content/profile";

export default function Header() {
  return (
    <header className="border-b border-border bg-card">
      <div className="page-column flex flex-col gap-x-12 gap-y-3 py-4 sm:flex-row sm:items-center sm:py-5">
        <Link href="/" className="w-fit">
          <picture>
            <source
              srcSet="/logo/cassie-urry-logo-dark.svg"
              media="(prefers-color-scheme: dark)"
            />
            <img
              src="/logo/cassie-urry-logo-light.svg"
              alt={profile.name}
              width={539}
              height={108}
              className="h-9 w-auto sm:h-11"
            />
          </picture>
        </Link>
        <nav aria-label="Main" className="flex gap-6 text-lg font-medium sm:gap-8">
          {pages.map((page) => (
            <Link key={page.href} href={page.href} className="hover:text-accent">
              {page.name}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
