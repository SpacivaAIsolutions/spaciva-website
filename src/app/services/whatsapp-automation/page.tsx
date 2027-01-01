import type { Metadata } from "next";
import WhatsAppAutomationClient from "./WhatsAppAutomationClient";

const TITLE = "WhatsApp Automation Agency & API Integration | Spaciva AI";
const DESCRIPTION =
  "We connect WhatsApp to your CRM, store, or booking system on the official Business API. See what agencies charge and which built-in tools to try first.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/services/whatsapp-automation",
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://www.spaciva.tech/services/whatsapp-automation",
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

export default function WhatsAppAutomationPage() {
  return <WhatsAppAutomationClient />;
}
