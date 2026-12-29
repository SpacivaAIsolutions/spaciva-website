import type { Metadata } from "next";
import UxForInternalSoftwareClient from "./UxForInternalSoftwareClient";

const TITLE = "UX Design for Internal Tools & B2B Software | Spaciva AI";
const DESCRIPTION =
  "Design for software people have to use, not choose. The signs that an internal tool is failing its users, and how to fix it so your team adopts it.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/guides/ux-for-internal-software",
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://www.spaciva.tech/guides/ux-for-internal-software",
    siteName: "Spaciva AI",
    images: ["/opengraph-image"],
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

export default function UxForInternalSoftwarePage() {
  return <UxForInternalSoftwareClient />;
}
