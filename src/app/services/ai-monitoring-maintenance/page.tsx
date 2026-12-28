import type { Metadata } from "next";
import AiMonitoringMaintenanceClient from "./AiMonitoringMaintenanceClient";

const TITLE = "AI Agent Maintenance & Monitoring from $249/mo | Spaciva AI";
const DESCRIPTION =
  "We watch, update and fix AI agents and automations, ours or someone else's. Plans from $249 a month, month to month, with no lock-in.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/services/ai-monitoring-maintenance",
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://www.spaciva.tech/services/ai-monitoring-maintenance",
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

export default function AiMonitoringMaintenancePage() {
  return <AiMonitoringMaintenanceClient />;
}
