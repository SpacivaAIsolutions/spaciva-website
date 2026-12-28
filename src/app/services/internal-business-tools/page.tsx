import type { Metadata } from "next";
import InternalBusinessToolsClient from "./InternalBusinessToolsClient";

const TITLE = "Custom Internal Tools Development | Spaciva AI";
const DESCRIPTION =
  "The spreadsheet or admin panel your team fights with, rebuilt as a tool that fits the job. Fixed price, and you own the code.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/services/internal-business-tools",
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://www.spaciva.tech/services/internal-business-tools",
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

export default function InternalBusinessToolsPage() {
  return <InternalBusinessToolsClient />;
}
