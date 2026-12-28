import type { Metadata } from "next";
import DiscoverySprintClient from "./DiscoverySprintClient";

const TITLE = "Software Discovery Sprint: $1,200 Fixed Price | Spaciva AI";
const DESCRIPTION =
  "One to two weeks, $1,200 fixed. You leave with a written scope, risks and a costed range, yours to take anywhere. Comes off the build price.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/services/discovery-sprint",
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://www.spaciva.tech/services/discovery-sprint",
    siteName: "Spaciva AI",
    images: ["/opengraph-image"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

export default function DiscoverySprintPage() {
  return <DiscoverySprintClient />;
}
