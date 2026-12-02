import type { Metadata } from "next";
import Portfolio from "../portfolio";

// Linked from the "Senior Frontend Engineer" resume: React.js & Next.js depth first.
export const metadata: Metadata = {
  title: { absolute: "Suman Debnath — Senior Frontend Engineer (React.js & Next.js) | Portfolio" },
  // Same person, same facts as the home page: let Google treat "/" as the main address.
  alternates: { canonical: "/" },
};

export default function FrontendPage() {
  return <Portfolio variant="frontend" />;
}
