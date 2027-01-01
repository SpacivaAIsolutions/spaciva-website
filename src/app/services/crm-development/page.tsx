import type { Metadata } from "next";
import CrmDevelopmentClient from "./CrmDevelopmentClient";

const TITLE = "Custom CRM Development Services (Bespoke CRM) | Spaciva AI";
const DESCRIPTION =
  "Custom and bespoke CRM development at a fixed price, with no per-user fees. See what a CRM costs to build, when not to build one, and what you'll own.";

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
