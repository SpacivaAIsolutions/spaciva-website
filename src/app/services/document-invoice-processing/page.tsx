import type { Metadata } from "next";
import DocumentProcessingClient from "./DocumentProcessingClient";

const TITLE = "Invoice Processing Automation Services | Spaciva AI";
const DESCRIPTION =
  "Invoices, POs and receipts read, checked and posted to QuickBooks, Xero or NetSuite, with a person reviewing anything uncertain.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/services/document-invoice-processing",
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://www.spaciva.tech/services/document-invoice-processing",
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

export default function DocumentProcessingPage() {
  return <DocumentProcessingClient />;
}
