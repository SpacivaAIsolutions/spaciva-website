import type { Metadata } from "next";
import CrmAutomationClient from "./CrmAutomationClient";

const TITLE = "CRM Automation & Data Cleanup Services | Spaciva AI";
const DESCRIPTION =
  "HubSpot, Salesforce, Zoho or Pipedrive cleaned up and kept current: duplicates merged, leads routed, records filled in without typing.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/services/crm-automation",
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://www.spaciva.tech/services/crm-automation",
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

export default function CrmAutomationPage() {
  return <CrmAutomationClient />;
}
