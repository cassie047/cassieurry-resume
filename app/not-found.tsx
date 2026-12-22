import type { Metadata } from "next";
import Link from "next/link";
import Card from "@/components/Card";
import Cat from "@/components/Cat";
import { profile } from "@/content/profile";

export const metadata: Metadata = {
  title: `Page not found | ${profile.name}`,
};

export default function NotFound() {
  return (
    <Card>
      <Cat name="cat-404" className="h-auto w-72 max-w-full" />
      <h1 className="mt-8 text-4xl font-semibold tracking-tight">
        Page not found
      </h1>
      <p className="mt-4">There is no page at this address.</p>
      <Link
        href="/"
        className="mt-4 inline-block text-accent underline underline-offset-4"
      >
        Go to the home page
      </Link>
    </Card>
  );
}
