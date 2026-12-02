import type { Metadata } from "next";
import Portfolio from "../portfolio";

// Linked from the "Full Stack Developer" resume: UI-to-database delivery first.
export const metadata: Metadata = {
  title: { absolute: "Suman Debnath — Full Stack Developer (React.js, Next.js, Node.js, MongoDB) | Portfolio" },
  description:
    "Suman Debnath — Full Stack Developer in Kolkata, India. React.js, Next.js, Node.js, Express.js and MongoDB, backed by 12+ years of frontend engineering.",
  // Same person, same facts as the home page: let Google treat "/" as the main address.
  alternates: { canonical: "/" },
};

export default function FullstackPage() {
  return <Portfolio variant="fullstack" />;
}
