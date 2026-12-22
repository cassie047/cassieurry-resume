import Link from "next/link";
import { profile } from "@/content/profile";

export default function Header() {
  return (
    <header className="border-b border-border">
      <div className="mx-auto max-w-4xl px-6 py-4">
        <Link href="/" className="font-semibold hover:text-accent">
          {profile.name}
        </Link>
      </div>
    </header>
  );
}
