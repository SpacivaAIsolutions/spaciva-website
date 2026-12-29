import type { Metadata } from "next";
import CustomSoftwareDevelopmentClient from "./CustomSoftwareDevelopmentClient";

const TITLE = "Custom Software Development Company | Spaciva AI";
const DESCRIPTION =
  "Custom software, typically from $8,000, scoped and priced before we write code. You own everything, and we can look after it once it's live.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/services/custom-software-development",
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://www.spaciva.tech/services/custom-software-development",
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

export default function CustomSoftwareDevelopmentPage() {
  return <CustomSoftwareDevelopmentClient />;
}

