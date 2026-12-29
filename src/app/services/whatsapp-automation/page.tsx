import type { Metadata } from "next";
import WhatsAppAutomationClient from "./WhatsAppAutomationClient";

const TITLE = "WhatsApp Automation Agency | Business API | Spaciva AI";
const DESCRIPTION =
  "We build WhatsApp customer service, order updates, and lead capture on the official Business API, connected to your systems. Running costs worked out first.";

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
