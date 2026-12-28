import type { Metadata } from "next";
import BusinessIntelligenceClient from "./BusinessIntelligenceClient";

const TITLE = "Business Intelligence & Analytics Development | Spaciva AI";
const DESCRIPTION =
  "Agree what each number means, fix the data under it, and give your team reports they trust. For companies whose last BI tool let them down.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/services/business-intelligence",
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://www.spaciva.tech/services/business-intelligence",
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

export default function BusinessIntelligencePage() {
  return <BusinessIntelligenceClient />;
}
