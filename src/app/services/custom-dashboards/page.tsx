import type { Metadata } from "next";
import CustomDashboardsClient from "./CustomDashboardsClient";

const TITLE = "Custom Dashboard Development Services | Spaciva AI";
const DESCRIPTION =
  "Dashboards that pull from your ads, CRM and accounts and refresh themselves, for ops teams and client reporting. Fixed price, you own the code.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/services/custom-dashboards",
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://www.spaciva.tech/services/custom-dashboards",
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

export default function CustomDashboardsPage() {
  return <CustomDashboardsClient />;
}
