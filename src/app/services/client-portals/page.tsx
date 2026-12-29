import type { Metadata } from "next";
import ClientPortalsClient from "./ClientPortalsClient";

const TITLE = "Client Portal Development Services | Spaciva AI";
const DESCRIPTION =
  "Custom portals where clients, vendors, and partners help themselves instead of emailing your team. Your branding and access rules. Fixed price, you own it.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/services/client-portals",
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://www.spaciva.tech/services/client-portals",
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

export default function ClientPortalsPage() {
  return <ClientPortalsClient />;
}
