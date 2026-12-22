import type { Metadata } from "next";
import Image from "next/image";
import Card from "@/components/Card";
import Cat from "@/components/Cat";
import Highlights from "@/components/Highlights";
import More from "@/components/More";
import Tags from "@/components/Tags";
import { aboutParagraphs } from "@/content/about";
import { coursework, jobs, skills, volunteering } from "@/content/experience";
import { profile } from "@/content/profile";

export const metadata: Metadata = {
  title: `About | ${profile.name}`,
  description: `Education, work experience and skills of ${profile.name}.`,
};

export default function AboutPage() {
  const opening = aboutParagraphs.slice(0, 2);
  const rest = aboutParagraphs.slice(2);

  return (
    <div className="space-y-6 sm:space-y-10">
      <Card>
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start lg:gap-14">
          <Image
            src="/images/cassie-urry.jpg"
            alt="Cassie Urry smiling, with long brown hair and tortoiseshell glasses"
            width={457}
            height={640}
            sizes="(min-width: 640px) 240px, 176px"
            loading="eager"
            className="h-auto w-44 shrink-0 rounded-lg sm:w-60"
          />
          <div className="max-w-prose text-lg leading-relaxed">
            <h1 className="text-4xl font-semibold tracking-tight">About</h1>
            <div className="mt-6 space-y-5">
              {opening.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <More label="Read more about me">
              <div className="space-y-5">
                {rest.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </More>
          </div>
        </div>
      </Card>

      <Card>
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-2xl font-semibold">Experience</h2>
          <Cat name="cat-laptop" className="h-auto w-20 sm:w-28" />
        </div>
        <div className="mt-6 grid items-start gap-10 lg:grid-cols-2">
          {jobs.map((job) => (
            <div key={job.company}>
              <h3 className="text-lg font-semibold">
                {job.company}, {job.title}
              </h3>
              <p className="text-muted">
                {job.dates} · {job.location}
              </p>
              <Highlights
                items={job.highlights}
                label={`More about ${job.company}`}
              />
            </div>
          ))}
        </div>
      </Card>

      <Card>
        <h2 className="text-2xl font-semibold">Skills</h2>
        <div className="mt-6 grid gap-8 lg:grid-cols-2">
          {skills.map((skill) => (
            <div key={skill.group}>
              <h3 className="mb-3 font-semibold">{skill.group}</h3>
              <Tags items={skill.items} />
            </div>
          ))}
        </div>
      </Card>

      <div className="grid gap-6 sm:gap-10 lg:grid-cols-2">
        <Card>
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-2xl font-semibold">Education</h2>
            <Cat name="cat-sitting" className="h-auto w-16 sm:w-20" />
          </div>
          <h3 className="mt-6 text-lg font-semibold">{profile.degree}</h3>
          <p className="mt-1 text-muted">{profile.school}</p>
          <p className="text-muted">{profile.college}</p>
          <p className="text-muted">Expected {profile.graduation}</p>
          <More label="See coursework">
            <Tags items={coursework} />
          </More>
        </Card>

        <Card>
          <h2 className="text-2xl font-semibold">Leadership and volunteering</h2>
          <div className="mt-6 space-y-6">
            {volunteering.map((item) => (
              <div key={item.name}>
                <h3 className="text-lg font-semibold">{item.name}</h3>
                <p className="mt-1 max-w-prose leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
