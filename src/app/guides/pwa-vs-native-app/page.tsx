import type { Metadata } from "next";
import PwaVsNativeClient from "./PwaVsNativeClient";

const TITLE = "PWA vs Native App: Differences, Pros and Cons | Spaciva AI";
const DESCRIPTION =
  "PWA vs native app compared on cost, offline use, notifications, app stores, and iPhone limits, with pros and cons and five questions to help you choose.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/guides/pwa-vs-native-app",
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://www.spaciva.tech/guides/pwa-vs-native-app",
    siteName: "Spaciva AI",
    images: ["/opengraph-image"],
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

export default function PwaVsNativePage() {
  return <PwaVsNativeClient />;
}
