import type { Metadata } from "next";
import Image from "next/image";
import Card from "@/components/Card";
import Cat from "@/components/Cat";
import { aboutParagraphs } from "@/content/about";
import { coursework, jobs, skills, volunteering } from "@/content/experience";
import { profile } from "@/content/profile";

export const metadata: Metadata = {
  title: `About | ${profile.name}`,
  description: `Education, work experience and skills of ${profile.name}.`,
};

export default function AboutPage() {
  return (
    <div className="space-y-6">
      <Card>
        <div className="flex flex-col gap-8 sm:flex-row-reverse sm:justify-between">
          <div className="flex shrink-0 items-end gap-6 sm:flex-col sm:items-center sm:justify-start">
            <Image
              src="/images/cassie-urry.jpg"
              alt="Cassie Urry smiling, with long brown hair and tortoiseshell glasses"
              width={457}
              height={640}
              sizes="(min-width: 640px) 208px, 160px"
              loading="eager"
              className="h-auto w-40 rounded-lg sm:w-52"
            />
            <Cat name="cat-sitting" className="h-auto w-24" />
          </div>
          <div className="max-w-prose">
            <h1 className="text-4xl font-semibold tracking-tight">About</h1>
            <div className="mt-6 space-y-4">
              {aboutParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </Card>

      <Card>
        <h2 className="text-2xl font-semibold">Education</h2>
        <h3 className="mt-4 font-semibold">{profile.degree}</h3>
        <p className="text-muted">
          {profile.school}, {profile.college} · Expected {profile.graduation}
        </p>
        <p className="mt-2">Coursework: {coursework.join(", ")}</p>
      </Card>

      <Card>
        <h2 className="text-2xl font-semibold">Experience</h2>
        {jobs.map((job) => (
          <div key={job.company} className="mt-4">
            <h3 className="font-semibold">
              {job.company}, {job.title}
            </h3>
            <p className="text-muted">
              {job.dates} · {job.location}
            </p>
            <ul className="mt-2 max-w-prose list-disc space-y-2 pl-5">
              {job.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
          </div>
        ))}
      </Card>

      <Card>
        <h2 className="text-2xl font-semibold">Skills</h2>
        <dl className="mt-4 space-y-3">
          {skills.map((skill) => (
            <div key={skill.group}>
              <dt className="font-semibold">{skill.group}</dt>
              <dd>{skill.items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </Card>

      <Card>
        <h2 className="text-2xl font-semibold">Leadership and volunteering</h2>
        <dl className="mt-4 space-y-3">
          {volunteering.map((item) => (
            <div key={item.name}>
              <dt className="font-semibold">{item.name}</dt>
              <dd className="max-w-prose">{item.detail}</dd>
            </div>
          ))}
        </dl>
      </Card>
    </div>
  );
}
