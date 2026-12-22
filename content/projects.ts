export type Project = {
  title: string;
  dates: string;
  team?: string;
  technologies: string[];
  highlights: string[];
  liveUrl?: string;
};

// Listed in the order they appear on the Projects page.
export const projects: Project[] = [
  {
    title: "Sketch Collector",
    dates: "Dec 2026",
    technologies: ["JavaScript", "Cloudflare Workers", "Supabase", "PyTorch"],
    highlights: [
      "Designed a Supabase SQL database and directed AI-assisted development of a crowd-sourcing web app, collecting 538 labeled drawings from 44 contributors",
      "Trained a CNN image classifier on this small dataset, pretraining on Google’s Quick, Draw! data, and reached 97.5% accuracy on 81 unseen drawings",
    ],
    liveUrl: "https://sketch-collector.cassieurry.workers.dev/",
  },
  {
    title: "Survey Says",
    dates: "Aug 2026 – Dec 2026",
    team: "Two-person team",
    technologies: [
      "C#",
      "ASP.NET Core",
      "PostgreSQL",
      "Chart.js",
      "AWS EC2",
    ],
    highlights: [
      "Deployed a full-stack survey app to AWS EC2 with Nginx, HTTPS and a custom domain",
      "Developed an admin dashboard front end that charts data from a REST API, letting admins click a demographic group to see how it answered",
      "Unified styling across 27 files and added a theme setting with three color themes and light and dark modes",
    ],
    liveUrl: "https://cassieurry.me",
  },
  {
    title: "KolourPaint Sprite Editor",
    dates: "Dec 2026",
    team: "Five-person team",
    technologies: ["C++", "Qt", "Jira", "GitHub"],
    highlights: [
      "Planned, wrote and assigned the team’s Jira sprint tickets",
      "Extended an open-source Qt paint program with a Sprite Mode, covering both interface and backend logic",
      "Built mirrored pen drawing and co-developed a Move tool over two Agile sprints with code reviews",
    ],
  },
  {
    title: "KMines Refactor",
    dates: "Nov 2026",
    team: "Two-person team",
    technologies: ["C++", "Qt", "GoogleTest"],
    highlights: [
      "Refactored a Minesweeper game with a partner, moving rules out of the interface into a unit-tested model",
    ],
  },
];
