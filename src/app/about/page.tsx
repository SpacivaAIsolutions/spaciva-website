import type { Metadata } from "next";
import AboutClient from "./AboutClient";

const TITLE = "About Spaciva AI: The Team Behind the Work";
const DESCRIPTION =
  "Spaciva AI is a small team in Ahmedabad, India, founded in 2023. We build AI agents, automations and software for firms in the US, UK, UAE and India.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://www.spaciva.tech/about",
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

export default function AboutPage() {
  return <AboutClient />;
}
