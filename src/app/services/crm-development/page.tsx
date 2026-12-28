import type { Metadata } from "next";
import CrmDevelopmentClient from "./CrmDevelopmentClient";

const TITLE = "Custom CRM Development Services | Spaciva AI";
const DESCRIPTION =
  "A CRM built around how you sell, when the off-the-shelf ones don't fit. Fixed price, no per-seat fees, and you own the code.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/services/crm-development",
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://www.spaciva.tech/services/crm-development",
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

export default function CrmDevelopmentPage() {
  return <CrmDevelopmentClient />;
}
