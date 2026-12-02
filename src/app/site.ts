/**
 * One place for everything search engines and link previews read about the site.
 *
 * SITE_URL: set NEXT_PUBLIC_SITE_URL to the public address (e.g. a custom domain). On Vercel it falls back to the
 * project's production domain automatically, and otherwise to the live address https://suman-debnath.vercel.app.
 */
const fromEnv =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "") ||
  "https://suman-debnath.vercel.app";

export const SITE_URL = fromEnv.replace(/\/+$/, "");

export const SITE = {
  name: "Suman Debnath",
  title: "Suman Debnath — Full Stack Developer & Senior Frontend Engineer | Portfolio",
  shortTitle: "Suman Debnath · Portfolio",
  jobTitle: "Senior Frontend Engineer",
  // ~155 characters, so Google shows it whole in search results.
  description:
    "Suman Debnath — Full Stack Developer & Senior Frontend Engineer in Kolkata, India. 12+ years on the web: React.js, Next.js, Node.js and MongoDB.",
  location: { city: "Kolkata", region: "West Bengal", country: "IN" },
  email: "suman.debnath.web@gmail.com",
  linkedin: "https://www.linkedin.com/in/suman--debnath",
  github: "https://github.com/SumanDebnath92",
  keywords: [
    "Suman Debnath",
    "Suman Debnath portfolio",
    "Suman Debnath Senior Frontend Engineer",
    "Suman Debnath React developer",
    "Senior Frontend Engineer",
    "Full Stack Developer",
    "Suman Debnath Full Stack Developer",
    "MERN stack developer",
    "React.js developer",
    "Next.js developer",
    "Frontend developer Kolkata",
    "React developer India",
    "Full stack developer Node.js",
    "React Flow developer",
    "developer portfolio",
    "portfolio website",
    "frontend developer portfolio",
    "creative portfolio website",
    "interactive portfolio website",
    "3D particle portfolio",
    "portfolio website design ideas",
    "best developer portfolio",
    "Next.js portfolio",
  ],
  knowsAbout: [
    "React.js", "Next.js", "TypeScript", "JavaScript", "React Flow", "Node.js", "Express.js", "MongoDB",
    "Redux", "Tailwind CSS", "Frontend architecture", "Web performance", "UI engineering",
  ],
};
